import { reactive as oo, ref as me, toValue as wn, computed as _e, openBlock as v, createElementBlock as _, normalizeClass as Fe, Fragment as Ce, toDisplayString as H, createCommentVNode as te, normalizeStyle as ut, createElementVNode as d, createTextVNode as ae, renderList as ze, withModifiers as Ae, createVNode as He, unref as C, watch as yn, onMounted as Sn, onBeforeUnmount as En, withDirectives as Pe, vShow as zn, nextTick as ao, resolveDirective as io, withCtx as On, createBlock as rt, createStaticVNode as so, vModelText as Et, vModelCheckbox as lo } from "vue";
import { useRoute as uo } from "vue-router";
import { publishPreferences as co, t as K, useSpaStore as wr, DetailHeader as po, capfirst as xe, useReportScreen as Dn, NotFound as Rn, clearScopedSvgs as Mt, useD3Chart as fo, FreppleGrid as yr, apiFetch as Wn, GridReportView as mo } from "@spa";
const ho = "operationplan:mount-request", go = "operationplan:mounted", wo = "operationplan:unmount-request", yo = "operationplan:unmounted";
function Vn(e, t, n = {}, r = 8e3) {
  return new Promise((o, a) => {
    const i = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let s = null;
    function l(m) {
      const f = m && m.detail ? m.detail : {};
      f.requestId === i && (s && clearTimeout(s), document.removeEventListener(t, l), f.ok ? o(f) : a(new Error(f.error || `operationplan widget ${e} failed`)));
    }
    document.addEventListener(t, l), s = setTimeout(() => {
      document.removeEventListener(t, l), a(new Error(`operationplan widget ${e} timed out`));
    }, r), document.dispatchEvent(new CustomEvent(e, { detail: { ...n, requestId: i } }));
  });
}
const kt = oo({
  dirty: {}
});
function Ot(e) {
  return String(e).padStart(2, "0");
}
function bo(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${Ot(t.getMonth() + 1)}-${Ot(t.getDate())} ${Ot(t.getHours())}:${Ot(t.getMinutes())}:${Ot(t.getSeconds())}`;
}
function vo(e, t, n, r = {}) {
  if (!e || !t) return;
  const o = n instanceof Date ? bo(n) : n, a = kt.dirty[e] || { id: e };
  r.hasOperationplanReference && (a.operationplan__reference = e), a[t] = o, kt.dirty[e] = a;
}
function Gn() {
  kt.dirty = {};
}
function ko() {
  return Object.values(kt.dirty);
}
function xo() {
  return Object.keys(kt.dirty).length > 0;
}
const _o = [
  { src: "/static/common/src/preferencesService.js" },
  { src: "/static/common/src/favoritesService.js" },
  // The widget is an ES module build: as a module it keeps its top-level
  // bindings private (a classic script leaks them as globals).
  { src: "/static/input/main.js", module: !0 },
  { src: "/static/js/frepple-favoritedetails.min.js" }
];
function So(e, t = !1) {
  return new Promise((n, r) => {
    if (document.querySelector(`script[data-spa-op="${e}"]`)) {
      n();
      return;
    }
    const a = document.createElement("script");
    t && (a.type = "module"), a.src = e, a.dataset.spaOp = e, a.onload = () => n(), a.onerror = () => r(new Error(`failed to load ${e}`)), document.head.appendChild(a);
  });
}
function Eo({ meta: e, origin: t, store: n, t: r }) {
  let o = "table";
  const a = me("table");
  let i = "duration", s = "asc", l = null, m = null, f = !1;
  const x = me("idle"), E = me(null), R = me(null);
  let A = 0;
  const b = e.extra && e.extra.proxied ? `/svc/${n.database}/` : `${location.protocol}//${e.extra && e.extra.port}/`, B = e.extra && e.extra.token || "";
  let k = e.filters || void 0, $ = k;
  const q = e.report || {}, W = e.permissions || {}, ie = !!(q.editable && W.haschangeperm);
  function ce() {
    window.reportkey = e.reportkey, co(e), window.initialfilter = k, window.default_sort = e.default_sort || "", window.currency = "", window.editable = ie, window.service_url = b, window.svc_url = b, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = o, window.service_token = B, window.groupingcfg = e.extra && e.extra.groupingcfg || null, window.groupBy = e.extra && e.extra.groupBy || null, window.default_operationplan_type = e.extra && e.extra.default_operationplan_type || null, window.language = n.language, window.currentdate = e.extra && e.extra.currentdate, window.actions = {};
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
    u && ["table", "kanban", "calendarmonth", "calendarweek", "calendarday"].includes(u) ? o = u : (o = e.preferences && e.preferences.mode || "table", o === "gantt" && (o = "table")), i = e.preferences && e.preferences.calendarmode || q.calendarmode || "duration", l = e.preferences && e.preferences.grouping || null, s = e.preferences && e.preferences.groupingdir || "asc", window.mode = o, a.value = o;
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
    if (x.value === "ready" && y) {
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
    const u = window.jQuery, T = q.editable && q.multiselect && !e.is_popup && W.hasaddperm, y = {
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
      height: q.height ? q.height : Math.max(150, u(window).height() - u("#grid").offset().top - (q.heightmargin || 85)),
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
    u("#grid").jqGrid(ge()), q.frozenColumns > 0 && u("#grid").jqGrid("setFrozenColumns"), ie && u("th").bindFirst("click", window.upload.validateSort), e.filters && window.grid.getFilterGroup(u("#grid"), e.filters, !0, u("#curfilter")), u("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
  }
  function Me() {
    return window.kanban_card_template_promise = fetch(`${n.prefix}/input/kanbancard.html/`, {
      credentials: "same-origin"
    }).then((u) => u.ok ? u.text() : "").then((u) => {
      const T = u.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
      return window.kanban_card_template = T, T;
    }).catch(() => ""), window.kanban_card_template_promise;
  }
  async function Z() {
    const u = window.jQuery;
    if (f || !u) return;
    f = !0;
    const T = ++A;
    ce(), await Me(), x.value = "loading", E.value = null;
    try {
      await Promise.all(
        _o.map((y) => So(y.src, y.module))
      );
    } catch (y) {
      if (T !== A) return;
      x.value = "error", E.value = y && y.message || String(y), f = !1;
      return;
    }
    if (T === A) {
      try {
        await Vn(ho, go, { target: document.getElementById("app") });
      } catch (y) {
        if (T !== A) return;
        x.value = "error", E.value = y && y.message || "Detail panel failed to load", f = !1;
        return;
      }
      if (T === A) {
        if (x.value = "ready", E.value = null, re(), $e(), window.preferences && window.preferences.height) {
          const y = Math.max(150, Math.floor(window.preferences.height));
          u("#content-main").css("height", y + "px"), R.value = y, setTimeout(de, 100);
        } else
          R.value = Math.max(150, u("#content-main").height() || 220);
        S(), X(o === "table" ? "gridmode" : o === "kanban" ? "kanbanmode" : "calendarmode"), J(o);
        try {
          const y = document.getElementById("resize-handle"), M = document.getElementById("content-main");
          if (y && M) {
            let V = !1, F = 0, L = 0;
            const ee = (le) => {
              if (!V) return;
              const We = Math.max(150, L + (le.clientY - F));
              M.style.height = We + "px", R.value = We, de();
            }, fe = () => {
              V && (V = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(M.getBoundingClientRect().height)), R.value = Math.floor(M.getBoundingClientRect().height), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", ee), window.removeEventListener("pointerup", fe));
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
        window.addEventListener("resize", h);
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
      T.stopImmediatePropagation(), o === "kanban" ? se("triggerSave", { execute: "triggerSave" }) : Ee(o) ? xo() && (u("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(ko(), () => {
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
  function h() {
    const u = window.jQuery;
    if (o === "kanban" || String(o).startsWith("calendar")) {
      const T = u("#workarea").width() - u("#detailspanel").width() - u("#resize-handle").parent().width();
      u("#grid").setGridWidth(T), u("#kanban").css("width", T - 25);
    } else o === "table" && u("#grid").setGridWidth(u("#content-main").width());
  }
  async function N() {
    const u = window.jQuery;
    if (++A, x.value = "idle", pe = [], !!u) {
      window.removeEventListener("resize", h), clearTimeout(m);
      try {
        await Vn(wo, yo, {}, 2e3);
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
  return { init: Z, destroy: N, mode: a, editable: ie, getDirtyData: he, widgetStatus: x, widgetError: E, contentHeight: R };
}
function br(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Oo } = Object.prototype, { getPrototypeOf: st } = Object, { iterator: At, toStringTag: vr } = Symbol, Tt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), kr = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), xr = (e, t, n) => e === Object.prototype || !n && t === null, Do = (e) => {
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
    if (xr(n, o, n === e))
      return !1;
    if (Tt(n, t))
      return !0;
    n = o;
  }
  return !1;
}, Ro = (e, t) => e != null && Pt(e, t) ? e[t] : void 0, Co = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = st(e);
  if (t === null && Do(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), o = [];
  let a = e;
  for (; a != null && o.indexOf(a) === -1; ) {
    o.push(a);
    const i = a === e ? t : st(a);
    if (xr(a, i, a === e))
      break;
    const s = Object.getOwnPropertyNames(a);
    Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(a));
    for (const l of s)
      kr(l) || Tt(r, l) || (n[l] = e[l], r[l] = !0);
    a = i;
  }
  return n;
}, Cn = /* @__PURE__ */ ((e) => (t) => {
  const n = Oo.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), et = (e) => (e = e.toLowerCase(), (t) => Cn(t) === e), Qt = (e) => (t) => typeof t === e, { isArray: ft } = Array, mt = Qt("undefined");
function xt(e) {
  return e !== null && !mt(e) && e.constructor !== null && !mt(e.constructor) && Je(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const _r = et("ArrayBuffer");
function To(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && _r(e.buffer), t;
}
const Po = Qt("string"), Je = Qt("function"), Sr = Qt("number"), _t = (e) => e !== null && typeof e == "object", Ao = (e) => e === !0 || e === !1, Ut = (e) => {
  if (!_t(e))
    return !1;
  const t = st(e);
  return (t === null || t === Object.prototype || st(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !Pt(e, vr) && !Pt(e, At);
}, $o = (e) => {
  if (!_t(e) || xt(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Lo = et("Date"), Fo = et("File"), No = (e) => !!(e && typeof e.uri < "u"), jo = (e) => e && typeof e.getParts < "u", Mo = et("Blob"), Bo = et("FileList"), qo = et("Set"), Uo = (e) => _t(e) && Je(e.pipe);
function Io() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Yn = Io(), Qn = typeof Yn.FormData < "u" ? Yn.FormData : void 0, Ho = (e) => {
  if (!e) return !1;
  if (Qn && e instanceof Qn) return !0;
  const t = st(e);
  if (!t || t === Object.prototype || !Je(e.append)) return !1;
  const n = Cn(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Je(e.toString) && e.toString() === "[object FormData]";
}, zo = et("URLSearchParams"), [Wo, Vo, Go, Yo] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(et), Qo = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function $t(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), ft(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (xt(e))
      return;
    const a = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = a.length;
    let s;
    for (r = 0; r < i; r++)
      s = a[r], t.call(null, e[s], s, e);
  }
}
function Er(e, t) {
  if (xt(e))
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
function bn(...e) {
  const { caseless: t, skipUndefined: n } = Or(this) && this || {}, r = {}, o = (a, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = t && typeof i == "string" && Er(r, i) || i, l = Tt(r, s) ? r[s] : void 0;
    Ut(l) && Ut(a) ? r[s] = bn(l, a) : Ut(a) ? r[s] = bn({}, a) : ft(a) ? r[s] = a.slice() : (!n || !mt(a)) && (r[s] = a);
  };
  for (let a = 0, i = e.length; a < i; a++) {
    const s = e[a];
    if (!s || xt(s) || ($t(s, o), typeof s != "object" || ft(s)))
      continue;
    const l = Object.getOwnPropertySymbols(s);
    for (let m = 0; m < l.length; m++) {
      const f = l[m];
      sa.call(s, f) && o(s[f], f);
    }
  }
  return r;
}
const Jo = (e, t, n, { allOwnKeys: r } = {}) => ($t(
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
), e), Xo = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Ko = (e, t, n, r) => {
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
}, Zo = (e, t, n, r) => {
  let o, a, i;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), a = o.length; a-- > 0; )
      i = o[a], (!r || r(i, e, t)) && !s[i] && (t[i] = e[i], s[i] = !0);
    e = n !== !1 && st(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, ea = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, ta = (e) => {
  if (!e) return null;
  if (ft(e)) return e;
  let t = e.length;
  if (!Sr(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, na = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && st(Uint8Array)), ra = (e, t) => {
  const r = (e && e[At]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const a = o.value;
    t.call(e, a[0], a[1]);
  }
}, oa = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, aa = et("HTMLFormElement"), ia = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), { propertyIsEnumerable: sa } = Object.prototype, la = et("RegExp"), Dr = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  $t(n, (o, a) => {
    let i;
    (i = t(o, a, e)) !== !1 && (r[a] = i || o);
  }), Object.defineProperties(e, r);
}, da = (e) => {
  Dr(e, (t, n) => {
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
}, ua = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((a) => {
      n[a] = !0;
    });
  };
  return ft(e) ? r(e) : r(String(e).split(t)), n;
}, ca = () => {
}, pa = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function fa(e) {
  return !!(e && Je(e.append) && e[vr] === "FormData" && e[At]);
}
const ma = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (_t(r)) {
      if (t.has(r))
        return;
      if (xt(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let o;
        if (qo(r)) {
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
}, ha = et("AsyncFunction"), ga = (e) => e && (_t(e) || Je(e)) && Je(e.then) && Je(e.catch), Rr = ((e, t) => e ? setImmediate : t ? ((n, r) => (ct.addEventListener(
  "message",
  ({ source: o, data: a }) => {
    o === ct && a === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), ct.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Je(ct.postMessage)), wa = typeof queueMicrotask < "u" ? queueMicrotask.bind(ct) : typeof process < "u" && process.nextTick || Rr, Cr = (e) => e != null && Je(e[At]), ya = (e) => e != null && Pt(e, At) && Cr(e), c = {
  isArray: ft,
  isArrayBuffer: _r,
  isBuffer: xt,
  isFormData: Ho,
  isArrayBufferView: To,
  isString: Po,
  isNumber: Sr,
  isBoolean: Ao,
  isObject: _t,
  isPlainObject: Ut,
  isEmptyObject: $o,
  isReadableStream: Wo,
  isRequest: Vo,
  isResponse: Go,
  isHeaders: Yo,
  isUndefined: mt,
  isDate: Lo,
  isFile: Fo,
  isReactNativeBlob: No,
  isReactNative: jo,
  isBlob: Mo,
  isRegExp: la,
  isFunction: Je,
  isStream: Uo,
  isURLSearchParams: zo,
  isTypedArray: na,
  isFileList: Bo,
  forEach: $t,
  merge: bn,
  extend: Jo,
  trim: Qo,
  stripBOM: Xo,
  inherits: Ko,
  toFlatObject: Zo,
  kindOf: Cn,
  kindOfTest: et,
  endsWith: ea,
  toArray: ta,
  forEachEntry: ra,
  matchAll: oa,
  isHTMLForm: aa,
  hasOwnProperty: Tt,
  hasOwnProp: Tt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: Pt,
  getSafeProp: Ro,
  toSafeFlatObject: Co,
  reduceDescriptors: Dr,
  freezeMethods: da,
  toObjectSet: ua,
  toCamelCase: ia,
  noop: ca,
  toFiniteNumber: pa,
  findKey: Er,
  global: ct,
  isContextDefined: Or,
  isSpecCompliantForm: fa,
  toJSONObject: ma,
  isAsyncFn: ha,
  isThenable: ga,
  setImmediate: Rr,
  asap: wa,
  isIterable: Cr,
  isSafeIterable: ya
}, ba = c.toObjectSet([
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
]), va = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim();
    const s = c.hasOwnProp(t, n);
    !n || s && c.hasOwnProp(ba, n) || (n === "set-cookie" ? s ? t[n].push(r) : t[n] = [r] : t[n] = s ? t[n] + ", " + r : r);
  }), t;
};
function ka(e) {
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
const xa = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), _a = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Tn(e, t) {
  return c.isArray(e) ? e.map((n) => Tn(n, t)) : ka(String(e).replace(t, ""));
}
const Sa = (e) => Tn(e, xa), Ea = (e) => Tn(e, _a);
function Tr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return c.forEach(e.toJSON(), (n, r) => {
    t[r] = Ea(n);
  }), t;
}
const Jn = Symbol("internals");
function Dt(e) {
  return e && String(e).trim().toLowerCase();
}
function It(e) {
  return e === !1 || e == null ? e : c.isArray(e) ? e.map(It) : Sa(String(e));
}
function Oa(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Da = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function nn(e) {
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
function Ra(e) {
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
function Ca(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, o = !1, a = !1;
  function i(s) {
    const l = nn(n.slice(r, s)), m = l.indexOf("=");
    if (m < 1)
      return;
    const f = nn(l.slice(0, m));
    if (!Da.test(f))
      return;
    const x = f.toLowerCase();
    if (x === "__proto__" || x === "constructor" || x === "prototype")
      return;
    const E = nn(l.slice(m + 1));
    t[x] = Ra(E);
  }
  for (let s = 0; s < n.length; s++) {
    const l = n.charCodeAt(s);
    o ? a ? a = !1 : l === 92 ? a = !0 : l === 34 && (o = !1) : l === 34 ? o = !0 : (l === 44 || l === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const Ta = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function rn(e, t, n, r, o) {
  if (c.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!c.isString(t)) {
    if (c.isString(r))
      return t.indexOf(r) !== -1;
    if (c.isRegExp(r))
      return r.test(t);
  }
}
function Pa(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Aa(e, t) {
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
    function a(s, l, m) {
      const f = Dt(l);
      if (!f)
        return;
      const x = c.findKey(o, f);
      (!x || o[x] === void 0 || m === !0 || m === void 0 && o[x] !== !1) && (o[x || l] = It(s));
    }
    const i = (s, l) => c.forEach(s, (m, f) => a(m, f, l));
    if (c.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (c.isString(t) && (t = t.trim()) && !Ta(t))
      i(va(t), n);
    else if (c.isObject(t) && c.isSafeIterable(t)) {
      let s = /* @__PURE__ */ Object.create(null), l, m;
      for (const f of t) {
        if (!c.isArray(f))
          throw new TypeError("Object iterator must return a key-value pair");
        m = f[0], c.hasOwnProp(s, m) ? (l = s[m], s[m] = c.isArray(l) ? [...l, f[1]] : [l, f[1]]) : s[m] = f[1];
      }
      i(s, n);
    } else
      t != null && a(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Dt(t), t) {
      const r = c.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return Oa(o);
        if (c.isFunction(n))
          return n.call(this, o, r);
        if (c.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Dt(t), t) {
      const r = c.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || rn(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function a(i) {
      if (i = Dt(i), i) {
        const s = c.findKey(r, i);
        s && (!n || rn(r, r[s], s, n)) && (delete r[s], o = !0);
      }
    }
    return c.isArray(t) ? t.forEach(a) : a(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const a = n[r];
      (!t || rn(this, this[a], a, t, !0)) && (delete this[a], o = !0);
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
      const s = t ? Pa(a) : String(a).trim();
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
    return Ca(t);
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
      const s = Dt(i);
      r[s] || (Aa(o, i), r[s] = !0);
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
function $a(e) {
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
function La(e, t) {
  const n = new Set(t.map((a) => String(a).toLowerCase())), r = [], o = (a) => {
    if (a === null || typeof a != "object" || c.isBuffer(a)) return a;
    if (r.indexOf(a) !== -1) return;
    a instanceof Ge && (a = a.toJSON()), r.push(a);
    let i;
    if (c.isArray(a))
      i = [], a.forEach((s, l) => {
        const m = o(s);
        c.isUndefined(m) || (i[l] = m);
      });
    else {
      if (!c.isPlainObject(a) && $a(a))
        return r.pop(), a;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, l] of Object.entries(a)) {
        const m = n.has(s.toLowerCase()) ? Wt : o(l);
        c.isUndefined(m) || (i[s] = m);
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
function Fa(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? Xn(n.message) : Xn(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let U = class Pr extends Error {
  static from(t, n, r, o, a, i) {
    let s = t.message;
    !s && c.isArray(t.errors) && t.errors.length && (s = Fa(t));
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
    const t = this.config, n = t && c.hasOwnProp(t, "redact") ? t.redact : void 0, r = c.isArray(n) && n.length > 0 ? La(t, n) : c.toJSONObject(t);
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
U.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
U.ERR_BAD_OPTION = "ERR_BAD_OPTION";
U.ECONNABORTED = "ECONNABORTED";
U.ETIMEDOUT = "ETIMEDOUT";
U.ECONNREFUSED = "ECONNREFUSED";
U.ERR_NETWORK = "ERR_NETWORK";
U.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
U.ERR_DEPRECATED = "ERR_DEPRECATED";
U.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
U.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
U.ERR_CANCELED = "ERR_CANCELED";
U.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
U.ERR_INVALID_URL = "ERR_INVALID_URL";
U.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Na = null, Ar = 100;
function vn(e) {
  return c.isPlainObject(e) || c.isArray(e);
}
function $r(e) {
  return c.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function on(e, t, n) {
  return e ? e.concat(t).map(function(o, a) {
    return o = $r(o), !n && a ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function ja(e) {
  return c.isArray(e) && !e.some(vn);
}
const Ma = c.toFlatObject(c, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Jt(e, t, n) {
  if (!c.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = ($, q) => {
    const W = c.getSafeProp(n, $);
    return c.isUndefined(W) ? q : W;
  }, o = r("metaTokens", !0), a = r("visitor") || b, i = r("dots", !1), s = r("indexes", !1), l = r("Blob") || typeof Blob < "u" && Blob, m = r("maxDepth", Ar), f = l && c.isSpecCompliantForm(t), x = [];
  if (!c.isFunction(a))
    throw new TypeError("visitor must be a function");
  function E($) {
    if ($ === null) return "";
    if (c.isDate($))
      return $.toISOString();
    if (c.isBoolean($))
      return $.toString();
    if (!f && c.isBlob($))
      throw new U("Blob is not supported. Use a Buffer instead.");
    if (c.isArrayBuffer($) || c.isTypedArray($)) {
      if (f && typeof l == "function")
        return new l([$]);
      throw new U(
        "Blob is not supported. Use a Buffer instead.",
        U.ERR_NOT_SUPPORT
      );
    }
    return $;
  }
  function R($) {
    if ($ > m)
      throw new U(
        "Object is too deeply nested (" + $ + " levels). Max depth: " + m,
        U.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function A($, q) {
    if (m === 1 / 0)
      return JSON.stringify($);
    const W = [];
    return JSON.stringify($, function(ce, oe) {
      if (!c.isObject(oe))
        return oe;
      for (; W.length && W[W.length - 1] !== this; )
        W.pop();
      return W.push(oe), R(q + W.length - 1), oe;
    });
  }
  function b($, q, W) {
    let ie = $;
    if (c.isReactNative(t) && c.isReactNativeBlob($))
      return t.append(on(W, q, i), E($)), !1;
    if ($ && !W && typeof $ == "object") {
      if (c.endsWith(q, "{}"))
        q = o ? q : q.slice(0, -2), $ = A($, 1);
      else if (c.isArray($) && ja($) || (c.isFileList($) || c.endsWith(q, "[]")) && (ie = c.toArray($)))
        return q = $r(q), ie.forEach(function(oe, Q) {
          !(c.isUndefined(oe) || oe === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? on([q], Q, i) : s === null ? q : q + "[]",
            E(oe)
          );
        }), !1;
    }
    return vn($) ? !0 : (t.append(on(W, q, i), E($)), !1);
  }
  const B = Object.assign(Ma, {
    defaultVisitor: b,
    convertValue: E,
    isVisitable: vn
  });
  function k($, q, W = 0) {
    if (!c.isUndefined($)) {
      if (R(W), x.indexOf($) !== -1)
        throw new Error("Circular reference detected in " + q.join("."));
      x.push($), c.forEach($, function(ce, oe) {
        (!(c.isUndefined(ce) || ce === null) && a.call(t, ce, c.isString(oe) ? oe.trim() : oe, q, B)) === !0 && k(ce, q ? q.concat(oe) : [oe], W + 1);
      }), x.pop();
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
  this._pairs = [], e && Jt(e, this, t);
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
function Ba(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Fr(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = c.isFunction(n) ? {
    serialize: n
  } : n, o = c.getSafeProp(r, "encode") || Ba, a = c.getSafeProp(r, "serialize");
  let i;
  if (a ? i = a(t, r) : i = c.isURLSearchParams(t) ? t.toString() : new Pn(t, r).toString(o), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const Rt = Symbol("internals");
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
    this.handlers = [], this[Rt] = {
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
    }, a = this[Rt];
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
    const n = this[Rt];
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
    this.handlers && (this.handlers = [], Ct(this, this[Rt]));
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
    const n = this[Rt];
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
}, qa = typeof URLSearchParams < "u" ? URLSearchParams : Pn, Ua = typeof FormData < "u" ? FormData : null, Ia = typeof Blob < "u" ? Blob : null, Ha = {
  isBrowser: !0,
  classes: {
    URLSearchParams: qa,
    FormData: Ua,
    Blob: Ia
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, $n = typeof window < "u" && typeof document < "u", kn = typeof navigator == "object" && navigator || void 0, za = $n && (!kn || ["ReactNative", "NativeScript", "NS"].indexOf(kn.product) < 0), Wa = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Va = $n && window.location.href || "http://localhost", Ga = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: $n,
  hasStandardBrowserEnv: za,
  hasStandardBrowserWebWorkerEnv: Wa,
  navigator: kn,
  origin: Va
}, Symbol.toStringTag, { value: "Module" })), Be = {
  ...Ga,
  ...Ha
};
function Ya(e, t) {
  return Jt(e, new Be.classes.URLSearchParams(), {
    visitor: function(n, r, o, a) {
      return Be.isNode && c.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : a.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const tr = Ar;
function jr(e) {
  if (e > tr)
    throw new U(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + tr,
      U.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Qa(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    jr(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function Ja(e) {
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
    return i = !i && c.isArray(o) ? o.length : i, l ? (c.hasOwnProp(o, i) ? o[i] = c.isArray(o[i]) ? o[i].concat(r) : [o[i], r] : o[i] = r, !s) : ((!c.hasOwnProp(o, i) || !c.isObject(o[i])) && (o[i] = []), t(n, r, o[i], a) && c.isArray(o[i]) && (o[i] = Ja(o[i])), !s);
  }
  if (c.isFormData(e) && c.isFunction(e.entries)) {
    const n = {};
    return c.forEachEntry(e, (r, o) => {
      t(Qa(r), o, n, 0);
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
function Xa(e, t, n) {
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
          return Ya(t, l).toString();
        if ((s = c.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const m = yt(this, "env"), f = m && m.FormData;
          return Jt(
            s ? { "files[]": t } : t,
            f && new f(),
            l
          );
        }
      }
      return a || o ? (n.setContentType("application/json", !1), Xa(t)) : t;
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
            throw l.name === "SyntaxError" ? U.from(l, U.ERR_BAD_RESPONSE, this, null, yt(this, "response")) : l;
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
c.forEach(Br, (e) => {
  Lt.headers[e] = {};
});
function an(e, t) {
  const n = this || Lt, r = t || n, o = Ge.from(r.headers);
  let a = r.data;
  return c.forEach(e, function(s) {
    a = s.call(n, a, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), a;
}
function qr(e) {
  return !!(e && e.__CANCEL__);
}
let Ft = class extends U {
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
    super(t ?? "canceled", U.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function Ur(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new U(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? U.ERR_BAD_REQUEST : U.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const Ka = /[\t\n\r]/g;
function Ir(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(Ka, "");
}
function sn(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function Za(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, a = 0, i;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const m = Date.now(), f = r[a];
    i || (i = m), n[o] = l, r[o] = m;
    let x = a, E = 0;
    for (; x !== o; )
      E += n[x++], x = x % e;
    if (o = (o + 1) % e, o === a && (a = (a + 1) % e), m - i < t)
      return;
    const R = f && m - f;
    return R ? Math.round(E * 1e3 / R) : void 0;
  };
}
function ei(e, t) {
  let n = 0, r = 1e3 / t, o, a;
  const i = (f, x = Date.now()) => {
    n = x, o = null, a && (clearTimeout(a), a = null), e(...f);
  };
  return [(...f) => {
    const x = Date.now(), E = x - n;
    E >= r ? i(f, x) : (o = f, a || (a = setTimeout(() => {
      a = null, i(o);
    }, r - E)));
  }, () => o && i(o), (...f) => i(f)];
}
const Vt = (e, t, n = 3) => {
  let r = 0;
  const o = Za(50, 250);
  return ei((a) => {
    if (!a || !c.isNumber(a.loaded))
      return;
    const i = a.loaded, s = a.lengthComputable ? a.total : void 0, l = Math.max(0, s != null ? Math.min(i, s) : i), m = Math.max(0, l - r), f = o(m);
    r = Math.max(r, l);
    const x = {
      loaded: l,
      total: s,
      progress: s ? l / s : void 0,
      bytes: m,
      rate: f || void 0,
      estimated: f && s ? (s - l) / f : void 0,
      event: a,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(x);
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
}, rr = (e, t = c.asap) => (...n) => t(() => e(...n)), ti = Be.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, Be.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(Be.origin),
  Be.navigator && /(msie|trident)/i.test(Be.navigator.userAgent)
) : () => !0, ni = Be.hasStandardBrowserEnv ? (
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
function ri(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function oi(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const ai = /^https?:(?!\/\/)/i;
function ii(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${Wt}`);
}
function si(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Wt}@`), n = t.indexOf("#"), o = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Wt}`
  );
  return n === -1 ? o : `${o}#${ii(t.slice(n + 1))}`;
}
function or(e, t) {
  if (typeof e == "string") {
    const n = Ir(e);
    if (ai.test(n))
      throw new U(
        `Invalid URL ${JSON.stringify(si(n))}: missing "//" after protocol`,
        U.ERR_INVALID_URL,
        t
      );
  }
}
function Hr(e, t, n, r) {
  or(t, r);
  let o = !ri(t);
  return e && (o || n === !1) ? (or(e, r), oi(e, t)) : t;
}
const ar = (e) => e instanceof Ge ? { ...e } : e, li = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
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
  function r(f, x, E, R) {
    return c.isPlainObject(f) && c.isPlainObject(x) ? c.merge.call({ caseless: R }, f, x) : c.isPlainObject(x) ? c.merge({}, x) : c.isArray(x) ? x.slice() : x;
  }
  function o(f, x, E, R) {
    if (c.isUndefined(x)) {
      if (!c.isUndefined(f))
        return r(void 0, f, E, R);
    } else return r(f, x, E, R);
  }
  function a(f, x) {
    if (!c.isUndefined(x))
      return r(void 0, x);
  }
  function i(f, x) {
    if (c.isUndefined(x)) {
      if (!c.isUndefined(f))
        return r(void 0, f);
    } else return r(void 0, x);
  }
  function s(f) {
    const x = c.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!c.isUndefined(x))
      if (c.isPlainObject(x)) {
        if (c.hasOwnProp(x, f))
          return x[f];
      } else
        return;
    const E = c.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (c.isPlainObject(E) && c.hasOwnProp(E, f))
      return E[f];
  }
  function l(f, x, E) {
    if (c.hasOwnProp(t, E))
      return r(f, x);
    if (c.hasOwnProp(e, E))
      return r(void 0, f);
  }
  const m = {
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
    headers: (f, x, E) => o(ar(f), ar(x), E, !0)
  };
  return c.forEach(li({ ...e, ...t }), function(x) {
    if (x === "__proto__" || x === "constructor" || x === "prototype") return;
    const E = c.hasOwnProp(m, x) ? m[x] : o, R = c.hasOwnProp(e, x) ? e[x] : void 0, A = c.hasOwnProp(t, x) ? t[x] : void 0, b = E(R, A, x);
    c.isUndefined(b) && E !== l || (n[x] = b);
  }), c.hasOwnProp(t, "validateStatus") && c.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (c.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const di = ["content-type", "content-length"];
function ui(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, o]) => {
    di.includes(r.toLowerCase()) && e.set(r, o);
  });
}
const ci = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function zr(e) {
  const t = ht({}, e), n = (E) => c.hasOwnProp(t, E) ? t[E] : void 0, r = n("data");
  let o = n("withXSRFToken");
  const a = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const l = n("auth"), m = n("baseURL"), f = n("allowAbsoluteUrls"), x = n("url");
  if (t.headers = s = Ge.from(s), t.url = Fr(
    Hr(m, x, f, t),
    n("params"),
    n("paramsSerializer")
  ), l) {
    const E = c.getSafeProp(l, "username") || "", R = c.getSafeProp(l, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(E + ":" + (R ? ci(R) : ""))
      );
    } catch (A) {
      throw U.from(A, U.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (c.isFormData(r)) {
    const E = c.getSafeProp(r, "getHeaders");
    Be.hasStandardBrowserEnv || Be.hasStandardBrowserWebWorkerEnv || c.isReactNative(r) ? s.setContentType(void 0) : c.isFunction(E) && ui(s, E.call(r), n("formDataHeaderPolicy"));
  }
  if (Be.hasStandardBrowserEnv && (c.isFunction(o) && (o = o(t)), o === !0 || o == null && ti(t.url))) {
    const R = a && i && ni.read(i);
    R && s.set(a, R);
  }
  return t;
}
const pi = typeof XMLHttpRequest < "u", fi = pi && function(e) {
  return new Promise(function(n, r) {
    const o = zr(e);
    let a = o.data;
    const i = Ge.from(o.headers).normalize();
    let { responseType: s, onUploadProgress: l, onDownloadProgress: m } = o, f, x, E, R, A, b;
    function B() {
      R && R(), A && A(), o.cancelToken && o.cancelToken.unsubscribe(f), o.signal && o.signal.removeEventListener("abort", f);
    }
    let k = new XMLHttpRequest();
    k.open(o.method.toUpperCase(), o.url, !0), k.timeout = o.timeout;
    function $(W) {
      if (!k)
        return;
      if (k.status === 0 && (sn(Ir(o.url)) || sn(Be.origin)) !== "file" && !(k.responseURL && k.responseURL.startsWith("file:"))) {
        r(new U("Request aborted", U.ECONNABORTED, e, k)), B(), k = null;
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
      Ur(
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
      k && (r(new U("Request aborted", U.ECONNABORTED, e, k)), B(), k = null);
    }, k.onerror = function(ie) {
      const ce = ie && ie.message ? ie.message : "Network Error", oe = new U(ce, U.ERR_NETWORK, e, k);
      oe.event = ie || null, r(oe), B(), k = null;
    }, k.ontimeout = function() {
      let ie = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const ce = o.transitional || An;
      o.timeoutErrorMessage && (ie = o.timeoutErrorMessage), r(
        new U(
          ie,
          ce.clarifyTimeoutError ? U.ETIMEDOUT : U.ECONNABORTED,
          e,
          k
        )
      ), B(), k = null;
    }, a === void 0 && i.setContentType(null), "setRequestHeader" in k && c.forEach(Tr(i), function(ie, ce) {
      k.setRequestHeader(ce, ie);
    }), c.isUndefined(o.withCredentials) || (k.withCredentials = !!o.withCredentials), s && s !== "json" && (k.responseType = o.responseType), m && ([E, A, b] = Vt(
      m,
      !0
    ), k.addEventListener("progress", E)), l && k.upload && ([x, R] = Vt(l), k.upload.addEventListener("progress", x), k.upload.addEventListener("loadend", R)), (o.cancelToken || o.signal) && (f = (W) => {
      k && (r(!W || W.type ? new Ft(null, e, k) : W), k.abort(), B(), k = null);
    }, o.cancelToken && o.cancelToken.subscribe(f), o.signal && (o.signal.aborted ? f() : o.signal.addEventListener("abort", f)));
    const q = sn(o.url);
    if (q && !Be.protocols.includes(q)) {
      r(
        new U(
          "Unsupported protocol " + q + ":",
          U.ERR_BAD_REQUEST,
          e
        )
      ), B();
      return;
    }
    k.send(a || null);
  });
}, mi = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const o = function(l) {
    if (!r) {
      r = !0, i();
      const m = l instanceof Error ? l : this.reason;
      n.abort(
        m instanceof U ? m : new Ft(m instanceof Error ? m.message : m)
      );
    }
  };
  let a = t && setTimeout(() => {
    a = null, o(new U(`timeout of ${t}ms exceeded`, U.ETIMEDOUT));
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
}, hi = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, gi = async function* (e, t) {
  for await (const n of wi(e))
    yield* hi(n, t);
}, wi = async function* (e) {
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
  const o = gi(e, t);
  let a = 0, i, s = (l) => {
    i || (i = !0, r && r(l));
  };
  return new ReadableStream(
    {
      async pull(l) {
        try {
          const { done: m, value: f } = await o.next();
          if (m) {
            s(), l.close();
            return;
          }
          let x = f.byteLength;
          if (n) {
            let E = a += x;
            n(E);
          }
          l.enqueue(new Uint8Array(f));
        } catch (m) {
          throw s(m), m;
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
}, sr = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Wr = (e, t, n) => t + 2 < n && sr(e.charCodeAt(t + 1)) && sr(e.charCodeAt(t + 2)), lr = (e) => e <= 57 ? e - 48 : (e & 223) - 55, yi = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, bi = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, vi = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, ki = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, xi = (e) => {
  const t = e.length;
  let n = 0, r = 0, o = !1;
  for (let a = 0; a < t; a++) {
    let i = e.charCodeAt(a);
    if (i === 37 && Wr(e, a, t) && (i = lr(e.charCodeAt(a + 1)) * 16 + lr(e.charCodeAt(a + 2)), a += 2), !bi(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!yi(i) || r > 0) {
        o = !0;
        continue;
      }
      n++;
    }
  }
  return o || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? ki(e) : vi(n);
}, _i = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), o = e.slice(n + 1);
  if (/;base64/i.test(r))
    return t(o);
  let i = 0;
  for (let s = 0, l = o.length; s < l; s++) {
    const m = o.charCodeAt(s);
    if (m === 37 && Wr(o, s, l))
      i += 1, s += 2;
    else if (m < 128)
      i += 1;
    else if (m < 2048)
      i += 2;
    else if (m >= 55296 && m <= 56319 && s + 1 < l) {
      const f = o.charCodeAt(s + 1);
      f >= 56320 && f <= 57343 ? (i += 4, s++) : i += 3;
    } else
      i += 3;
  }
  return i;
};
function Si(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return _i(
    t === -1 ? e : e.slice(0, t),
    xi
  );
}
const Ln = "1.20.0", dr = 64 * 1024, Ei = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: Bt } = c, Oi = (e) => encodeURIComponent(e).replace(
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
}, Di = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, Ri = (e) => {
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
  const { fetch: o, Request: a, Response: i } = e, s = o ? Bt(o) : typeof fetch == "function", l = Bt(a), m = Bt(i);
  if (!s)
    return !1;
  const f = s && Bt(n), x = s && (typeof r == "function" ? /* @__PURE__ */ ((k) => ($) => k.encode($))(new r()) : async (k) => new Uint8Array(await new a(k).arrayBuffer())), E = l && f && cr(() => {
    let k = !1;
    const $ = new a(Be.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return k = !0, "half";
      }
    }), q = $.headers.has("Content-Type");
    return $.body != null && $.body.cancel(), k && !q;
  }), R = m && f && cr(() => c.isReadableStream(new i("").body)), A = {
    stream: R && ((k) => k.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((k) => {
    !A[k] && (A[k] = ($, q) => {
      let W = $ && $[k];
      if (W)
        return W.call($);
      throw new U(
        `Response type '${k}' is not supported`,
        U.ERR_NOT_SUPPORT,
        q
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
      return (await x(k)).byteLength;
  }, B = async (k, $) => {
    const q = c.toFiniteNumber(k.getContentLength());
    return q ?? b($);
  };
  return async (k) => {
    let {
      url: $,
      method: q,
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
      maxBodyLength: D,
      maxRedirects: z
    } = zr(k);
    const be = c.isNumber(j) && j > -1, de = c.isNumber(D) && D > -1, De = (Z) => c.hasOwnProp(k, Z) ? k[Z] : void 0;
    let ue = o || fetch;
    J = J ? (J + "").toLowerCase() : "text";
    let he = mi(
      [ie, ce && ce.toAbortSignal()],
      oe
    ), ne = null;
    const ge = he && he.unsubscribe && (() => {
      he.unsubscribe();
    });
    let Te, $e = null;
    const Me = () => new U(
      "Request body larger than maxBodyLength limit",
      U.ERR_BAD_REQUEST,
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
      if (Di($)) {
        const L = new URL($, Be.origin);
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
        "Basic " + btoa(Oi((Z.username || "") + ":" + (Z.password || "")))
      )), be && typeof $ == "string" && $.startsWith("data:") && Si($) > j)
        throw new U(
          "maxContentLength size of " + j + " exceeded",
          U.ERR_BAD_RESPONSE,
          k,
          ne
        );
      if (de && q !== "get" && q !== "head") {
        const L = await b(W);
        if (typeof L == "number" && isFinite(L) && (Te = L, L > D))
          throw Me();
      }
      const S = de && (c.isReadableStream(W) || c.isStream(W)), h = (L, ee, fe) => ir(
        L,
        dr,
        (ve) => {
          if (de && ve > D)
            throw $e = Me();
          ee && ee(ve);
        },
        fe
      );
      if (E && q !== "get" && q !== "head" && (X || S)) {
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
            W = h(L.body, fe, ve);
          }
        }
      } else if (S && !l && f && q !== "get" && q !== "head")
        W = h(W);
      else if (S && l && !E && q !== "get" && q !== "head")
        throw new U(
          "Stream request bodies are not supported by the current fetch implementation",
          U.ERR_NOT_SUPPORT,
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
        method: q.toUpperCase(),
        headers: Tr(pe.normalize()),
        body: W,
        duplex: "half",
        credentials: N ? se : void 0
      });
      l && (c.forEach(Ei, (L, ee) => {
        T[ee] === void 0 && (T[ee] = L);
      }), T.signal === void 0 && (T.signal = null), T.body === void 0 && (T.body = null)), z === 0 && (T.redirect = "manual", u && (u.redirect = "manual")), ne = l && new a($, T);
      let y = await (l ? ue(ne, u) : ue($, T));
      const M = Ge.from(y.headers);
      if (be) {
        const L = c.toFiniteNumber(M.getContentLength());
        if (L != null && L > j)
          throw new U(
            "maxContentLength size of " + j + " exceeded",
            U.ERR_BAD_RESPONSE,
            k,
            ne
          );
      }
      const V = R && (J === "stream" || J === "response");
      if (R && y.body && (Q || be || V && ge)) {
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
            throw new U(
              "maxContentLength size of " + j + " exceeded",
              U.ERR_BAD_RESPONSE,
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
      if (be && !R && !V) {
        let L;
        if (F != null && (typeof F.byteLength == "number" ? L = F.byteLength : typeof F.size == "number" ? L = F.size : typeof F == "string" && (L = typeof r == "function" ? new r().encode(F).byteLength : F.length)), typeof L == "number" && L > j)
          throw new U(
            "maxContentLength size of " + j + " exceeded",
            U.ERR_BAD_RESPONSE,
            k,
            ne
          );
      }
      return !V && ge && ge(), await new Promise((L, ee) => {
        Ur(L, ee, {
          data: F,
          headers: Ge.from(y.headers),
          status: y.status,
          statusText: y.statusText,
          config: k,
          request: ne
        });
      });
    } catch (Z) {
      if (ge && ge(), he && he.aborted && he.reason instanceof U) {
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
      if (Z instanceof U)
        throw ne && !Z.request && (Z.request = ne), Z;
      if (Z && Z.name === "TypeError" && /Load failed|fetch/i.test(Z.message)) {
        const Ee = new U(
          "Network Error",
          U.ERR_NETWORK,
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
      throw U.from(Z, Z && Z.code, k, ne, Z && Z.response);
    }
  };
}, Ci = /* @__PURE__ */ new Map(), Vr = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, a = [r, o, n];
  let i = a.length, s = i, l, m, f = Ci;
  for (; s--; )
    l = a[s], m = f.get(l), m === void 0 && f.set(l, m = s ? /* @__PURE__ */ new Map() : Ri(t)), f = m;
  return m;
};
Vr();
const Fn = {
  http: Na,
  xhr: fi,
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
const pr = (e) => `- ${e}`, Ti = (e) => c.isFunction(e) || e === null || e === !1;
function Pi(e, t) {
  e = c.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const a = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (o = r, !Ti(r) && (o = Fn[(s = String(r)).toLowerCase()], o === void 0))
      throw new U(`Unknown adapter '${s}'`);
    if (o && (c.isFunction(o) || (o = o.get(t))))
      break;
    a[s || "#" + i] = o;
  }
  if (!o) {
    const i = Object.entries(a).map(
      ([l, m]) => `adapter ${l} ` + (m === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let s = n ? i.length > 1 ? `since :
` + i.map(pr).join(`
`) : " " + pr(i[0]) : "as no adapter specified";
    throw new U(
      "There is no suitable adapter to dispatch the request " + s,
      U.ERR_NOT_SUPPORT
    );
  }
  return o;
}
const Gr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Pi,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Fn
};
function ln(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ft(null, e);
}
function dn(e) {
  const t = c.toSafeFlatObject(e);
  return ln(t), t.headers = Ge.from(c.getSafeProp(t, "headers")), t.data = an.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), Gr.getAdapter(t.adapter || Lt.adapter, t)(t).then(
    function(o) {
      ln(t), t.response = o;
      try {
        o.data = an.call(t, t.transformResponse, o);
      } finally {
        delete t.response;
      }
      return o.headers = Ge.from(o.headers), o;
    },
    function(o) {
      if (!qr(o) && (ln(t), o && o.response)) {
        t.response = o.response;
        try {
          o.response.data = an.call(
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
const Xt = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Xt[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const fr = {};
Xt.transitional = function(t, n, r) {
  function o(a, i) {
    return "[Axios v" + Ln + "] Transitional option '" + a + "'" + i + (r ? ". " + r : "");
  }
  return (a, i, s) => {
    if (t === !1)
      throw new U(
        o(i, " has been removed" + (n ? " in " + n : "")),
        U.ERR_DEPRECATED
      );
    return n && !fr[i] && (fr[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(a, i, s) : !0;
  };
};
Xt.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Ai(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new U("options must be an object", U.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const a = r[o], i = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : void 0;
    if (i) {
      const s = e[a], l = s === void 0 || i(s, a, e);
      if (l !== !0)
        throw new U(
          "option " + a + " must be " + l,
          U.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new U("Unknown option " + a, U.ERR_BAD_OPTION);
  }
}
const Ht = {
  assertOptions: Ai,
  validators: Xt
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
`, s + 1), m = l === -1 ? "" : i.slice(l + 1);
            String(r.stack).endsWith(m) || (r.stack += `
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
    const m = [];
    this.interceptors.response.forEach(function(b) {
      m.push(b.fulfilled, b.rejected);
    });
    let f, x = 0, E;
    if (!l) {
      const A = [dn.bind(this), void 0];
      for (A.unshift(...s), A.push(...m), E = A.length, f = Promise.resolve(n); x < E; )
        f = f.then(A[x++], A[x++]);
      return f;
    }
    E = s.length;
    let R = n;
    for (; x < E; ) {
      const A = s[x++], b = s[x++];
      try {
        R = A ? A(R) : R;
      } catch (B) {
        if (!b) {
          f = Promise.reject(B);
          break;
        }
        try {
          const k = b.call(this, B);
          c.isThenable(k) && (f = Promise.resolve(k).then(
            () => dn.call(this, R)
          ));
        } catch (k) {
          f = Promise.reject(k);
        }
        break;
      }
    }
    if (!f)
      try {
        f = dn.call(this, R);
      } catch (A) {
        f = Promise.reject(A);
      }
    for (x = 0, E = m.length; x < E; )
      f = f.then(m[x++], m[x++]);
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
let $i = class Yr {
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
function Li(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Fi(e) {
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
Ne.CancelToken = $i;
Ne.isCancel = qr;
Ne.VERSION = Ln;
Ne.toFormData = Jt;
Ne.AxiosError = U;
Ne.Cancel = Ne.CanceledError;
Ne.all = function(t) {
  return Promise.all(t);
};
Ne.spread = Li;
Ne.isAxiosError = Fi;
Ne.mergeConfig = ht;
Ne.AxiosHeaders = Ge;
Ne.formToJSON = (e) => Mr(c.isHTMLForm(e) ? new FormData(e) : e);
Ne.getAdapter = Gr.getAdapter;
Ne.HttpStatusCode = zt;
Ne.default = Ne;
const {
  Axios: _u,
  AxiosError: Su,
  CanceledError: Eu,
  isCancel: Ou,
  CancelToken: Du,
  VERSION: Ru,
  all: Cu,
  Cancel: Tu,
  isAxiosError: Pu,
  spread: Au,
  toFormData: $u,
  AxiosHeaders: Lu,
  HttpStatusCode: Fu,
  formToJSON: Nu,
  getAdapter: ju,
  mergeConfig: Mu,
  create: Bu
} = Ne, Kt = Ne.create({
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
Kt.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Kt.interceptors.response.use(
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
  const n = wn(e), r = me(null), o = me(null), a = me(!0), i = Kt.get(n, {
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
  const r = wn(e), o = me(null), a = me(null), i = me(!0), s = Kt.post(r, wn(t), {
    headers: n
  }).then((l) => (a.value = l.data, i.value = !1, { loading: i, backendError: o, responseData: a })).catch((l) => (o.value = l, i.value = !1, { loading: i, backendError: o, responseData: a }));
  return {
    loading: i,
    backendError: o,
    responseData: a,
    then: (l, m) => s.then(l, m)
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
}, Ni = {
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
function un(e, t) {
  const n = { key: e, fallback: t };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: n })), n.value;
}
function cn(e) {
  document.dispatchEvent(new CustomEvent("preferences:set", { detail: { patch: e } }));
}
const ji = 864e5;
function Zt() {
  return typeof window < "u" ? window.moment : void 0;
}
function St(e) {
  const t = Zt();
  if (!t) return null;
  const n = t(e);
  return typeof n.locale == "function" ? n.locale("en") : n;
}
function Gt(e) {
  return String(e).padStart(2, "0");
}
function gr(e) {
  const t = Zt();
  return t ? t(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${Gt(e.getMonth() + 1)}-${Gt(e.getDate())} 00:00:00`;
}
function vt(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t;
}
function it(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function pn(e) {
  return `${e.getFullYear()}-${Gt(e.getMonth() + 1)}-${Gt(e.getDate())}`;
}
const Mi = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function Bi(e, t, n) {
  const r = Mi[e] || { days: 1 }, o = new Date(t), a = o.getFullYear() + n * (r.years || 0), i = o.getMonth() + n * (r.months || 0), s = o.getDate() + n * (r.days || 0);
  if (o.setFullYear(a, i, s), e === "calendarmonth") {
    const l = new Date(a, i + 1, 1);
    if (l.getTime() <= o.getTime())
      return new Date(l - ji);
  }
  return o;
}
function qi(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = new Date(t, n, 1), o = 1 - r.getDay(), a = o > 0 ? 7 - o : -o, i = new Date(r);
  a > 0 && i.setDate(-a + 1);
  const s = new Date(i);
  return s.setDate(s.getDate() + 42), { start: i, end: s };
}
function Ui(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate(), o = e.getDay(), a = new Date(t, n, r - o), i = new Date(t, n, r - o + 7);
  return { start: a, end: i };
}
function Ii(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate();
  return { start: new Date(t, n, r), end: new Date(t, n, r + 1) };
}
function Hi(e, t) {
  return e === "calendarmonth" ? qi(t) : e === "calendarweek" ? Ui(t) : Ii(t);
}
function fn(e, t) {
  const n = new Array(t), r = new Date(e);
  r.setHours(12);
  let o = 0;
  for (; o < t; )
    n[o++] = new Date(r), r.setDate(r.getDate() + 1);
  return n;
}
function zi(e) {
  const t = new Date(e.getFullYear(), 0, 1).getDay(), n = new Date(e.getFullYear(), 0, (t <= 4 ? 5 : 12) - t), o = new Date(e.getFullYear(), e.getMonth(), e.getDate() + (4 - e.getDay())) - n;
  return 1 + Math.round(o / 6048e5);
}
function Wi(e) {
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, o = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), a = new Date(o, r, 1), i = St(a);
  return i ? i.format("MMMM YYYY") : a.toDateString();
}
function Vi(e) {
  const t = new Date(e), n = new Date(t.getFullYear(), 0, 1), r = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (4 - t.getDay()));
  return 1 + Math.round((r - n) / 6048e5);
}
function Gi(e) {
  const t = St(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${Vi(e.start)}`;
}
function Yi(e) {
  const t = St(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function Qi(e, t) {
  return e === "calendarmonth" ? Wi(t) : e === "calendarweek" ? Gi(t) : Yi(t);
}
function Ji(e) {
  const t = St(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function Xi(e) {
  const t = St(e);
  return t ? t.format("D") : String(e.getDate());
}
function Ki(e) {
  const t = St(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function Jr(e) {
  if (!e) return "";
  const t = Zt();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function Zi(e) {
  if (!e) return "";
  const t = Zt();
  if (!t) return new Date(e).toLocaleString();
  const n = t(e);
  return n.year() > 1971 ? n.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function _n(e, t = 6) {
  if (e == null || e === "") return "";
  const n = typeof window < "u" ? window.grid : void 0;
  if (n && typeof n.formatNumber == "function") return n.formatNumber(e, t);
  const r = Number(e);
  return Number.isNaN(r) ? String(e) : String(r);
}
function es(e) {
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
      return ["rgba(0,128,0,0.5)", -n + " " + qt("days early")];
    if (n === 0)
      return ["rgba(0,128,0,0.5)", qt("on time")];
    if (n > 0)
      return t > 100 || t < 0 ? ["rgba(255,0,0,0.5)", n + " " + qt("days late")] : ["rgba(255," + Math.round(t / 100 * 255) + ",0,0.5)", n + " " + qt("days late")];
  }
  return [void 0, ""];
}
function qt(e) {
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
function ts(e, t) {
  const n = gt(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? it(r, t) : it(r, t.date);
}
function ns(e, t) {
  let n = Yt(e);
  if (!n) return !1;
  n = new Date(n);
  const r = gt(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? it(n, t) : it(n, t.date);
}
function rs(e, t, n, r = null) {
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
      const l = r && r.start ? new Date(r.start) : null, m = a ? new Date(a) : l ? new Date(l) : null;
      if (!m) return !1;
      const f = l && m < l ? new Date(l) : m, x = i ? new Date(i) : new Date(m);
      let E = x;
      x > m && (E = new Date(x.getTime() - 1));
      const R = vt(f), A = vt(E), b = vt(new Date(o));
      return b.getTime() >= R.getTime() && b.getTime() <= A.getTime();
    }
    default:
      return !0;
  }
}
function os(e, t) {
  const n = gt(e) ? new Date(gt(e)) : null, r = Yt(e) ? new Date(Yt(e)) : null, o = t.start, a = t.end;
  return !((r || n) <= o || (n || r) >= a);
}
function as(e, t) {
  const n = gt(e), r = gt(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const is = ["value"], ss = ["value"], ls = ["value"], ds = ["value"], us = { key: 1 }, Xe = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = me(void 0), r = _e(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__" + t.field) ? "operationplan__" + t.field : t.field
    ), o = _e(() => !!t.opplan.selected), a = _e(
      () => !!(t.opplan.__dirty && t.opplan.__dirty[r.value])
    ), i = _e(() => t.opplan[r.value]), s = _e(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && o.value)), l = _e(() => t.kind === "quantity" ? _n(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? Zi(i.value) : Jr(i.value));
    function m(E) {
      return String(E).padStart(2, "0");
    }
    function f(E) {
      if (!E) return "";
      const R = new Date(E);
      if (Number.isNaN(R.getTime())) return "";
      const A = `${R.getFullYear()}-${m(R.getMonth() + 1)}-${m(R.getDate())}`;
      return t.kind === "date" ? A : `${A}T${m(R.getHours())}:${m(R.getMinutes())}`;
    }
    function x(E) {
      t.changeCard(t.opplan, r.value, n.value, E);
    }
    return (E, R) => s.value ? (v(), _("p", {
      key: 0,
      class: Fe({ dirty: a.value })
    }, [
      e.editable && o.value ? (v(), _(Ce, { key: 0 }, [
        e.kind === "quantity" ? (v(), _("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: R[0] || (R[0] = (A) => n.value = i.value),
          onChange: R[1] || (R[1] = (A) => x(A.target.value))
        }, null, 40, is)) : e.kind === "date" ? (v(), _("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: f(i.value),
          onFocus: R[2] || (R[2] = (A) => n.value = i.value),
          onChange: R[3] || (R[3] = (A) => x(A.target.value))
        }, null, 40, ss)) : e.kind === "datetime" ? (v(), _("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: f(i.value),
          onFocus: R[4] || (R[4] = (A) => n.value = i.value),
          onChange: R[5] || (R[5] = (A) => x(A.target.value))
        }, null, 40, ls)) : (v(), _("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: R[6] || (R[6] = (A) => n.value = i.value),
          onChange: R[7] || (R[7] = (A) => x(A.target.value))
        }, null, 40, ds))
      ], 64)) : (v(), _("span", us, H(l.value), 1))
    ], 2)) : te("", !0);
  }
}, cs = ["data-reference", "draggable"], ps = { key: 0 }, fs = {
  key: 0,
  class: "badge bg-danger float-end"
}, ms = {
  key: 1,
  class: "fa fa-step-backward"
}, hs = ["title"], gs = {
  key: 2,
  class: "fa fa-step-forward"
}, ws = {
  key: 4,
  class: "btn-group",
  role: "group"
}, ys = ["title", "onClick"], bs = ["title", "onClick"], vs = ["href"], ks = { key: 0 }, xs = ["href"], _s = ["href"], Ss = { key: 1 }, Es = {
  key: 0,
  class: "badge bg-danger float-end"
}, Os = {
  key: 1,
  class: "fa fa-step-backward"
}, Ds = ["title"], Rs = {
  key: 2,
  class: "fa fa-step-forward"
}, Cs = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Ts = ["title", "onClick"], Ps = ["title", "onClick"], As = ["href"], $s = { key: 0 }, Ls = ["href"], Fs = ["href"], Ns = { key: 2 }, js = {
  key: 0,
  class: "badge bg-danger float-end"
}, Ms = {
  key: 1,
  class: "fa fa-step-backward"
}, Bs = ["title"], qs = {
  key: 2,
  class: "fa fa-step-forward"
}, Us = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Is = ["title", "onClick"], Hs = ["title", "onClick"], zs = { key: 0 }, Ws = ["href"], Vs = { key: 1 }, Gs = ["href"], Ys = { key: 2 }, Qs = {
  key: 3,
  "data-no-drag": ""
}, Js = ["title"], Xs = ["href"], Ks = { key: 0 }, Zs = {
  key: 4,
  "data-no-drag": ""
}, el = ["title"], tl = { key: 0 }, nl = ["href"], rl = { key: 1 }, ol = ["href"], mn = {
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
    const t = e, n = ["proposed", "approved", "confirmed", "completed", "closed"], r = _e(() => t.opplan.type || t.opplan.operationplan__type), o = _e(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__status")
    ), a = _e(() => t.editable && !!t.opplan.selected);
    function i(A) {
      return K(A);
    }
    function s(A, b) {
      return ts(A, b);
    }
    function l(A, b) {
      return ns(A, b);
    }
    function m(A) {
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
    const f = _e(() => m(t.opplan.status || t.opplan.operationplan__status));
    function x(A) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(A) : encodeURIComponent(A ?? "");
    }
    function E(A, b) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${A}/${x(b)}/`;
    }
    function R(A, b, B) {
      t.changeCard(t.opplan, A, b, B);
    }
    return (A, b) => (v(), _("div", {
      class: Fe(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: ut({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (v(), _("div", ps, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), _("span", fs, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), _("i", ms)) : te("", !0),
          b[11] || (b[11] = ae("  ", -1)),
          d("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, hs),
          b[12] || (b[12] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[13] || (b[13] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), _("i", gs)) : te("", !0),
          b[14] || (b[14] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), _("i", {
            key: 3,
            class: Fe(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), _("span", ws, [
            (v(), _(Ce, null, ze(n, (B) => (v(), _(Ce, { key: B }, [
              o.value ? (v(), _("button", {
                key: 1,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(B),
                onClick: Ae((k) => R("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(m(B))
                }, null, 2)
              ], 10, bs)) : (v(), _("button", {
                key: 0,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(B),
                onClick: Ae((k) => R("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(m(B))
                }, null, 2)
              ], 10, ys))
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
          ])], 8, vs)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), _("p", ks, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.location),
            onClick: b[1] || (b[1] = Ae(() => {
            }, ["stop"]))
          }, [...b[16] || (b[16] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, xs)
        ]),
        d("p", null, [
          ae(H(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          d("a", {
            href: E("supplier", e.opplan.supplier),
            onClick: b[2] || (b[2] = Ae(() => {
            }, ["stop"]))
          }, [...b[17] || (b[17] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, _s)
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
      ])) : r.value === "DO" ? (v(), _("div", Ss, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), _("span", Es, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), _("i", Os)) : te("", !0),
          b[18] || (b[18] = ae("  ", -1)),
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, Ds),
          b[19] || (b[19] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[20] || (b[20] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), _("i", Rs)) : te("", !0),
          b[21] || (b[21] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), _("i", {
            key: 3,
            class: Fe(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), _("span", Cs, [
            (v(), _(Ce, null, ze(n, (B) => (v(), _(Ce, { key: B }, [
              o.value ? (v(), _("button", {
                key: 1,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                title: i(B),
                onClick: Ae((k) => R("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(m(B))
                }, null, 2)
              ], 10, Ps)) : (v(), _("button", {
                key: 0,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                title: i(B),
                onClick: Ae((k) => R("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(m(B))
                }, null, 2)
              ], 10, Ts))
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
          ])], 8, As)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), _("p", $s, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: b[4] || (b[4] = Ae(() => {
            }, ["stop"]))
          }, [...b[23] || (b[23] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ls)
        ]),
        d("p", null, [
          ae(H(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location),
            onClick: b[5] || (b[5] = Ae(() => {
            }, ["stop"]))
          }, [...b[24] || (b[24] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Fs)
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
      ])) : r.value === "MO" || r.value === "WO" ? (v(), _("div", Ns, [
        d("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (v(), _("span", js, H(i("unsaved")), 1)) : te("", !0),
          s(e.opplan, e.dt) ? (v(), _("i", Ms)) : te("", !0),
          b[25] || (b[25] = ae("  ", -1)),
          d("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Bs),
          b[26] || (b[26] = ae("  ", -1)),
          d("strong", null, H(e.opplan.operationplan__reference || e.opplan.reference), 1),
          b[27] || (b[27] = ae("  ", -1)),
          l(e.opplan, e.dt) ? (v(), _("i", qs)) : te("", !0),
          b[28] || (b[28] = ae("  ", -1)),
          a.value ? te("", !0) : (v(), _("i", {
            key: 3,
            class: Fe(f.value),
            "aria-hidden": "true"
          }, null, 2)),
          a.value ? (v(), _("span", Us, [
            (v(), _(Ce, null, ze(n, (B) => (v(), _(Ce, { key: B }, [
              o.value ? (v(), _("button", {
                key: 1,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === B }]),
                title: i(B),
                onClick: Ae((k) => R("operationplan__status", e.opplan.operationplan__status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(m(B))
                }, null, 2)
              ], 10, Hs)) : (v(), _("button", {
                key: 0,
                type: "button",
                class: Fe(["btn btn-sm btn-primary", { active: e.opplan.status === B }]),
                title: i(B),
                onClick: Ae((k) => R("status", e.opplan.status, B), ["stop"])
              }, [
                d("i", {
                  class: Fe(m(B))
                }, null, 2)
              ], 10, Is))
            ], 64))), 64))
          ])) : te("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (v(), _("p", zs, [
          ae(H(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: b[6] || (b[6] = Ae(() => {
            }, ["stop"]))
          }, [...b[29] || (b[29] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ws)
        ])) : te("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), _("p", Vs, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          d("a", {
            href: E("operation", e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation),
            onClick: b[7] || (b[7] = Ae(() => {
            }, ["stop"]))
          }, [...b[30] || (b[30] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Gs)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (v(), _("p", Ys, H(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : te("", !0),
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
      ])) : r.value === "STCK" ? (v(), _("div", Qs, [
        d("p", null, [
          d("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, Js),
          b[32] || (b[32] = ae("  ", -1)),
          d("strong", null, H(e.opplan.item__name) + " @ " + H(e.opplan.location), 1),
          b[33] || (b[33] = ae("  ", -1)),
          d("a", {
            href: E("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: b[8] || (b[8] = Ae(() => {
            }, ["stop"]))
          }, [...b[31] || (b[31] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Xs)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), _("p", Ks, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, H(C(_n)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (v(), _("div", Zs, [
        d("p", null, [
          d("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, el),
          b[34] || (b[34] = ae("  ", -1)),
          d("strong", null, H(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (v(), _("p", tl, [
          ae(H(e.opplan.item) + "  ", 1),
          d("a", {
            href: E("item", e.opplan.item__name),
            onClick: b[9] || (b[9] = Ae(() => {
            }, ["stop"]))
          }, [...b[35] || (b[35] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, nl)
        ])) : te("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (v(), _("p", rl, H(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : te("", !0),
        d("p", null, [
          ae(H(e.opplan.location) + "  ", 1),
          d("a", {
            href: E("location", e.opplan.location),
            onClick: b[10] || (b[10] = Ae(() => {
            }, ["stop"]))
          }, [...b[36] || (b[36] = [
            d("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ol)
        ]),
        d("p", null, H(C(Jr)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        d("p", null, H(C(_n)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : te("", !0)
    ], 14, cs));
  }
}, al = {
  key: 0,
  class: "text-center mt-3"
}, il = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, sl = { key: 2 }, ll = { class: "row calendar-navbar" }, dl = { class: "col-auto me-auto ver-align-middle" }, ul = { key: 0 }, cl = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, pl = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, fl = ["onClick"], ml = { class: "col-1 hor-align-right ver-align-middle" }, hl = { class: "calendar-header col-2" }, gl = { class: "badge bg-primary" }, wl = {
  key: 0,
  style: { "font-size": "65%" }
}, yl = { class: "col-1 alignleft ver-align-middle" }, bl = { class: "col-auto ms-auto ver-align-middle" }, vl = { class: "dropdown" }, kl = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, xl = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, _l = { key: 0 }, Sl = { class: "table table-bordered table-fixed monthview-datetable" }, El = {
  class: "calendar-week-column text-center",
  title: "week number"
}, Ol = { class: "table table-bordered table-fixed monthview-datetable" }, Dl = ["data-row"], Rl = ["rowspan"], Cl = { class: "calendar-week-column text-center" }, Tl = ["data-date", "onDrop"], Pl = ["onClick", "onDragstart"], Al = { key: 1 }, $l = { class: "table table-bordered table-fixed weekview-header" }, Ll = { class: "table table-bordered table-fixed" }, Fl = ["data-row"], Nl = { key: 0 }, jl = ["data-date", "onDrop"], Ml = ["onClick", "onDragstart"], Bl = { key: 2 }, ql = { class: "table table-bordered table-fixed" }, Ul = ["data-row"], Il = { key: 0 }, Hl = ["data-date"], zl = ["onClick"], Wl = {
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
    const t = e, n = _e(() => "calendar" + t.calendarMode), r = me(!0), o = me(null), a = me([]), i = me(0), s = me(null), l = me(se()), m = me(!0), f = me({}), x = _e(() => Object.keys(f.value).length > 0), E = typeof window < "u" && window.preferences || {}, R = me(E.grouping ?? un("grouping", null) ?? null), A = me(E.groupingdir || un("groupingdir", "asc") || "asc"), b = me(
      E.calendarmode || un("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), B = _e(() => ({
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
    const $ = me(k()), q = _e(() => Hi(n.value, $.value)), W = _e(() => Qi(n.value, q.value)), ie = _e(() => q.value.start), ce = _e(() => fn(q.value.start, 7).map((S) => Ji(S))), oe = _e(
      () => fn(q.value.start, 7).map((S) => ({ date: S, key: pn(S), label: Ki(S) }))
    ), Q = _e(() => {
      const S = fn(q.value.start, 42), h = q.value.start, N = h.getDate(), u = (h.getMonth() + (N !== 1 ? 1 : 0)) % 12, T = S.map((M) => ({
        date: M,
        key: pn(M),
        label: Xi(M),
        secondary: M.getMonth() !== u
      })), y = [];
      for (let M = 0; M < 6; M++) {
        const V = T.slice(M * 7, M * 7 + 7);
        y.push({ days: V, week: zi(V[3].date) });
      }
      return y;
    }), X = _e(() => a.value.filter((S) => os(S, q.value))), J = _e(() => {
      if (!R.value) return ["dummy"];
      const S = [];
      for (const h of X.value) {
        const N = h[R.value];
        N !== void 0 && !S.includes(N) && S.push(N);
      }
      return A.value === "desc" ? S.sort().reverse() : S.sort();
    });
    function pe(S, h) {
      return S instanceof Date ? X.value.filter(
        (N) => (!R.value || (N[R.value] || "") === (h || "")) && rs(N, S, b.value, q.value)
      ).sort(as) : [];
    }
    function se() {
      try {
        const S = document.createElement("div");
        S.style.visibility = "hidden", S.style.width = "100px", S.style.msOverflowStyle = "scrollbar", document.body.appendChild(S);
        const h = S.offsetWidth;
        S.style.overflow = "scroll";
        const N = document.createElement("div");
        N.style.width = "100%", S.appendChild(N);
        const u = N.offsetWidth;
        return S.parentNode.removeChild(S), h - u;
      } catch {
        return 0;
      }
    }
    function re(S) {
      if (t.height)
        return Math.max(150, t.height - S);
      const h = typeof window < "u" && window.preferences || {}, N = typeof window < "u" ? window.jQuery : void 0;
      if (h.details && h.details !== "bottom" && N) {
        const u = N("#content-main");
        return Math.max(150, N(window).height() - u.offset().top - S - 40);
      } else if (h && h.height)
        return h.height - S;
      return 220 - S;
    }
    function j() {
      const S = t.store && t.store.base || "/spa", h = t.store && t.store.prefix || "";
      return t.reportPath === S || t.reportPath.startsWith(S + "/") ? h + t.reportPath.slice(S.length) : h + t.reportPath;
    }
    function D(S) {
      const h = { ...S };
      return h.type = h.operationplan__type || h.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(h, "enddate") && (h.enddate = new Date(h.enddate)), Object.prototype.hasOwnProperty.call(h, "operationplan__enddate") && (h.operationplan__enddate = new Date(h.operationplan__enddate), h.enddate = h.operationplan__enddate), Object.prototype.hasOwnProperty.call(h, "startdate") && (h.startdate = new Date(h.startdate)), Object.prototype.hasOwnProperty.call(h, "operationplan__startdate") && (h.operationplan__startdate = new Date(h.operationplan__startdate), h.startdate = h.operationplan__startdate), Object.prototype.hasOwnProperty.call(h, "quantity") && (h.quantity = parseFloat(h.quantity)), Object.prototype.hasOwnProperty.call(h, "operationplan__quantity") && (h.operationplan__quantity = parseFloat(h.operationplan__quantity)), Object.prototype.hasOwnProperty.call(h, "quantity_completed") && (h.quantity_completed = parseFloat(h.quantity_completed)), Object.prototype.hasOwnProperty.call(h, "operationplan__quantity_completed") && (h.operationplan__quantity_completed = parseFloat(h.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(h, "operationplan__status") && (h.status = h.operationplan__status), Object.prototype.hasOwnProperty.call(h, "operationplan__origin") && (h.origin = h.operationplan__origin), [h.color, h.inventory_status] = es(h), h.id === void 0 && h.operationplan__reference !== void 0 && (h.id = h.operationplan__reference), h.reference === void 0 && h.operationplan__reference !== void 0 && (h.reference = h.operationplan__reference), h;
    }
    async function z() {
      r.value = !0, o.value = null;
      try {
        const S = t.search || "", h = new URLSearchParams(S.startsWith("?") ? S.slice(1) : S);
        h.set("format", "calendar"), h.set("calendarstart", gr(q.value.start)), h.set("calendarend", gr(q.value.end));
        const N = typeof window < "u" && window.preferences || {};
        if (!h.has("sidx") && N.sidx && h.set("sidx", N.sidx), !h.has("sord") && N.sord && h.set("sord", N.sord), !h.has("filters")) {
          const F = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          F && h.set("filters", typeof F == "string" ? F : JSON.stringify(F));
        }
        const u = `${j()}?${h.toString()}`.replace(/^\//, ""), T = await Ni.getCalendarData(u), y = T && T.responseData ? T.responseData : T, M = y && y.value !== void 0 ? y.value : y, V = M && M.rows || [];
        i.value = M && M.records || V.length, a.value = V.map(D).filter((F) => F.reference || F.id), s.value && !a.value.some((F) => F === s.value) && (s.value = null);
      } catch (S) {
        o.value = S;
      } finally {
        r.value = !1;
      }
    }
    function be(S) {
      $.value = Bi(n.value, $.value, S), z();
    }
    function de(S) {
      R.value = S, cn({ grouping: S }), z();
    }
    function De(S) {
      A.value = S, cn({ groupingdir: S });
    }
    function ue(S) {
      b.value = S, cn({ calendarmode: S });
    }
    function he() {
      if (typeof document > "u") return;
      const S = document.getElementById("save"), h = document.getElementById("undo");
      S && (S.classList.remove("btn-primary", "btn-danger"), S.classList.add("btn-danger"), S.disabled = !1), h && (h.classList.remove("btn-primary", "btn-danger"), h.classList.add("btn-danger"), h.disabled = !1);
    }
    function ne(S, h, N, u) {
      Object.prototype.hasOwnProperty.call(S, h + "Original") || (S[h + "Original"] = N), S.dirty = !0, S.__dirty || (S.__dirty = {}), S.__dirty[h] = !0, u !== void 0 && (S[h] = u);
      const T = S.id || S.reference;
      vo(T, h, u, {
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
      const h = S.reference || S.id, N = typeof document < "u" ? document.getElementById("app") : null;
      N && N.dispatchEvent(
        new CustomEvent("singleSelect", {
          detail: {
            execute: "displayInfo",
            reference: h,
            selectedRows: [h],
            selectedReferences: [h],
            status: !0
          }
        })
      );
      for (const u of ["delete_selected", "copy_selected", "edit_selected"]) {
        const T = document.getElementById(u);
        T && (T.disabled = !1);
      }
    }
    function Te(S, h, N) {
      if (!t.editable || t.calendarMode === "day") {
        S.preventDefault();
        return;
      }
      S.dataTransfer.effectAllowed = "move", S.dataTransfer.setData("dragstart", N), S.dataTransfer.setData("dragreference", String(h.id || h.reference));
      const u = S.target && S.target.closest ? S.target.closest("[data-row]") : null;
      S.dataTransfer.setData("dragrow", u ? u.getAttribute("data-row") : ""), S.stopPropagation();
    }
    function $e(S, h) {
      if (!t.editable || t.calendarMode === "day") return;
      const N = new Date(S.dataTransfer.getData("dragstart")), u = new Date(h), T = S.dataTransfer.getData("dragreference"), y = S.dataTransfer.getData("dragrow"), M = S.target && S.target.closest ? S.target.closest("[data-row]") : null;
      let V = M ? M.getAttribute("data-row") : y;
      if (R.value === "resource" && y === V && N.getTime() === u.getTime()) {
        S.preventDefault();
        return;
      } else if (R.value !== "resource" && N.getTime() === u.getTime()) {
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
    function Me(S, h) {
      const N = S.startdate || S.operationplan__startdate;
      if (!N) return !1;
      const u = new Date(N);
      return u.getFullYear() === h.getFullYear() && u.getMonth() === h.getMonth() && u.getDate() === h.getDate();
    }
    function Z(S, h) {
      let N = S.enddate || S.operationplan__enddate;
      if (!N) return !1;
      N = new Date(N);
      const u = S.startdate || S.operationplan__startdate;
      return u && N > new Date(u) && (N = new Date(N - 1)), N.getFullYear() === h.getFullYear() && N.getMonth() === h.getMonth() && N.getDate() === h.getDate();
    }
    function Ee() {
      z();
    }
    return yn(
      () => t.calendarMode,
      () => {
        $.value = k(), z();
      }
    ), yn(
      () => t.search,
      () => z()
    ), Sn(() => {
      f.value = typeof window < "u" && window.groupingcfg || {}, l.value = se(), window.addEventListener("spa-board-reload", Ee), z();
    }), En(() => {
      window.removeEventListener("spa-board-reload", Ee);
    }), (S, h) => (v(), _("div", null, [
      r.value ? (v(), _("div", al, [...h[13] || (h[13] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : o.value ? (v(), _("div", il, [
        ae(H(C(K)("Failed to load calendar data.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Ae(z, ["prevent"])
        }, H(C(K)("Retry")), 1)
      ])) : (v(), _("div", sl, [
        d("div", ll, [
          d("div", dl, [
            x.value ? (v(), _("span", ul, [
              d("button", cl, [
                ae(H(R.value ? C(K)("Group by") + " " + f.value[R.value] : C(K)("No grouping")) + "  ", 1),
                h[14] || (h[14] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", pl, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: h[0] || (h[0] = (N) => de(null))
                  }, H(C(K)("No grouping")), 1)
                ]),
                (v(!0), _(Ce, null, ze(f.value, (N, u) => (v(), _("li", { key: u }, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: (T) => de(u)
                  }, H(C(K)("Group by")) + " " + H(N), 9, fl)
                ]))), 128))
              ])
            ])) : te("", !0)
          ]),
          d("div", ml, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: h[1] || (h[1] = (N) => be(-1))
            }, [...h[15] || (h[15] = [
              d("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          d("div", hl, [
            ae(H(W.value) + " ", 1),
            d("span", gl, [
              ae(H(i.value) + " ", 1),
              i.value > a.value.length ? (v(), _("span", wl, H(a.value.length) + " " + H(C(K)("shown")), 1)) : te("", !0)
            ])
          ]),
          d("div", yl, [
            d("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: h[2] || (h[2] = (N) => be(1))
            }, [...h[16] || (h[16] = [
              d("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          d("div", bl, [
            d("div", vl, [
              d("button", kl, [
                ae(H(B.value[b.value]) + "  ", 1),
                h[17] || (h[17] = d("i", { class: "caret" }, null, -1))
              ]),
              d("ul", xl, [
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: h[3] || (h[3] = (N) => ue("start"))
                  }, H(B.value.start), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: h[4] || (h[4] = (N) => ue("end"))
                  }, H(B.value.end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: h[5] || (h[5] = (N) => ue("start_end"))
                  }, H(B.value.start_end), 1)
                ]),
                d("li", null, [
                  d("a", {
                    class: "dropdown-item",
                    onClick: h[6] || (h[6] = (N) => ue("duration"))
                  }, H(B.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (v(), _("div", _l, [
          d("div", null, [
            d("table", Sl, [
              d("thead", null, [
                d("tr", null, [
                  R.value && A.value !== "desc" ? (v(), _("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: h[7] || (h[7] = (N) => De("desc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    h[18] || (h[18] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : te("", !0),
                  R.value && A.value === "desc" ? (v(), _("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: h[8] || (h[8] = (N) => De("asc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    h[19] || (h[19] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : te("", !0),
                  Pe(d("th", El, "#", 512), [
                    [zn, m.value]
                  ]),
                  (v(!0), _(Ce, null, ze(ce.value, (N, u) => (v(), _("th", {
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
            d("table", Ol, [
              (v(!0), _(Ce, null, ze(J.value, (N) => (v(), _("tbody", { key: N }, [
                (v(!0), _(Ce, null, ze(Q.value, (u, T) => (v(), _("tr", {
                  key: T,
                  "data-row": N
                }, [
                  R.value && T === 0 ? (v(), _("td", {
                    key: 0,
                    rowspan: Q.value.length
                  }, H(N), 9, Rl)) : te("", !0),
                  Pe(d("td", Cl, [
                    d("small", null, H(u.week), 1)
                  ], 512), [
                    [zn, m.value]
                  ]),
                  (v(!0), _(Ce, null, ze(u.days, (y) => (v(), _("td", {
                    key: y.key,
                    class: Fe(["text-center datecell", { "calendar-outside": y.secondary }]),
                    "data-date": y.key,
                    onDragover: h[9] || (h[9] = Ae(() => {
                    }, ["prevent"])),
                    onDrop: (M) => $e(M, y.key)
                  }, [
                    d("div", null, [
                      d("p", null, [
                        d("strong", null, H(y.label), 1)
                      ]),
                      (v(!0), _(Ce, null, ze(pe(y.date, N), (M) => (v(), _("div", {
                        key: M.id || M.reference,
                        class: "card-month",
                        onClick: (V) => ge(M),
                        onDragstart: (V) => Te(V, M, y.key)
                      }, [
                        He(mn, {
                          opplan: M,
                          mode: n.value,
                          calendarmode: b.value,
                          editable: e.editable,
                          dt: y,
                          "change-card": ne
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, Pl))), 128))
                    ])
                  ], 42, Tl))), 128))
                ], 8, Dl))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (v(), _("div", Al, [
          d("div", null, [
            d("table", $l, [
              d("thead", null, [
                d("tr", null, [
                  R.value && A.value !== "desc" ? (v(), _("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: h[10] || (h[10] = (N) => De("desc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    h[20] || (h[20] = d("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : te("", !0),
                  R.value && A.value === "desc" ? (v(), _("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: h[11] || (h[11] = (N) => De("asc"))
                  }, [
                    ae(H(f.value[R.value]) + " ", 1),
                    h[21] || (h[21] = d("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : te("", !0),
                  (v(!0), _(Ce, null, ze(oe.value, (N) => (v(), _("th", {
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
            d("table", Ll, [
              d("tbody", null, [
                (v(!0), _(Ce, null, ze(J.value, (N) => (v(), _("tr", {
                  key: N,
                  "data-row": N
                }, [
                  R.value ? (v(), _("td", Nl, H(N), 1)) : te("", !0),
                  (v(!0), _(Ce, null, ze(oe.value, (u) => (v(), _("td", {
                    key: u.key,
                    class: "datecell",
                    "data-date": u.key,
                    onDragover: h[12] || (h[12] = Ae(() => {
                    }, ["prevent"])),
                    onDrop: (T) => $e(T, u.key)
                  }, [
                    (v(!0), _(Ce, null, ze(pe(u.date, N), (T) => (v(), _("div", {
                      key: T.id || T.reference,
                      class: "card-month",
                      onClick: (y) => ge(T),
                      onDragstart: (y) => Te(y, T, u.key)
                    }, [
                      He(mn, {
                        opplan: T,
                        mode: n.value,
                        calendarmode: b.value,
                        editable: e.editable,
                        dt: u,
                        "change-card": ne
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, Ml))), 128))
                  ], 40, jl))), 128))
                ], 8, Fl))), 128))
              ])
            ])
          ], 4)
        ])) : (v(), _("div", Bl, [
          d("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: ut({ height: re(25) + "px" })
          }, [
            d("table", ql, [
              d("tbody", null, [
                (v(!0), _(Ce, null, ze(J.value, (N) => (v(), _("tr", {
                  key: N,
                  "data-row": N
                }, [
                  R.value ? (v(), _("td", Il, H(N), 1)) : te("", !0),
                  d("td", {
                    class: "datecell",
                    "data-date": C(pn)(ie.value)
                  }, [
                    d("div", null, [
                      (v(!0), _(Ce, null, ze(pe(ie.value, N), (u) => (v(), _("div", {
                        key: u.id || u.reference,
                        class: "card-month",
                        onClick: (T) => ge(u)
                      }, [
                        He(mn, {
                          opplan: u,
                          mode: n.value,
                          calendarmode: b.value,
                          editable: e.editable,
                          dt: { date: ie.value },
                          "change-card": ne
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, zl))), 128))
                    ])
                  ], 8, Hl)
                ], 8, Ul))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, Vl = {
  key: 0,
  id: "filterform"
}, Gl = { class: "input-group d-inline-flex w-auto" }, Yl = ["placeholder"], Ql = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Jl = { class: "row" }, Xl = {
  id: "save_undo",
  class: "col-auto"
}, Kl = { class: "d-inline-block" }, Zl = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, ed = { class: "d-inline-block" }, td = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, nd = ["value"], rd = ["name"], od = { class: "dropdown d-inline" }, ad = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, id = {
  class: "dropdown-menu",
  id: "actionsul"
}, sd = ["name"], ld = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, dd = {
  class: "btn-group me-1",
  role: "group"
}, ud = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, cd = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, pd = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, fd = { class: "dropdown-menu" }, md = {
  class: "dropdown-item",
  id: "calendarmonth"
}, hd = { href: "#" }, gd = {
  class: "dropdown-item",
  id: "calendarweek"
}, wd = { href: "#" }, yd = {
  class: "dropdown-item",
  id: "calendarday"
}, bd = { href: "#" }, vd = { class: "d-inline-block" }, kd = { class: "d-inline-block" }, xd = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, _d = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, Sd = { class: "row text-center" }, Ed = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, Od = { style: { "min-height": "120px" } }, Dd = {
  key: 0,
  class: "text-center py-4"
}, Rd = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, Cd = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = uo(), r = wr(), o = me(0), a = _e(() => t.meta.report || {}), i = _e(() => t.meta.permissions || {}), s = _e(() => t.meta.actions || []), l = _e(() => !!(a.value.editable && i.value.haschangeperm)), m = _e(() => n.path), f = Eo({
      meta: t.meta,
      origin: { path: t.origin, prefix: "", search: t.search },
      store: r,
      t: K
    }), x = f.contentHeight, E = f.mode, R = f.widgetStatus, A = _e(() => String(E.value).startsWith("calendar")), b = _e(() => E.value === "calendarweek" ? "week" : E.value === "calendarday" ? "day" : "month");
    yn(
      () => Object.keys(kt.dirty).length,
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
    function $(re) {
      window.grid.keyDownSearch(re);
    }
    function q() {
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
      const re = t.meta.model, j = re ? `${r.prefix}/data/${re.app_label}/${re.model_name}/` : "", D = document.getElementById("app");
      D ? D.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: j } })) : window.grid.showDelete(j);
    }
    return Sn(async () => {
      await ao(), await f.init(), window.addEventListener("spa-board-reload", B);
    }), En(() => {
      window.removeEventListener("spa-board-reload", B), f.destroy();
    }), (re, j) => {
      const D = io("tooltip");
      return v(), _("div", null, [
        He(C(po), { meta: e.meta }, {
          filter: On(() => [
            j[3] || (j[3] = ae(" ", -1)),
            a.value.filterable ? (v(), _("span", Vl, [
              j[1] || (j[1] = d("span", { id: "curfilter" }, null, -1)),
              j[2] || (j[2] = ae("   ", -1)),
              d("div", Gl, [
                d("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: C(K)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: k,
                  onKeydown: $
                }, null, 40, Yl),
                Pe((v(), _("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: q
                }, [...j[0] || (j[0] = [
                  d("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [D, C(K)("Filter editor")]
                ])
              ]),
              Pe((v(), _("div", Ql, [
                d("div", null, [
                  d("i", {
                    id: "resetfilter",
                    onClick: W,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [D, C(xe)(C(K)("clear filters"))]
              ])
            ])) : te("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        d("div", Jl, [
          d("div", Xl, [
            !e.meta.is_popup && a.value.editable && i.value.haschangeperm ? (v(), _(Ce, { key: 0 }, [
              Pe((v(), _("span", Kl, [
                d("button", Zl, [
                  j[4] || (j[4] = d("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  ae(" " + H(C(xe)(C(K)("Save"))), 1)
                ])
              ])), [
                [D, C(xe)(C(K)("save changes"))]
              ]),
              Pe((v(), _("span", ed, [
                d("button", td, H(C(xe)(C(K)("Undo"))), 1)
              ])), [
                [D, C(xe)(C(K)("undo changes"))]
              ]),
              s.value.length ? (v(), _(Ce, { key: 0 }, [
                s.value.length === 1 ? (v(), _(Ce, { key: 0 }, [
                  d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: s.value[0].name
                  }, null, 8, nd),
                  d("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: s.value[0].name
                  }, H(C(xe)(s.value[0].label)), 9, rd)
                ], 64)) : (v(), _(Ce, { key: 1 }, [
                  j[5] || (j[5] = d("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  d("div", od, [
                    d("button", ad, [
                      d("span", null, H(C(xe)(C(K)("select action"))), 1)
                    ]),
                    d("ul", id, [
                      (v(!0), _(Ce, null, ze(s.value, (z) => (v(), _("li", {
                        key: z.name
                      }, [
                        d("a", {
                          class: "dropdown-item",
                          name: z.name
                        }, H(C(xe)(z.label)), 9, sd)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : te("", !0)
            ], 64)) : te("", !0)
          ]),
          d("div", ld, [
            d("div", dd, [
              Pe((v(), _("button", ud, [...j[6] || (j[6] = [
                d("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [D, C(xe)(C(K)("display table"))]
              ]),
              Pe((v(), _("button", cd, [...j[7] || (j[7] = [
                d("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [D, C(xe)(C(K)("display kanban cards"))]
              ]),
              Pe((v(), _("div", pd, [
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
                d("ul", fd, [
                  d("li", md, [
                    d("a", hd, H(C(xe)(C(K)("month"))), 1)
                  ]),
                  d("li", gd, [
                    d("a", wd, H(C(xe)(C(K)("week"))), 1)
                  ]),
                  d("li", yd, [
                    d("a", bd, H(C(xe)(C(K)("day"))), 1)
                  ])
                ])
              ])), [
                [D, C(xe)(C(K)("display calendar"))]
              ])
            ]),
            i.value.hasaddperm ? Pe((v(), _("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: J,
              "data-bs-placement": "top"
            }, [...j[9] || (j[9] = [
              d("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [D, C(K)("Create new object")]
            ]) : te("", !0),
            Pe((v(), _("span", vd, [
              i.value.hasaddperm && !e.meta.is_popup && a.value.canDuplicate ? (v(), _("button", {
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
              [D, C(xe)(C(K)("Copy selected objects"))]
            ]),
            Pe((v(), _("span", kd, [
              i.value.hasdeleteperm && !e.meta.is_popup ? (v(), _("button", {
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
              [D, C(xe)(C(K)("Delete selected objects"))]
            ]),
            a.value.hasTimeBuckets ? Pe((v(), _("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: ie,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...j[12] || (j[12] = [
              d("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [D, C(xe)(C(K)("set time horizon"))]
            ]) : te("", !0),
            Pe((v(), _("button", xd, [...j[13] || (j[13] = [
              d("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [D, C(xe)(C(K)("Zoom in"))]
            ]),
            Pe((v(), _("button", _d, [...j[14] || (j[14] = [
              d("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [D, C(xe)(C(K)("Zoom out"))]
            ]),
            i.value.hasaddperm ? Pe((v(), _("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: X
            }, [...j[15] || (j[15] = [
              d("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [D, C(xe)(C(K)("Import CSV or Excel file"))]
            ]) : te("", !0),
            Pe((v(), _("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: ce,
              "data-bs-placement": "top"
            }, [...j[16] || (j[16] = [
              d("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [D, C(xe)(C(K)("export as CSV or Excel file"))]
            ]),
            Pe((v(), _("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: oe,
              "data-bs-placement": "top"
            }, [...j[17] || (j[17] = [
              d("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [D, C(xe)(C(K)("customize"))]
            ])
          ])
        ]),
        d("div", null, [
          d("div", Sd, [
            d("div", Ed, [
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
                A.value ? (v(), rt(Wl, {
                  key: "cal-" + o.value,
                  height: C(x),
                  "report-path": m.value,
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
        d("div", Od, [
          C(R) === "loading" ? (v(), _("div", Dd, [...j[20] || (j[20] = [
            d("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : C(R) === "error" ? (v(), _("div", Rd, [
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
}, Td = {
  key: 0,
  class: "text-center mt-5"
}, Pd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ad = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Dn(["operationplan"]);
    return (l, m) => (v(), _("div", null, [
      C(n) ? (v(), _("div", Td, [...m[1] || (m[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), rt(C(Rn), { key: 1 })) : C(r) ? (v(), _("div", Pd, [
        ae(H(C(K)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = Ae((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(K)("Retry")), 1)
      ])) : C(t) ? (v(), rt(Cd, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s)
      }, null, 8, ["meta", "origin", "search"])) : te("", !0)
    ]));
  }
};
function $d({ t: e = (o) => o, onViewChange: t = null, d3: n = null, graph: r = null } = {}) {
  let o = [], a = /* @__PURE__ */ new Date(), i = /* @__PURE__ */ new Date(), s = /* @__PURE__ */ new Date(), l = /* @__PURE__ */ new Date(), m = 0, f = 0, x = null, E = null, R = null, A = null, b = null, B = null, k = null, $ = null, q = null;
  function W(D) {
    var be, de, De;
    const z = D === "focus" ? $ : q;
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
  const ie = () => W("context"), ce = () => W("focus"), oe = (D) => D ? D.clientWidth : 0, Q = (D) => D ? D.clientHeight : 0, X = (D) => {
    D && (D.innerHTML = "");
  };
  function J() {
    for (const D of o)
      D[0] = new Date(D[0]), D[1] = new Date(D[1]), x || (x = D[0]), E = D[1], D[3] < m && (m = D[3]), D[3] > f && (f = D[3]), D[5] < m && (m = D[5]), D[5] > f && (f = D[5]);
  }
  function pe() {
    t && t(s, l);
  }
  function se() {
    const D = n;
    if (!D || !D.scale || typeof D.scale.linear != "function") return;
    const z = ie(), be = oe(z), de = Q(z);
    X(z);
    const De = D.select(z).append("svg").attr("width", be).attr("height", de), ue = D.scale.linear().rangeRound([50, be]).domain([x, E]), he = D.scale.linear().rangeRound([0, de]).domain([f, m]), ne = [];
    let ge = null, Te = 0;
    for (const Z of o) {
      ge === null && (ne.push([ue(s), he(0)]), ge = he(Z[5]), ne.push([ue(s), ge]));
      const Ee = ue(Z[1]);
      ne.push([Ee, ge !== null ? ge : he(m)]), ge = he(Z[3]), ne.push([Ee, ge]), Te = Ee;
    }
    ne.push([Te, he(0)]), ne.push([ue(a), he(0)]);
    const $e = D.svg.line().x((Z) => Z[0]).y((Z) => Z[1]);
    De.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", $e(ne)), R = D.svg.brush().x(ue).extent([s, l]).on("brush", function() {
      if (R.empty())
        s = new Date(a.getTime()), l = new Date(i.getTime());
      else {
        const Z = R.extent();
        s = new Date(Z[0]), l = new Date(Z[1]);
      }
      pe(), re();
    });
    const Me = De.append("g").call(R);
    Me.selectAll(".extent").attr("x", ue(s)).attr("width", ue(l) - ue(s)).attr("y", de / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", de / 2), Me.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + de / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", de / 2);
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
    he = he || [], X(be);
    const ne = z.select(be).append("svg").attr("width", de).attr("height", De).append("g").attr("transform", "translate(50,10)");
    ne.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", de - 50).attr("height", De);
    const ge = z.scale.linear().rangeRound([0, de - 50]).domain([s, l]), Te = z.scale.linear().rangeRound([0, De - 30]).domain([f, m]), $e = [];
    let Me = null, Z = 0;
    for (const y of o) {
      const M = ge(y[1]);
      Me === null && ($e.push([ge(s), Te(0)]), Me = Te(y[5]), $e.push([ge(s), Me])), $e.push([M, Me !== null ? Me : Te(m)]), Me = Te(y[3]), $e.push([M, Me]), Z = M;
    }
    $e.push([Z, Te(0)]), $e.push([ge(s), Te(0)]);
    const Ee = z.svg.line().x((y) => y[0]).y((y) => y[1]);
    ne.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", Ee($e)), ne.selectAll("g").data(o).enter().append("rect").filter((y) => y[1] >= s && y[0] <= l).attr("x", (y) => ge(y[0])).attr("width", (y) => ge(y[1]) - ge(y[0])).attr("y", 0).attr("fill", "black").attr("height", De - 20).attr("opacity", (y) => he.includes("" + y[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(y) {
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
    const h = [], N = Math.max((l - s) / 10, 864e5);
    let u = new Date(s.getTime() + 864e5);
    for (; u < l; )
      u = new Date(u.getFullYear(), u.getMonth(), u.getDate()), h.push(u), u = new Date(u.getTime() + N);
    const T = z.svg.axis().scale(ge).orient("bottom").tickValues(h).tickFormat((y) => {
      const M = typeof window < "u" ? window.moment : null;
      return M ? M(new Date(y)).format(typeof window < "u" ? window.dateformat : void 0) : new Date(y).toLocaleDateString();
    });
    ne.append("g").attr("class", "x axis").attr("transform", "translate(0," + (De - 30) + ")").call(T), A = z.behavior.zoom().x(ge).on("zoom", function() {
      const y = B.getTime() - b.getTime(), M = y / z.event.scale - y, V = 0;
      s = new Date(b.getTime() - M / 2 + V), l = new Date(B.getTime() + M / 2 + V), s < a && (s = new Date(a.getTime())), l > i && (l = new Date(i.getTime())), R.extent([s, l]), pe(), se(), re();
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
    mount(D, z = null, be = null) {
      var De, ue;
      const de = be || z;
      if (D && (D.nodeType === 1 ? ($ = ((De = D.querySelector) == null ? void 0 : De.call(D, "[data-d3-focus],#focusgraph")) || D, q = ((ue = D.querySelector) == null ? void 0 : ue.call(D, "[data-d3-context],#contextgraph")) || D, $ === q && D.childElementCount > 1 && ($ = D.children[0], q = D.children[1] || D)) : typeof D == "object" && (D.focus && ($ = D.focus), D.context && (q = D.context), D.focusEl && ($ = D.focusEl), D.contextEl && (q = D.contextEl))), de && typeof de == "object" && (de.focus && ($ = de.focus), de.context && (q = de.context), de.events)) {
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
      o = D || [], a = z, i = be, s = new Date(a.getTime()), l = new Date((a.getTime() + i.getTime()) / 2), m = 0, f = 0, x = null, E = null, J(), j(), pe(), k = () => j();
      try {
        typeof window < "u" && window.jQuery ? window.jQuery(window).resize(k) : typeof window < "u" && window.addEventListener("resize", k);
      } catch {
      }
    },
    drawFocus: re,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(D) {
      o = D || [], m = 0, f = 0, x = null, E = null, J(), j();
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
        Mt(D || $), Mt(D || q), D || (Mt(typeof document < "u" ? document.getElementById("focusgraph") : null), Mt(typeof document < "u" ? document.getElementById("contextgraph") : null));
      } catch {
      }
      $ = null, q = null;
    }
  };
}
const Ld = { class: "row" }, Fd = { class: "row" }, Nd = { key: 0 }, jd = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, Md = { class: "col-auto d-flex align-items-center" }, Bd = { class: "d-inline-block me-3" }, qd = ["disabled"], Ud = { class: "d-inline-block me-2" }, Id = { class: "mt-1 help-block" }, Hd = { class: "d-inline-block me-2" }, zd = { class: "mt-1 help-block" }, Wd = { class: "d-inline-block me-2" }, Vd = { class: "mt-1 help-block" }, Gd = { class: "col-auto d-flex align-items-center" }, Yd = ["id", "onUpdate:modelValue"], Qd = { class: "mt-1 help-block" }, Jd = { class: "col-auto d-flex align-items-center" }, Xd = { class: "d-inline-block ms-2 me-2" }, Kd = { class: "mt-1 help-block" }, Zd = { class: "d-inline-block" }, eu = { class: "mt-1 help-block" }, tu = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = wr(), r = me(null), o = me(null), a = me(null), i = _e(() => !!(t.meta.permissions && t.meta.permissions.hasaddperm)), s = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], l = me(s.map(() => !0)), m = me(""), f = me(""), x = me(""), E = me("00:00:00"), R = me("23:59:59");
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
      m.value = b(Q), f.value = b(X);
    }
    function k() {
      return {
        events: (t.meta.extra || {}).events || [],
        horizonStart: A(t.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: A(t.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: $, mount: q } = fo({
      el: r,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: Q, graph: X }) => $d({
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
      q();
    }
    function ie() {
      var Q;
      (Q = $.value) == null || Q.drawFocus();
    }
    async function ce() {
      try {
        const Q = n.prefix || "", X = Q && t.origin.startsWith(Q) ? t.origin.slice(Q.length) : t.origin, J = await Wn(`${X}?format=events`, {}, n);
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
          startdate: m.value,
          enddate: f.value,
          value: x.value,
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
        await Wn(
          "/api/input/calendarbucket/",
          { method: "POST", body: JSON.stringify(X), headers: { "Content-Type": "application/json" } },
          n
        ), await ce();
      } catch (J) {
        console.error("Failed to add calendar bucket", J);
      }
    }
    return (Q, X) => (v(), rt(C(yr), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": ce,
      onGridReady: W,
      onRowSelected: ie
    }, {
      "before-table": On(() => [
        d("div", {
          ref_key: "chartHostEl",
          ref: r
        }, [
          d("div", Ld, [
            d("div", {
              ref_key: "focusGraphEl",
              ref: o,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          d("div", Fd, [
            d("div", {
              ref_key: "contextGraphEl",
              ref: a,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        i.value ? (v(), _("form", Nd, [
          d("div", jd, [
            d("div", Md, [
              d("div", Bd, [
                d("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !x.value,
                  onClick: oe
                }, H(C(xe)(C(K)("Add"))), 9, qd)
              ]),
              d("div", Ud, [
                Pe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": X[0] || (X[0] = (J) => m.value = J)
                }, null, 512), [
                  [Et, m.value]
                ]),
                d("div", Id, H(C(xe)(C(K)("start date"))), 1)
              ]),
              d("div", Hd, [
                Pe(d("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": X[1] || (X[1] = (J) => f.value = J)
                }, null, 512), [
                  [Et, f.value]
                ]),
                d("div", zd, H(C(xe)(C(K)("end date"))), 1)
              ]),
              d("div", Wd, [
                Pe(d("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": X[2] || (X[2] = (J) => x.value = J)
                }, null, 512), [
                  [Et, x.value]
                ]),
                d("div", Vd, H(C(xe)(C(K)("value"))), 1)
              ])
            ]),
            d("div", Gd, [
              (v(), _(Ce, null, ze(s, (J, pe) => d("div", {
                key: J,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Pe(d("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + J,
                  "onUpdate:modelValue": (se) => l.value[pe] = se
                }, null, 8, Yd), [
                  [lo, l.value[pe]]
                ]),
                d("div", Qd, " " + H(C(xe)(C(K)(J))) + " ", 1)
              ])), 64))
            ]),
            d("div", Jd, [
              d("div", Xd, [
                Pe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": X[3] || (X[3] = (J) => E.value = J)
                }, null, 512), [
                  [Et, E.value]
                ]),
                d("div", Kd, H(C(xe)(C(K)("start time"))), 1)
              ]),
              d("div", Zd, [
                Pe(d("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": X[4] || (X[4] = (J) => R.value = J)
                }, null, 512), [
                  [Et, R.value]
                ]),
                d("div", eu, H(C(xe)(C(K)("end time"))), 1)
              ])
            ])
          ])
        ])) : te("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, nu = {
  key: 0,
  class: "text-center mt-5"
}, ru = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, ou = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Dn(["calendardetail"]);
    return (l, m) => (v(), _("div", null, [
      C(n) ? (v(), _("div", nu, [...m[1] || (m[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), rt(C(Rn), { key: 1 })) : C(r) ? (v(), _("div", ru, [
        ae(H(C(K)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = Ae((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(K)("Retry")), 1)
      ])) : C(t) ? (v(), rt(tu, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s)
      }, null, 8, ["meta", "origin", "search"])) : te("", !0)
    ]));
  }
}, au = { style: { "text-align": "center" } }, hn = 150, iu = {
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
      return typeof window > "u" ? 345 : Math.max(hn, Math.min(345, window.innerHeight - 340));
    }
    function r() {
      return typeof window > "u" ? 1 / 0 : Math.max(hn, window.innerHeight - 150);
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
    function m(E) {
      if (!a) return;
      const R = s + (E.clientY - i);
      o.value = Math.max(hn, Math.min(r(), R));
    }
    function f() {
      a = !1;
    }
    function x() {
      o.value > r() && (o.value = r());
    }
    return Sn(() => {
      window.addEventListener("pointermove", m), window.addEventListener("pointerup", f), window.addEventListener("resize", x);
    }), En(() => {
      window.removeEventListener("pointermove", m), window.removeEventListener("pointerup", f), window.removeEventListener("resize", x);
    }), (E, R) => (v(), rt(C(yr), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "tree-factory": e.treeFactory
    }, {
      "before-table": On(() => [
        d("div", {
          ref_key: "graphHost",
          ref: t,
          "data-d3-path": "",
          id: "svggraph",
          style: ut({ clear: "both", height: o.value + "px", overflow: "hidden" })
        }, null, 4),
        d("div", au, [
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
    }, 8, ["meta", "origin", "search", "tree-factory"]));
  }
}, su = {
  key: 0,
  class: "text-center mt-5"
}, lu = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, du = {
  __name: "PathReportView",
  props: {
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: o, reload: a, origin: i, search: s } = Dn(["path"]);
    return (l, m) => (v(), _("div", null, [
      C(n) ? (v(), _("div", su, [...m[1] || (m[1] = [
        d("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(o) ? (v(), rt(C(Rn), { key: 1 })) : C(r) ? (v(), _("div", lu, [
        ae(H(C(K)("Failed to load this report.")) + " ", 1),
        d("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: m[0] || (m[0] = Ae((...f) => C(a) && C(a)(...f), ["prevent"]))
        }, H(C(K)("Retry")), 1)
      ])) : C(t) ? (v(), rt(iu, {
        key: 3,
        meta: C(t),
        origin: C(i),
        search: C(s),
        "tree-factory": e.treeFactory
      }, null, 8, ["meta", "origin", "search", "tree-factory"])) : te("", !0)
    ]));
  }
};
function uu(e, t, n) {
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
  let m = "";
  const f = i * o;
  return f <= 0 ? m = '<div class="invStatus" style="background-color: #008000">' : f > 7 ? m = '<div class="invStatus" style="background-color: #f00">' : m = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - f / 7) * 255) + ',0)">', m + (i * o).toString() + " " + r + "</div>";
}
function cu(e, t, n) {
  const r = parseFloat(n.plannedquantity);
  return (isNaN(r) || parseFloat(n.quantity) - r > 0) && n.status !== "closed" && n.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function pu(e, t, n) {
  const r = parseFloat(n.delay);
  return isNaN(r) || n.status === "closed" || n.status === "canceled" ? "" : r <= 0 ? 'style="background-color: #008000"' : r > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - r / 7) * 255) + ',0)"';
}
function fu() {
  return { globals: { delayfmt: uu, plannedquantitycellattr: cu } };
}
function gn() {
  return { globals: { enddatecellattr: pu } };
}
function mu(e) {
  const t = e || (typeof document < "u" ? document : null);
  if (!(!t || typeof t.querySelectorAll != "function"))
    try {
      t.querySelectorAll("svg").forEach((n) => n.remove());
    } catch {
    }
}
function tt({
  prefix: e = "",
  t = (r) => r,
  d3: n = null
} = {}) {
  let r = [], o = [], a = {}, i = {}, s = {}, l = {}, m = 0, f = 0, x = 150, E = null, R = null, A = null, b = null, B = null, k = null, $ = null, q = null, W = { translate: [0, 0], scale: 1 }, ie = null, ce = null, oe = null, Q = null, X = !1;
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
      const g = Array.isArray(p[w]) ? p[w][0] : p[w];
      O += g + `<a href="${e}/detail/input/resource/` + window.admin_escape(String(g)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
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
    const { jq: O, grid: w, ids: g } = ne();
    if (!O || !w) return;
    let I = null;
    for (const Ye of g) {
      const Se = he(w.jqGrid("getRowData", Ye));
      if (Se && p.indexOf(Se) >= 0) {
        const Qe = w.find("#" + O.escapeSelector(String(Ye)));
        Qe.addClass("table-success"), I || (I = Qe);
      }
    }
    if (!I) return;
    const G = I.closest(".ui-jqgrid-bdiv");
    if (!G.length) return;
    const Y = I[0].offsetTop, ke = G.scrollTop(), Re = G.height(), qe = I.outerHeight();
    (Y < ke || Y + qe > ke + Re) && G.stop().animate({ scrollTop: Y - Re / 2 + qe / 2 }, 200);
  }
  function $e(p) {
    const O = ue();
    O && (O.textContent = p.tooltip ? p.tooltip.join(`
`) : p.name, O.style.display = "block"), Te(p.operationNames || [p.name]);
  }
  function Me() {
    const p = ue(), O = typeof window < "u" ? window.jQuery : null, w = n.event;
    if (!p || !O || !w) return;
    const g = O(p).outerWidth(), I = O(p).outerHeight();
    let G = w.clientX + 10, Y = w.clientY - 32;
    G + g > window.innerWidth && (G = w.clientX - g - 10), Y + I > window.innerHeight && (Y = w.clientY - I - 8), Y < 0 && (Y = w.clientY + 16), p.style.left = G + "px", p.style.top = Y + "px";
  }
  function Z() {
    const p = ue();
    p && (p.style.display = "none"), ge();
  }
  function Ee(p) {
    if (!E || !$) return;
    const O = E.attr("viewBox");
    if (!O) return;
    const [w, g, I, G] = O.split(/[\s,]+/).map(Number), Y = W.scale || 1, [ke, Re] = W.translate || [0, 0], qe = p.x * Y + ke, Ye = p.y * Y + Re, Se = 60;
    if (qe > w + Se && qe < w + I - Se && Ye > g + Se && Ye < g + G - Se)
      return;
    const Qe = w + I / 2 - p.x * Y, Ke = g + G / 2 - p.y * Y;
    $.translate([Qe, Ke]), W = { translate: [Qe, Ke], scale: Y };
    const Nt = "translate(" + Qe + "," + Ke + ") scale(" + Y + ")";
    for (const jt of [R, q])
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
  function h() {
    A && n.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function N(p) {
    const O = typeof window < "u" ? window.jQuery : null;
    if (!O) return;
    const w = O("#grid").jqGrid("getRowData", O(p).attr("id")), g = he(w);
    if (!g || !(g in a)) return;
    const I = r[a[g]];
    I && (Ee(I), S(I, g));
  }
  function u(p) {
    const O = p.currentTarget;
    oe && clearTimeout(oe), Q = O, oe = setTimeout(() => {
      oe = null, Q === O && N(O);
    }, 1e3);
  }
  function T() {
    oe && (clearTimeout(oe), oe = null), Q = null, h();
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
    const p = D();
    if (!p) return null;
    const O = typeof getComputedStyle == "function" ? getComputedStyle(p) : null, w = O ? (parseFloat(O.paddingLeft) || 0) + (parseFloat(O.paddingRight) || 0) : 0, g = O ? (parseFloat(O.paddingTop) || 0) + (parseFloat(O.paddingBottom) || 0) : 0;
    return {
      el: p,
      width: Math.max(200, (p.clientWidth || 800) - w),
      height: Math.max(150, (p.clientHeight || 400) - g)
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
    let O = 1 / 0, w = -1 / 0, g = 1 / 0, I = -1 / 0;
    for (const Se of r) {
      if (!se[Se.id]) continue;
      const [Qe, Ke] = F(Se);
      Se.x - Qe < O && (O = Se.x - Qe), Se.x + Qe > w && (w = Se.x + Qe), Se.y - Ke < g && (g = Se.y - Ke), Se.y + Ke > I && (I = Se.y + Ke);
    }
    if (!isFinite(O) || !isFinite(g)) return;
    g -= 50;
    const G = 40;
    let Y = O - G, ke = g - G, Re = w - O + 2 * G, qe = I - g + 2 * G;
    const Ye = p.width / p.height;
    if (Re / qe < Ye) {
      const Se = qe * Ye;
      Y -= (Se - Re) / 2, Re = Se;
    } else {
      const Se = Re / Ye;
      ke -= (Se - qe) / 2, qe = Se;
    }
    E.attr("width", p.width).attr("height", p.height).attr("viewBox", Y + " " + ke + " " + Re + " " + qe), p.el.scrollTop = 0, p.el.scrollLeft = 0;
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
    const w = {}, g = [p];
    for (w[p] = !0; g.length; ) {
      const I = g.pop();
      for (const G of o) {
        const Y = G.source.id, ke = G.target.id;
        let Re = -1;
        O ? ke === I && (Re = Y) : Y === I && (Re = ke), Re >= 0 && !w[Re] && (w[Re] = !0, g.push(Re));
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
      for (const g of r) {
        if (!p[g.id] || g.parent < 0) continue;
        const I = r[g.parent];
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
      for (const g of r) {
        if (!p[g.id] || g.parent < 0) continue;
        const I = r[g.parent];
        if (!I || I.type !== "routing") continue;
        const G = le(g.id, !0);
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
      for (const g of r) {
        if (!p[g.id] || !z(g)) continue;
        const I = le(g.id, !0);
        for (const G in I)
          !O[G] && !p[G] && (p[G] = !0, w = !0);
      }
    }
    return p;
  }
  function Nn(p, O) {
    for (const w of r) {
      if (w.type !== "resource" || O && O[w.id]) continue;
      let g = !0, I = !1;
      for (const G of o)
        if (G.type === "load" && G.target.id === w.id && (I = !0, !p[G.source.id])) {
          g = !1;
          break;
        }
      I && g && (p[w.id] = !0);
    }
    return p;
  }
  function jn(p, O) {
    let w = !0;
    for (; w; ) {
      w = !1;
      for (const g of r) {
        if (p[g.id] || O && O[g.id] || !z(g)) continue;
        let I = !1, G = !0;
        for (const Y of o) {
          if (Y.type !== "flow") continue;
          let ke = null;
          if (Y.source.id === g.id && Y.target.type === "buffer" ? ke = Y.target : Y.target.id === g.id && Y.source.type === "buffer" && (ke = Y.source), !!ke && (I = !0, !p[ke.id])) {
            G = !1;
            break;
          }
        }
        I && G && (p[g.id] = !0, w = !0);
      }
    }
    return p;
  }
  function Mn(p, O) {
    for (const w of r) {
      if (w.type !== "buffer" || O[w.id]) continue;
      let g = !1, I = !0;
      for (const G of o)
        if (G.type === "flow" && G.target.id === w.id && z(G.source) && (g = !0, !p[G.source.id])) {
          I = !1;
          break;
        }
      g && I && (p[w.id] = !0);
    }
    return p;
  }
  function Bn() {
    for (const g of r) se[g.id] = !0;
    const p = {};
    let O = null, w = null;
    for (const g in J)
      J[g] && (O === null || parseFloat(g) < O) && (O = parseFloat(g));
    for (const g in pe)
      pe[g] && (w === null || parseFloat(g) > w) && (w = parseFloat(g));
    if (O !== null) {
      let g = {};
      const I = We(O);
      for (const G in I) p[G] = !0;
      for (const G in I) {
        const Y = le(parseInt(G), !0);
        for (const ke in Y) I[ke] || (g[ke] = !0);
      }
      g = ot(g, !0), g = Mn(g, p), g = jn(g, p), g = Nn(g, p);
      for (const G in g)
        p[G] || (se[G] = !1);
    }
    if (w !== null) {
      let g = {};
      const I = We(w), G = {};
      for (const Y in I) {
        p[Y] = !0;
        const ke = le(parseInt(Y), !0);
        for (const Re in ke) G[Re] = !0;
      }
      for (const Y in I) {
        const ke = le(parseInt(Y), !1);
        for (const Re in ke) I[Re] || (g[Re] = !0);
      }
      g = ot(g, !1), g = Kr(g, G), g = Xr(g, G), g = Mn(g, p), g = jn(g, p), g = Nn(g, p);
      for (const Y in g)
        p[Y] || (se[Y] = !1);
    }
    A && A.style("display", (g) => se[g.id] ? null : "none"), b && b.style(
      "display",
      (g) => se[g.source.id] && se[g.target.id] ? null : "none"
    ), B && (B.style("display", (g) => {
      for (const I in J)
        if (J[I] && g.level > parseFloat(I)) return "none";
      for (const I in pe)
        if (pe[I] && g.level < parseFloat(I)) return "none";
      return null;
    }), B.selectAll("line.level-upstream-vertical").style(
      "display",
      (g) => g.show_upstream && !J[g.level] ? null : "none"
    ), B.selectAll("line.level-downstream-vertical").style(
      "display",
      (g) => g.show_downstream && !pe[g.level] ? null : "none"
    )), qn();
  }
  function Zr(p, O) {
    const w = O === "upstream" ? J : pe;
    if (w[p]) delete w[p];
    else {
      for (const g in w) w[g] && delete w[g];
      w[p] = !0;
    }
    Bn();
  }
  function wt(p, O) {
    n.event.stopPropagation(), Zr(p.level, O);
  }
  function eo(p) {
    if (p.parent >= 0 && p.suboperindex >= 0) {
      const O = r[p.parent], w = O && O.halfW ? 2 * O.halfW : 105, g = O && O.numsuboperations > 0 ? O.numsuboperations : 1, I = 8, G = 4, Y = (w - 2 * I) / g;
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
            const g = r[w.parent], I = g && g.halfW ? 2 * g.halfW : 105, G = I / 2, Y = 8;
            w.y = r[w.parent].y, w.x = r[w.parent].x - G + Y + (w.suboperindex - 0.5) * (I - 2 * Y) / r[w.parent].numsuboperations;
          }
        else
          w.x = x * (0.5 + f - w.level), w.type !== "buffer" && (w.y += (1e3 - w.y) * O);
      else w.parent < 0 && (w.type !== "resource" && (w.x = x * (0.5 + f - w.level)), w.y += (1e3 - w.y) * O);
      return eo(w);
    }), no();
  }
  function no() {
    b && b.attr("d", function(p) {
      const O = p.source, w = p.target, g = (O.x + w.x) / 2;
      return `M${O.x},${O.y} C${g},${O.y} ${g},${w.y} ${w.x},${w.y}`;
    });
  }
  function qn() {
    if (!B) return;
    let p = 1 / 0;
    for (const w of r) {
      let g = w.y;
      w.type === "resource" ? g = w.y - (w.halfH || 14) : (w.type === "routing" || w.type === "alternate" || w.type === "split") && w.numsuboperations && (g = w.type === "routing" ? w.y - 40 : w.y - 13), g < p && (p = g);
    }
    isFinite(p) || (p = 60);
    const O = p - 40;
    B.attr("transform", (w) => "translate(" + w.x + " " + O + ")");
  }
  function Un(p) {
    const O = n, w = D();
    if (!O || !w) return;
    r = [], o = [], a = {}, i = {}, s = {}, l = {}, m = 0, f = 0;
    for (const P in J) delete J[P];
    for (const P in pe) delete pe[P];
    const g = p && p.rows || [];
    let I = -1;
    const G = {};
    for (const P of g) {
      const ye = P.operation || P.item || P.id;
      if (!ye || ye in a && P.type !== "purchase") continue;
      const Ue = parseInt(P.realdepth) || 0;
      l[Ue] = !0, Ue < m && (m = Ue), Ue > f && (f = Ue);
      let lt = -1;
      P.parentoper != null && P.parentoper in a && (lt = a[P.parentoper]);
      let Ze = "operation";
      (P.alternate === "true" || P.alternate === !0) && (Ze = "operation_alternate"), ["alternate", "routing", "split"].includes(P.type) ? Ze = P.type : P.type === "purchase" ? Ze = "itemsupplier" : P.type === "distribution" && (Ze = P.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const en = P.numsuboperations != null ? Math.abs(parseInt(P.numsuboperations)) : 0;
      let Ie = -1;
      if (Ze === "itemsupplier" && Array.isArray(P.buffers)) {
        const Oe = P.buffers.map((je) => je[0]).sort().join("|");
        Oe && Oe in G && (Ie = G[Oe]);
      }
      if (Ie < 0)
        I += 1, Ie = r.push({
          id: I,
          level: Ue,
          name: ye,
          operationNames: [ye],
          item: P.item || ye,
          tooltip: P.type === "purchase" ? [ye.replace(" from ", ` from:
`) + " (" + (P.priority || 1) + ")"] : [ye],
          weight: 1,
          type: Ze,
          parent: lt,
          suboperindex: P.suboperation != null ? parseInt(P.suboperation) : 0,
          numsuboperations: en,
          halfW: 52,
          halfH: 13,
          y: 1e3 + I,
          charge: lt > -1 ? 0 : -200
        }) - 1;
      else if (Ze === "itemsupplier") {
        const Oe = ye.split(" from "), je = (Oe.length > 1 ? Oe[1] : ye) + " (" + (P.priority || 1) + ")", at = r[Ie];
        at.tooltip.indexOf(je) < 0 && at.tooltip.push(je), at.operationNames.indexOf(ye) < 0 && at.operationNames.push(ye);
      }
      if (a[ye] = r[Ie].id, Array.isArray(P.blockedby))
        for (const Oe of P.blockedby)
          Oe && Oe[0] in a && o.push({ source: r[a[Oe[0]]], target: r[Ie], type: "depends" });
      if (Array.isArray(P.blocking))
        for (const Oe of P.blocking)
          Oe && Oe[0] in a && o.push({ source: r[Ie], target: r[a[Oe[0]]], type: "depends" });
      if (Array.isArray(P.resources))
        for (const Oe of P.resources) {
          const je = Oe && Oe[0];
          je && (je in i || (I += 1, i[je] = r.push({
            id: I,
            level: Ue,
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
          }) - 1), o.push({ source: r[Ie], target: r[i[je]], type: "load" }));
        }
      if (Array.isArray(P.buffers))
        for (const Oe of P.buffers) {
          const je = Oe && Oe[0];
          if (!je) continue;
          const at = Oe[1] > 0, Hn = Oe[2] === "infinite", dt = at ? Ue - 0.5 : Ue + 0.5;
          if (dt < m && (m = dt), dt > f && (f = dt), je in s) {
            const tn = r[s[je]];
            tn.level < dt && (tn.level = dt), Hn && (tn.infinite = !0), at ? o.push({ source: r[Ie], target: r[s[je]], type: "flow" }) : o.push({ source: r[s[je]], target: r[Ie], type: "flow" });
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
            }) - 1, at ? o.push({ source: r[Ie], target: r[s[je]], type: "flow" }) : o.push({ source: r[s[je]], target: r[Ie], type: "flow" });
        }
    }
    if (!r.length) return;
    let Y = !0, ke = 50;
    for (; Y && ke-- > 0; ) {
      Y = !1;
      for (const P of o) {
        if (P.type !== "flow" && P.type !== "depends") continue;
        const ye = P.source, Ue = P.target;
        if (P.type === "depends" && ye.parent >= 0 && ye.parent === Ue.parent) continue;
        let lt = ye.level;
        ye.parent >= 0 && r[ye.parent] && (lt = Math.max(lt, r[ye.parent].level));
        let Ze = Ue.level;
        if (Ue.parent >= 0 && r[Ue.parent] && (Ze = Math.max(Ze, r[Ue.parent].level)), lt > Ze) continue;
        const en = ye.type === "buffer" || Ue.type === "buffer" ? 0.5 : 1, Ie = Ze + en;
        let Oe = ye;
        ye.parent >= 0 && r[ye.parent] && (Oe = r[ye.parent]), Oe.level < Ie && (Oe.level = Ie, Ie > f && (f = Ie), Y = !0);
      }
    }
    const Re = {};
    for (const P of r) Re[P.level] = !0;
    const qe = Object.keys(Re).map(parseFloat).sort((P, ye) => P - ye), Ye = {};
    for (let P = 0; P < qe.length; P++) Ye[qe[P]] = P * 0.5;
    for (const P of r) P.level = Ye[P.level];
    const Se = {};
    for (const P in l) {
      const ye = parseFloat(P);
      Ye[ye] !== void 0 && (Se[Ye[ye]] = !0);
    }
    l = Se, m = qe.length > 0 ? 0 : m, f = qe.length > 0 ? (qe.length - 1) * 0.5 : f, w.innerHTML = "", j();
    const Qe = V(), Ke = Qe ? Qe.width : w.clientWidth || 800, Nt = 2e3;
    x = Ke / (f - m + 1), x < 500 && (x = 500);
    for (const P of r) P.x = x * (0.5 + f - P.level);
    k = O.layout.force().charge((P) => P.charge || -200).linkDistance(70).size([Ke, Nt]).nodes(r).links(o).start(), E = O.select(w).append("svg").attr("width", Ke).attr("height", Nt).attr("preserveAspectRatio", "xMinYMin meet"), R = E.append("g");
    const jt = E.append("defs"), In = (P, ye) => {
      jt.append("marker").attr("id", P).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ye);
    };
    In("path-arrow", "#475569"), In("path-arrow-load", "#94a3b8"), b = R.selectAll("path.graphlink").data(o).enter().append("path").attr("class", (P) => "graphlink " + P.type).attr("fill", "none").attr(
      "stroke",
      (P) => P.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (P) => P.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (P) => P.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (P) => P.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), A = R.selectAll("g.path-node").data(r).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(P) {
      O.event && O.event.defaultPrevented || (window.location.href = `${e}/detail/input/${De(P)}/${window.admin_escape(P.name)}/`);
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
      R.attr("transform", P), q && q.attr("transform", P);
    }), E.call($).on("dblclick.zoom", null), Bn(), y(), ve(), L();
  }
  function ro(p) {
    const O = [];
    for (const g in l) O.push(parseFloat(g));
    O.sort((g, I) => g - I);
    const w = [];
    for (let g = 0; g < O.length; g++)
      w.push({
        level: O[g],
        x: x * (0.5 + f - O[g]),
        y: 900,
        show_upstream: g < O.length - 1,
        show_downstream: g > 0
      });
    q = E.append("svg:g"), B = q.selectAll("g.level-control").data(w).enter().append("svg:g").attr("class", "level-control").attr("transform", (g) => "translate(" + g.x + " " + g.y + ")"), B.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (g) => g.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (g) => wt(g, "upstream")).append("svg:title").text(t("Collapse/expand upstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (g) => g.show_upstream ? null : "none").on("click", (g) => wt(g, "upstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (g) => g.show_upstream ? null : "none").on("click", (g) => wt(g, "upstream")), B.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (g) => g.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (g) => wt(g, "downstream")).append("svg:title").text(t("Collapse/expand downstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (g) => g.show_downstream ? null : "none").on("click", (g) => wt(g, "downstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (g) => g.show_downstream ? null : "none").on("click", (g) => wt(g, "downstream")), qn();
  }
  return {
    id: "path",
    globals: { reslistfmt: de },
    mount(p, O) {
      if (p && (re = p), O)
        try {
          Un(O);
        } catch (w) {
          console.error("Failed to draw the supply path graph", w);
        }
    },
    update(p) {
      if (p)
        try {
          Un(p);
        } catch (O) {
          console.error("Failed to draw the supply path graph", O);
        }
    },
    resize: ee,
    destroy(p = null) {
      if (M(), fe(), oe && (clearTimeout(oe), oe = null), Q = null, Z(), h(), k && k.stop(), E)
        try {
          E.remove();
        } catch {
        }
      try {
        mu(p || re);
      } catch {
      }
      A = null, b = null, B = null, q = null, E = null, R = null, W = { translate: [0, 0], scale: 1 }, (!p || p === re) && (re = null);
    }
  };
}
const Le = (e, t, n, r, o) => ({
  path: e,
  name: t,
  component: mo,
  props: { formatterFactory: r, treeFactory: o },
  meta: { app: "input", reportKey: n }
}), we = (e, t, n) => ({
  path: e,
  name: t,
  component: Ad,
  meta: { app: "input", reportKey: n }
}), nt = (e, t, n, r) => ({
  path: e,
  name: t,
  component: du,
  props: { treeFactory: r },
  meta: { app: "input", reportKey: n }
}), hu = [
  // Master data grids.
  Le("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  Le("/data/input/calendar/", "input-calendar-list", "freppledb.input.views.manufacturing.CalendarList"),
  Le("/data/input/calendarbucket/", "input-calendarbucket-list", "freppledb.input.views.manufacturing.CalendarBucketList"),
  Le("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  Le("/data/input/deliveryorder/", "input-deliveryorder-list", "freppledb.input.views.sales.DeliveryOrderList", () => gn()),
  Le("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList", () => fu()),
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
  Le("/data/input/deliveryorder/item/:name(.+)/", "input-deliveryorder-item", "freppledb.input.views.sales.DeliveryOrderList", () => gn()),
  Le("/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-deliveryorder-consumed", "freppledb.input.views.sales.DeliveryOrderList", () => gn()),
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
    component: ou,
    meta: { app: "input", reportKey: "freppledb.input.views.manufacturing.CalendarDetail" }
  },
  // Supply path (upstream) and where-used (downstream) trees. The routes own
  // their tree renderer via treeFactory (the routes are the registry).
  nt("/supplypath/buffer/:name(.+)/", "input-supplypath-buffer", "freppledb.input.views.utils.UpstreamBufferPath", (e) => tt(e)),
  nt("/supplypath/demand/:name(.+)/", "input-supplypath-demand", "freppledb.input.views.utils.UpstreamDemandPath", (e) => tt(e)),
  nt("/supplypath/item/:name(.+)/", "input-supplypath-item", "freppledb.input.views.utils.UpstreamItemPath", (e) => tt(e)),
  nt("/supplypath/operation/:name(.+)/", "input-supplypath-operation", "freppledb.input.views.utils.UpstreamOperationPath", (e) => tt(e)),
  nt("/supplypath/resource/:name(.+)/", "input-supplypath-resource", "freppledb.input.views.utils.UpstreamResourcePath", (e) => tt(e)),
  nt("/whereused/buffer/:name(.+)/", "input-whereused-buffer", "freppledb.input.views.utils.DownstreamBufferPath", (e) => tt(e)),
  nt("/whereused/item/:name(.+)/", "input-whereused-item", "freppledb.input.views.utils.DownstreamItemPath", (e) => tt(e)),
  nt("/whereused/operation/:name(.+)/", "input-whereused-operation", "freppledb.input.views.utils.DownstreamOperationPath", (e) => tt(e)),
  nt("/whereused/resource/:name(.+)/", "input-whereused-resource", "freppledb.input.views.utils.DownstreamResourcePath", (e) => tt(e))
], gu = "/spa/api/input/context/", qu = { app: "input", routes: hu, contextPath: gu };
export {
  gu as contextPath,
  qu as default,
  hu as routes
};
