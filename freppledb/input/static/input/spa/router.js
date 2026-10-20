import { reactive as ur, ref as ee, toValue as jt, computed as Z, openBlock as h, createElementBlock as b, normalizeClass as ge, Fragment as oe, toDisplayString as A, createCommentVNode as H, normalizeStyle as We, createElementVNode as l, createTextVNode as W, renderList as Se, withModifiers as pe, createVNode as De, unref as _, watch as Ft, onMounted as Rn, onBeforeUnmount as zt, withDirectives as ae, vShow as Zt, nextTick as cr, resolveDirective as pr, createBlock as Le, withCtx as xn, vModelText as Ke, vModelCheckbox as fr } from "vue";
import { useRoute as mr } from "vue-router";
import { publishPreferences as hr, t as I, useSpaStore as Cn, capfirst as X, useReportScreen as Ht, NotFound as Wt, FreppleGrid as Pn, apiFetch as en, GridReportView as wr } from "@spa";
const gr = "operationplan:mount-request", yr = "operationplan:mounted", br = "operationplan:unmount-request", vr = "operationplan:unmounted";
function tn(e, t, n = {}, r = 8e3) {
  return new Promise((a, o) => {
    const i = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let s = null;
    function c(w) {
      const m = w && w.detail ? w.detail : {};
      m.requestId === i && (s && clearTimeout(s), document.removeEventListener(t, c), m.ok ? a(m) : o(new Error(m.error || `operationplan widget ${e} failed`)));
    }
    document.addEventListener(t, c), s = setTimeout(() => {
      document.removeEventListener(t, c), o(new Error(`operationplan widget ${e} timed out`));
    }, r), document.dispatchEvent(new CustomEvent(e, { detail: { ...n, requestId: i } }));
  });
}
const Ve = ur({
  dirty: {}
});
function Xe(e) {
  return String(e).padStart(2, "0");
}
function kr(e) {
  const t = e instanceof Date ? e : new Date(e);
  return `${t.getFullYear()}-${Xe(t.getMonth() + 1)}-${Xe(t.getDate())} ${Xe(t.getHours())}:${Xe(t.getMinutes())}:${Xe(t.getSeconds())}`;
}
function _r(e, t, n, r = {}) {
  if (!e || !t) return;
  const a = n instanceof Date ? kr(n) : n, o = Ve.dirty[e] || { id: e };
  r.hasOperationplanReference && (o.operationplan__reference = e), o[t] = a, Ve.dirty[e] = o;
}
function nn() {
  Ve.dirty = {};
}
function Er() {
  return Object.values(Ve.dirty);
}
function Sr() {
  return Object.keys(Ve.dirty).length > 0;
}
const Or = [
  { src: "/static/common/src/preferencesService.js" },
  { src: "/static/common/src/favoritesService.js" },
  // The widget is an ES module build: as a module it keeps its top-level
  // bindings private (a classic script leaks them as globals).
  { src: "/static/input/main.js", module: !0 },
  { src: "/static/js/frepple-favoritedetails.min.js" }
];
function Dr(e, t = !1) {
  return new Promise((n, r) => {
    if (document.querySelector(`script[data-spa-op="${e}"]`)) {
      n();
      return;
    }
    const o = document.createElement("script");
    t && (o.type = "module"), o.src = e, o.dataset.spaOp = e, o.onload = () => n(), o.onerror = () => r(new Error(`failed to load ${e}`)), document.head.appendChild(o);
  });
}
function Rr({ meta: e, origin: t, store: n, t: r }) {
  let a = "table";
  const o = ee("table");
  let i = "duration", s = "asc", c = null, w = null, m = !1;
  const k = ee("idle"), D = ee(null);
  let E = 0;
  const C = e.extra && e.extra.proxied ? `/svc/${n.database}/` : `${location.protocol}//${e.extra && e.extra.port}/`, y = e.extra && e.extra.token || "";
  let F = e.filters || void 0, v = F;
  const P = e.report || {}, T = e.permissions || {}, x = !!(P.editable && T.haschangeperm);
  function B() {
    window.reportkey = e.reportkey, hr(e), window.initialfilter = F, window.default_sort = e.default_sort || "", window.currency = "", window.editable = x, window.service_url = C, window.svc_url = C, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = a, window.service_token = y, window.groupingcfg = e.extra && e.extra.groupingcfg || null, window.groupBy = e.extra && e.extra.groupBy || null, window.default_operationplan_type = e.extra && e.extra.default_operationplan_type || null, window.language = n.language, window.currentdate = e.extra && e.extra.currentdate, window.actions = {};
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
    d && ["table", "kanban", "calendarmonth", "calendarweek", "calendarday"].includes(d) ? a = d : (a = e.preferences && e.preferences.mode || "table", a === "gantt" && (a = "table")), i = e.preferences && e.preferences.calendarmode || P.calendarmode || "duration", c = e.preferences && e.preferences.grouping || null, s = e.preferences && e.preferences.groupingdir || "asc", window.mode = a, o.value = a;
  }
  function te(d, f) {
    return !d || !d.trim() ? f : new Function("return [" + d + "];")();
  }
  function J() {
    const d = t.search && t.search.length > 0;
    return t.path + t.prefix + (t.search || "") + (d ? "&format=json" : "?format=json");
  }
  function fe(d) {
    for (const f of ["#gridmode", "#kanbanmode", "#calendarmode"])
      window.jQuery(f).removeClass("active");
    window.jQuery(`#${d}`).addClass("active");
  }
  function be(d) {
    window.__spaOpMode = d;
  }
  let ie = [];
  function $(d, f) {
    const S = document.getElementById("app"), N = { detail: f };
    if (k.value === "ready" && S) {
      S.dispatchEvent(new CustomEvent(d, N));
      return;
    }
    ie.push({ name: d, payload: N });
  }
  function ue() {
    const d = document.getElementById("app");
    if (d)
      for (; ie.length; ) {
        const f = ie.shift();
        d.dispatchEvent(new CustomEvent(f.name, f.payload));
      }
  }
  function se(d, f) {
    $("attemptModeChange", { mode: d, modeChangeFunction: f });
  }
  function z(d, f) {
    window.preferences.height = Math.floor(window.jQuery("#content-main").height()), a = d, window.mode = d, window.preferences.mode = d, o.value = d, $("setMode", { mode: d }), be(d), fe(f), window.grid.saveColumnConfiguration();
  }
  function R() {
    const d = window.jQuery, f = d("#grid").jqGrid && d("#grid").jqGrid("getDataIDs") || [], S = window.upload.selectedReferences || [];
    return S.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = f.filter((N) => {
      const U = d("#grid").getRowData(N);
      return S.includes(U.operationplan__reference);
    }), window.upload.selectedRows;
  }
  window.getVisibleSelectedIds = R;
  function M(d, f, S) {
    const N = window.jQuery;
    N("#" + d).removeClass("edited").addClass("edited");
    const U = f.includes("__") ? f.substring(f.lastIndexOf("__") + 2) : f;
    if (U === "startdate" || U === "enddate" || U === "quantity" || U === "quantity_completed" || U === "remark" || U === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(S) > -1) {
      let Y = U;
      const O = N("#grid").jqGrid("getGridParam", "colModel") || [];
      let j = null;
      const ne = "operationplan__" + U;
      for (const he of O)
        if (he.name === f) {
          Y = f, j = f;
          break;
        }
      if (!j)
        for (const he of O) {
          if (he.name === ne) {
            j = ne;
            break;
          }
          he.name === U && (j = U);
        }
      j && (Y = j), N("#grid").jqGrid("setCell", d, Y, S, "dirty-cell"), N("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
    }
  }
  window.displayongrid = M;
  function Q(d, f) {
    const S = window.jQuery, N = f && f.height ? f.height() : S("#content-main").height();
    S("#grid").setGridWidth(S("#content-main").width()), S("#grid").setGridHeight(N - 60), S(".column-body").removeClass("d-none").css("height", N - 60);
  }
  window.setHeights = Q;
  function le() {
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
    }, S = document.getElementById("app");
    if (S)
      try {
        const N = new CustomEvent("collect-preferences", { detail: f });
        S.dispatchEvent(N);
        const U = N.detail;
        U && typeof U == "object" && Object.assign(f, U);
      } catch (N) {
        console.warn("Failed to collect preferences from Vue", N);
      }
    return f;
  }
  window.extraPreference = le;
  function de(d) {
    return v = d, F = d, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
  }
  window.extraSearchUpdate = de;
  function me() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      F = v;
      return;
    }
    const f = d("#grid").getChangedCells("dirty");
    for (const S of f) {
      const N = d("#grid").jqGrid("getCell", S.id, "operationplan__reference");
      N && (S.operationplan__reference = N);
    }
    return f;
  }
  window.getDirtyData = me;
  function Ee(d, f) {
    const S = window.jQuery;
    S.ajax({
      url: C + "operationplan/",
      data: JSON.stringify(d),
      type: "POST",
      headers: { Authorization: "Bearer " + y },
      contentType: "application/json",
      success: function() {
        $("triggerUndo", { execute: "undo" }), window.upload.undo(), S("#save i").addClass("hidden"), S(".ng-dirty").removeClass("ng-dirty"), typeof f < "u" && f(), window.isDataSaved = !0, a === "table" && S("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
      },
      error: window.ajaxerror
    }), window.operationplanChanges = {};
  }
  window.saveData = Ee;
  function V() {
    const d = window.jQuery, f = P.editable && P.multiselect && !e.is_popup && T.hasaddperm, S = {
      url: J(),
      datatype: a === "table" ? "json" : "local",
      jsonReader: { repeatitems: !1 },
      colModel: te(e.colmodel, []),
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
      onPaging: (N) => window.grid.saveColumnConfiguration(N),
      resizeStop: () => window.grid.saveColumnConfiguration(),
      autowidth: !0,
      shrinkToFit: !1,
      height: P.height ? P.height : Math.max(150, d(window).height() - d("#grid").offset().top - (P.heightmargin || 85)),
      onSelectRow: function(N, U) {
        const Y = d("#grid").getRowData(N), O = Y.operationplan__reference ? Y.operationplan__reference : N, ne = (d("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((ve) => String(ve) !== "cb"), he = ne.map((ve) => {
          const we = d("#grid").getRowData(ve);
          return we && we.operationplan__reference ? we.operationplan__reference : ve;
        });
        $("singleSelect", {
          execute: "displayInfo",
          reference: O,
          status: U,
          selectedRows: ne,
          selectedReferences: he
        }), window.upload.selectedRows = ne, window.upload.selectedReferences = he;
      },
      onSelectAll: function(N, U) {
        $("allSelect", { execute: "displayInfo", status: U, selectedRows: N }), d("#actions1").prop("disabled", !U);
        const Y = d("#grid").jqGrid("getGridParam", "selarrrow") || [];
        window.upload.selectedRows = Y.filter((O) => O.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map((O) => d("#grid").getRowData(O).operationplan__reference || O);
      },
      afterSaveCell: function(N, U, Y) {
        const O = d("#grid").getRowData(N), j = O.operationplan__reference ? O.operationplan__reference : N;
        $("displayonpanel", { rowid: N, reference: j, field: U, value: Y }), window.isDataSaved = !1;
      },
      multiboxonly: !1,
      loadComplete: function(N) {
        re();
      }
    };
    return x && (S.cellEdit = !0, S.cellsubmit = "clientArray", S.editurl = t.path + t.prefix, S.afterEditCell = window.grid.afterEditCell, S.beforeSaveCell = window.upload.select), f && (S.multiselect = !0, S.noCellSelection = !0, S.formatCell = function(N, U, Y, O, j) {
      return window.editrow = O, window.editcol = j, Y;
    }), e.filters && (S.postData = { filters: JSON.stringify(e.filters) }), S;
  }
  function re(d) {
    const f = window.jQuery, S = R(), N = Object.keys(window.operationplanChanges || {});
    if (N.length > 0) {
      for (const O of N)
        if (S.includes(O))
          for (const j of Object.keys(window.operationplanChanges[O]))
            try {
              const ne = f("#grid").jqGrid("getGridParam", "selarrrow") || [];
              let he = O;
              const ve = ne.find(
                (we) => String(we) === String(O) || f("#grid").jqGrid("getCell", we, "operationplan__reference") === O
              );
              ve && (he = ve), M(he, j, window.operationplanChanges[O][j]);
            } catch {
            }
    }
    f("#curerror").html(""), R().forEach((O) => f("#grid").jqGrid("setSelection", O, !1));
    const U = R()[0];
    U && f("#" + U).length && f("#grid").closest(".ui-jqgrid-bdiv").scrollTop(f("#" + U).position().top);
    const Y = R()[0];
    if (R().length === 1) {
      const O = f("#grid").getRowData(Y), j = O.operationplan__reference ? O.operationplan__reference : Y;
      $("displayonpanel", O), $("singleSelect", {
        execute: "displayInfo",
        reference: j,
        selectedRows: [Y],
        selectedReferences: [j]
      });
    } else if (R().length > 1) {
      const O = [];
      for (const j of R()) O.push(f("#grid").getRowData(j));
      $("processAggregatedInfo", {
        selectiondata: O,
        colModel: f("#grid").jqGrid("getGridParam", "colModel")
      });
    } else
      $("allSelect", { execute: "displayInfo", status: !1, selectedRows: [] });
  }
  function ke() {
    const d = window.jQuery;
    d("#grid").jqGrid(V()), P.frozenColumns > 0 && d("#grid").jqGrid("setFrozenColumns"), x && d("th").bindFirst("click", window.upload.validateSort), e.filters && window.grid.getFilterGroup(d("#grid"), e.filters, !0, d("#curfilter")), d("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
  }
  function Te() {
    return window.kanban_card_template_promise = fetch(`${n.prefix}/input/kanbancard.html/`, {
      credentials: "same-origin"
    }).then((d) => d.ok ? d.text() : "").then((d) => {
      const f = d.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
      return window.kanban_card_template = f, f;
    }).catch(() => ""), window.kanban_card_template_promise;
  }
  async function xe() {
    const d = window.jQuery;
    if (m || !d) return;
    m = !0;
    const f = ++E;
    B(), await Te(), k.value = "loading", D.value = null;
    try {
      await Promise.all(
        Or.map((S) => Dr(S.src, S.module))
      );
    } catch (S) {
      if (f !== E) return;
      k.value = "error", D.value = S && S.message || String(S), m = !1;
      return;
    }
    if (f === E) {
      try {
        await tn(gr, yr, { target: document.getElementById("app") });
      } catch (S) {
        if (f !== E) return;
        k.value = "error", D.value = S && S.message || "Detail panel failed to load", m = !1;
        return;
      }
      if (f === E) {
        if (k.value = "ready", D.value = null, ue(), ke(), window.preferences && window.preferences.height) {
          const S = Math.max(150, Math.floor(window.preferences.height));
          d("#content-main").css("height", S + "px"), setTimeout(Q, 100);
        }
        q(), fe(a === "table" ? "gridmode" : a === "kanban" ? "kanbanmode" : "calendarmode"), be(a);
        try {
          d("#content-main").resizable({
            handleSelector: "#resize-handle",
            resizeWidth: !1,
            resizeHeight: !0,
            onDrag: Q,
            onDragEnd: function() {
              typeof window.preferences < "u" && (window.preferences.height = Math.floor(d("#content-main").height())), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration();
            }
          });
        } catch (S) {
          console.warn("Failed to bind resizable", S);
        }
        window.addEventListener("resize", g);
      }
    }
  }
  function G(d) {
    return String(d).startsWith("calendar");
  }
  function q() {
    const d = window.jQuery;
    d("#gridmode").off("click").on(
      "click",
      () => se("table", () => z("table", "gridmode"))
    ), d("#kanbanmode").off("click").on(
      "click",
      () => se("kanban", () => z("kanban", "kanbanmode"))
    ), d("#calendarmonth").off("click").on(
      "click",
      () => se("calendarmonth", () => z("calendarmonth", "calendarmode"))
    ), d("#calendarweek").off("click").on(
      "click",
      () => se("calendarweek", () => z("calendarweek", "calendarmode"))
    ), d("#calendarday").off("click").on(
      "click",
      () => se("calendarday", () => z("calendarday", "calendarmode"))
    ), d("#save").off("click").on("click", (f) => {
      f.stopImmediatePropagation(), a === "kanban" ? $("triggerSave", { execute: "triggerSave" }) : G(a) ? Sr() && (d("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(Er(), () => {
        nn(), d("#save i").addClass("d-none"), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
      })) : window.upload.save();
    }), d("#undo").off("click").on("click", () => {
      if (G(a)) {
        nn(), d("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), $("triggerUndo", { execute: "undo" });
        return;
      }
      $("triggerUndo", { execute: "undo" }), window.upload.undo();
    }), d("#actionsul li a, button#actions1").off("click").on("click", function(f) {
      let S = d(this).attr("name") || d(this).prop("name");
      S || (S = d(this).parent().attr("name") || d(this).parent().prop("name")), !S && d("#actions").length && (S = d("#actions").val()), (a === "kanban" || String(a).startsWith("calendar")) && S === "erp_incr_export" ? $("triggerERPExport", { mode: a }) : S && ($("refreshStatus", { execute: "refreshStatus", status: S }), a === "table" && (d("#actions1 span").text(d(this).text()), d("#actions").val(S), window.grid.runAction(S))), f.stopImmediatePropagation(), f.preventDefault();
    }), d("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), d("#zoomout").on("click", () => window.zoom && window.zoom(2));
  }
  function g() {
    const d = window.jQuery;
    if (a === "kanban" || String(a).startsWith("calendar")) {
      const f = d("#workarea").width() - d("#detailspanel").width() - d("#resize-handle").parent().width();
      d("#grid").setGridWidth(f), d("#kanban").css("width", f - 25);
    } else a === "table" && d("#grid").setGridWidth(d("#content-main").width());
  }
  async function p() {
    const d = window.jQuery;
    if (++E, k.value = "idle", ie = [], !!d) {
      window.removeEventListener("resize", g), clearTimeout(w);
      try {
        await tn(br, vr, {}, 2e3);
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
      window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, m = !1;
    }
  }
  return { init: xe, destroy: p, mode: o, editable: x, getDirtyData: me, widgetStatus: k, widgetError: D };
}
function Tn(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: xr } = Object.prototype, { getPrototypeOf: je } = Object, { iterator: at, toStringTag: $n } = Symbol, nt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), An = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Ln = (e, t, n) => e === Object.prototype || !n && t === null, Cr = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (An(n))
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
    if (Ln(n, a, n === e))
      return !1;
    if (nt(n, t))
      return !0;
    n = a;
  }
  return !1;
}, Pr = (e, t) => e != null && rt(e, t) ? e[t] : void 0, Tr = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = je(e);
  if (t === null && Cr(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), a = [];
  let o = e;
  for (; o != null && a.indexOf(o) === -1; ) {
    a.push(o);
    const i = o === e ? t : je(o);
    if (Ln(o, i, o === e))
      break;
    const s = Object.getOwnPropertyNames(o);
    Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(o));
    for (const c of s)
      An(c) || nt(r, c) || (n[c] = e[c], r[c] = !0);
    o = i;
  }
  return n;
}, Vt = /* @__PURE__ */ ((e) => (t) => {
  const n = xr.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), $e = (e) => (e = e.toLowerCase(), (t) => Vt(t) === e), yt = (e) => (t) => typeof t === e, { isArray: Ue } = Array, Be = yt("undefined");
function Ge(e) {
  return e !== null && !Be(e) && e.constructor !== null && !Be(e.constructor) && Ce(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Nn = $e("ArrayBuffer");
function $r(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Nn(e.buffer), t;
}
const Ar = yt("string"), Ce = yt("function"), jn = yt("number"), Ye = (e) => e !== null && typeof e == "object", Lr = (e) => e === !0 || e === !1, ut = (e) => {
  if (!Ye(e))
    return !1;
  const t = je(e);
  return (t === null || t === Object.prototype || je(t) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !rt(e, $n) && !rt(e, at);
}, Nr = (e) => {
  if (!Ye(e) || Ge(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, jr = $e("Date"), Fr = $e("File"), Mr = (e) => !!(e && typeof e.uri < "u"), Ur = (e) => e && typeof e.getParts < "u", Br = $e("Blob"), qr = $e("FileList"), Ir = $e("Set"), zr = (e) => Ye(e) && Ce(e.pipe);
function Hr() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const rn = Hr(), an = typeof rn.FormData < "u" ? rn.FormData : void 0, Wr = (e) => {
  if (!e) return !1;
  if (an && e instanceof an) return !0;
  const t = je(e);
  if (!t || t === Object.prototype || !Ce(e.append)) return !1;
  const n = Vt(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Ce(e.toString) && e.toString() === "[object FormData]";
}, Vr = $e("URLSearchParams"), [Gr, Yr, Jr, Qr] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map($e), Kr = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ot(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, a;
  if (typeof e != "object" && (e = [e]), Ue(e))
    for (r = 0, a = e.length; r < a; r++)
      t.call(null, e[r], r, e);
  else {
    if (Ge(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let s;
    for (r = 0; r < i; r++)
      s = o[r], t.call(null, e[s], s, e);
  }
}
function Fn(e, t) {
  if (Ge(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, a;
  for (; r-- > 0; )
    if (a = n[r], t === a.toLowerCase())
      return a;
  return null;
}
const Fe = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Mn = (e) => !Be(e) && e !== Fe;
function Mt(...e) {
  const { caseless: t, skipUndefined: n } = Mn(this) && this || {}, r = {}, a = (o, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = t && typeof i == "string" && Fn(r, i) || i, c = nt(r, s) ? r[s] : void 0;
    ut(c) && ut(o) ? r[s] = Mt(c, o) : ut(o) ? r[s] = Mt({}, o) : Ue(o) ? r[s] = o.slice() : (!n || !Be(o)) && (r[s] = o);
  };
  for (let o = 0, i = e.length; o < i; o++) {
    const s = e[o];
    if (!s || Ge(s) || (ot(s, a), typeof s != "object" || Ue(s)))
      continue;
    const c = Object.getOwnPropertySymbols(s);
    for (let w = 0; w < c.length; w++) {
      const m = c[w];
      da.call(s, m) && a(s[m], m);
    }
  }
  return r;
}
const Xr = (e, t, n, { allOwnKeys: r } = {}) => (ot(
  t,
  (a, o) => {
    n && Ce(a) ? Object.defineProperty(e, o, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Tn(a, n),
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
), e), Zr = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), ea = (e, t, n, r) => {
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
}, ta = (e, t, n, r) => {
  let a, o, i;
  const s = {};
  if (t = t || {}, e == null) return t;
  do {
    for (a = Object.getOwnPropertyNames(e), o = a.length; o-- > 0; )
      i = a[o], (!r || r(i, e, t)) && !s[i] && (t[i] = e[i], s[i] = !0);
    e = n !== !1 && je(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, na = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, ra = (e) => {
  if (!e) return null;
  if (Ue(e)) return e;
  let t = e.length;
  if (!jn(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, aa = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && je(Uint8Array)), oa = (e, t) => {
  const r = (e && e[at]).call(e);
  let a;
  for (; (a = r.next()) && !a.done; ) {
    const o = a.value;
    t.call(e, o[0], o[1]);
  }
}, ia = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, sa = $e("HTMLFormElement"), la = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, a) {
  return r.toUpperCase() + a;
}), { propertyIsEnumerable: da } = Object.prototype, ua = $e("RegExp"), Un = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  ot(n, (a, o) => {
    let i;
    (i = t(a, o, e)) !== !1 && (r[o] = i || a);
  }), Object.defineProperties(e, r);
}, ca = (e) => {
  Un(e, (t, n) => {
    if (Ce(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (Ce(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, pa = (e, t) => {
  const n = {}, r = (a) => {
    a.forEach((o) => {
      n[o] = !0;
    });
  };
  return Ue(e) ? r(e) : r(String(e).split(t)), n;
}, fa = () => {
}, ma = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function ha(e) {
  return !!(e && Ce(e.append) && e[$n] === "FormData" && e[at]);
}
const wa = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Ye(r)) {
      if (t.has(r))
        return;
      if (Ge(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let a;
        if (Ir(r)) {
          a = [];
          for (const o of r) {
            const i = n(o);
            !Be(i) && a.push(i);
          }
        } else
          a = Ue(r) ? [] : {}, ot(r, (o, i) => {
            const s = n(o);
            !Be(s) && (a[i] = s);
          });
        return t.delete(r), a;
      }
    }
    return r;
  };
  return n(e);
}, ga = $e("AsyncFunction"), ya = (e) => e && (Ye(e) || Ce(e)) && Ce(e.then) && Ce(e.catch), Bn = ((e, t) => e ? setImmediate : t ? ((n, r) => (Fe.addEventListener(
  "message",
  ({ source: a, data: o }) => {
    a === Fe && o === n && r.length && r.shift()();
  },
  !1
), (a) => {
  r.push(a), Fe.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Ce(Fe.postMessage)), ba = typeof queueMicrotask < "u" ? queueMicrotask.bind(Fe) : typeof process < "u" && process.nextTick || Bn, qn = (e) => e != null && Ce(e[at]), va = (e) => e != null && rt(e, at) && qn(e), u = {
  isArray: Ue,
  isArrayBuffer: Nn,
  isBuffer: Ge,
  isFormData: Wr,
  isArrayBufferView: $r,
  isString: Ar,
  isNumber: jn,
  isBoolean: Lr,
  isObject: Ye,
  isPlainObject: ut,
  isEmptyObject: Nr,
  isReadableStream: Gr,
  isRequest: Yr,
  isResponse: Jr,
  isHeaders: Qr,
  isUndefined: Be,
  isDate: jr,
  isFile: Fr,
  isReactNativeBlob: Mr,
  isReactNative: Ur,
  isBlob: Br,
  isRegExp: ua,
  isFunction: Ce,
  isStream: zr,
  isURLSearchParams: Vr,
  isTypedArray: aa,
  isFileList: qr,
  forEach: ot,
  merge: Mt,
  extend: Xr,
  trim: Kr,
  stripBOM: Zr,
  inherits: ea,
  toFlatObject: ta,
  kindOf: Vt,
  kindOfTest: $e,
  endsWith: na,
  toArray: ra,
  forEachEntry: oa,
  matchAll: ia,
  isHTMLForm: sa,
  hasOwnProperty: nt,
  hasOwnProp: nt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: rt,
  getSafeProp: Pr,
  toSafeFlatObject: Tr,
  reduceDescriptors: Un,
  freezeMethods: ca,
  toObjectSet: pa,
  toCamelCase: la,
  noop: fa,
  toFiniteNumber: ma,
  findKey: Fn,
  global: Fe,
  isContextDefined: Mn,
  isSpecCompliantForm: ha,
  toJSONObject: wa,
  isAsyncFn: ga,
  isThenable: ya,
  setImmediate: Bn,
  asap: ba,
  isIterable: qn,
  isSafeIterable: va
}, ka = u.toObjectSet([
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
]), _a = (e) => {
  const t = {};
  let n, r, a;
  return e && e.split(`
`).forEach(function(i) {
    a = i.indexOf(":"), n = i.substring(0, a).trim().toLowerCase(), r = i.substring(a + 1).trim();
    const s = u.hasOwnProp(t, n);
    !n || s && u.hasOwnProp(ka, n) || (n === "set-cookie" ? s ? t[n].push(r) : t[n] = [r] : t[n] = s ? t[n] + ", " + r : r);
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
const Sa = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), Oa = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Gt(e, t) {
  return u.isArray(e) ? e.map((n) => Gt(n, t)) : Ea(String(e).replace(t, ""));
}
const Da = (e) => Gt(e, Sa), Ra = (e) => Gt(e, Oa);
function In(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return u.forEach(e.toJSON(), (n, r) => {
    t[r] = Ra(n);
  }), t;
}
const on = Symbol("internals");
function Ze(e) {
  return e && String(e).trim().toLowerCase();
}
function ct(e) {
  return e === !1 || e == null ? e : u.isArray(e) ? e.map(ct) : Da(String(e));
}
function xa(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Ca = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Et(e) {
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
function Pa(e) {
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
function Ta(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, a = !1, o = !1;
  function i(s) {
    const c = Et(n.slice(r, s)), w = c.indexOf("=");
    if (w < 1)
      return;
    const m = Et(c.slice(0, w));
    if (!Ca.test(m))
      return;
    const k = m.toLowerCase();
    if (k === "__proto__" || k === "constructor" || k === "prototype")
      return;
    const D = Et(c.slice(w + 1));
    t[k] = Pa(D);
  }
  for (let s = 0; s < n.length; s++) {
    const c = n.charCodeAt(s);
    a ? o ? o = !1 : c === 92 ? o = !0 : c === 34 && (a = !1) : c === 34 ? a = !0 : (c === 44 || c === 59) && (i(s), r = s + 1);
  }
  return i(n.length), t;
}
const $a = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function St(e, t, n, r, a) {
  if (u.isFunction(r))
    return r.call(this, t, n);
  if (a && (t = n), !!u.isString(t)) {
    if (u.isString(r))
      return t.indexOf(r) !== -1;
    if (u.isRegExp(r))
      return r.test(t);
  }
}
function Aa(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function La(e, t) {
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
    function o(s, c, w) {
      const m = Ze(c);
      if (!m)
        return;
      const k = u.findKey(a, m);
      (!k || a[k] === void 0 || w === !0 || w === void 0 && a[k] !== !1) && (a[k || c] = ct(s));
    }
    const i = (s, c) => u.forEach(s, (w, m) => o(w, m, c));
    if (u.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (u.isString(t) && (t = t.trim()) && !$a(t))
      i(_a(t), n);
    else if (u.isObject(t) && u.isSafeIterable(t)) {
      let s = /* @__PURE__ */ Object.create(null), c, w;
      for (const m of t) {
        if (!u.isArray(m))
          throw new TypeError("Object iterator must return a key-value pair");
        w = m[0], u.hasOwnProp(s, w) ? (c = s[w], s[w] = u.isArray(c) ? [...c, m[1]] : [c, m[1]]) : s[w] = m[1];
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
          return xa(a);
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
      return !!(r && this[r] !== void 0 && (!n || St(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let a = !1;
    function o(i) {
      if (i = Ze(i), i) {
        const s = u.findKey(r, i);
        s && (!n || St(r, r[s], s, n)) && (delete r[s], a = !0);
      }
    }
    return u.isArray(t) ? t.forEach(o) : o(t), a;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, a = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || St(this, this[o], o, t, !0)) && (delete this[o], a = !0);
    }
    return a;
  }
  normalize(t) {
    const n = this, r = {};
    return u.forEach(this, (a, o) => {
      const i = u.findKey(r, o);
      if (i) {
        n[i] = ct(a), delete n[o];
        return;
      }
      const s = t ? Aa(o) : String(o).trim();
      s !== o && delete n[o], n[s] = ct(a), r[s] = !0;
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
    return Ta(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((a) => r.set(a)), r;
  }
  static accessor(t) {
    const r = (this[on] = this[on] = {
      accessors: {}
    }).accessors, a = this.prototype;
    function o(i) {
      const s = Ze(i);
      r[s] || (La(a, i), r[s] = !0);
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
const mt = "[REDACTED ****]";
function Na(e) {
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
function ja(e, t) {
  const n = new Set(t.map((o) => String(o).toLowerCase())), r = [], a = (o) => {
    if (o === null || typeof o != "object" || u.isBuffer(o)) return o;
    if (r.indexOf(o) !== -1) return;
    o instanceof Re && (o = o.toJSON()), r.push(o);
    let i;
    if (u.isArray(o))
      i = [], o.forEach((s, c) => {
        const w = a(s);
        u.isUndefined(w) || (i[c] = w);
      });
    else {
      if (!u.isPlainObject(o) && Na(o))
        return r.pop(), o;
      i = /* @__PURE__ */ Object.create(null);
      for (const [s, c] of Object.entries(o)) {
        const w = n.has(s.toLowerCase()) ? mt : a(c);
        u.isUndefined(w) || (i[s] = w);
      }
    }
    return r.pop(), i;
  };
  return a(e);
}
function sn(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function Fa(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? sn(n.message) : sn(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let L = class zn extends Error {
  static from(t, n, r, a, o, i) {
    let s = t.message;
    !s && u.isArray(t.errors) && t.errors.length && (s = Fa(t));
    const c = new zn(s, n || t.code, r, a, o);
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
    const t = this.config, n = t && u.hasOwnProp(t, "redact") ? t.redact : void 0, r = u.isArray(n) && n.length > 0 ? ja(t, n) : u.toJSONObject(t);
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
const Ma = null, Hn = 100;
function Ut(e) {
  return u.isPlainObject(e) || u.isArray(e);
}
function Wn(e) {
  return u.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ot(e, t, n) {
  return e ? e.concat(t).map(function(a, o) {
    return a = Wn(a), !n && o ? "[" + a + "]" : a;
  }).join(n ? "." : "") : t;
}
function Ua(e) {
  return u.isArray(e) && !e.some(Ut);
}
const Ba = u.toFlatObject(u, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function bt(e, t, n) {
  if (!u.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (P, T) => {
    const x = u.getSafeProp(n, P);
    return u.isUndefined(x) ? T : x;
  }, a = r("metaTokens", !0), o = r("visitor") || y, i = r("dots", !1), s = r("indexes", !1), c = r("Blob") || typeof Blob < "u" && Blob, w = r("maxDepth", Hn), m = c && u.isSpecCompliantForm(t), k = [];
  if (!u.isFunction(o))
    throw new TypeError("visitor must be a function");
  function D(P) {
    if (P === null) return "";
    if (u.isDate(P))
      return P.toISOString();
    if (u.isBoolean(P))
      return P.toString();
    if (!m && u.isBlob(P))
      throw new L("Blob is not supported. Use a Buffer instead.");
    if (u.isArrayBuffer(P) || u.isTypedArray(P)) {
      if (m && typeof c == "function")
        return new c([P]);
      throw new L(
        "Blob is not supported. Use a Buffer instead.",
        L.ERR_NOT_SUPPORT
      );
    }
    return P;
  }
  function E(P) {
    if (P > w)
      throw new L(
        "Object is too deeply nested (" + P + " levels). Max depth: " + w,
        L.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function C(P, T) {
    if (w === 1 / 0)
      return JSON.stringify(P);
    const x = [];
    return JSON.stringify(P, function(te, J) {
      if (!u.isObject(J))
        return J;
      for (; x.length && x[x.length - 1] !== this; )
        x.pop();
      return x.push(J), E(T + x.length - 1), J;
    });
  }
  function y(P, T, x) {
    let B = P;
    if (u.isReactNative(t) && u.isReactNativeBlob(P))
      return t.append(Ot(x, T, i), D(P)), !1;
    if (P && !x && typeof P == "object") {
      if (u.endsWith(T, "{}"))
        T = a ? T : T.slice(0, -2), P = C(P, 1);
      else if (u.isArray(P) && Ua(P) || (u.isFileList(P) || u.endsWith(T, "[]")) && (B = u.toArray(P)))
        return T = Wn(T), B.forEach(function(J, fe) {
          !(u.isUndefined(J) || J === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? Ot([T], fe, i) : s === null ? T : T + "[]",
            D(J)
          );
        }), !1;
    }
    return Ut(P) ? !0 : (t.append(Ot(x, T, i), D(P)), !1);
  }
  const F = Object.assign(Ba, {
    defaultVisitor: y,
    convertValue: D,
    isVisitable: Ut
  });
  function v(P, T, x = 0) {
    if (!u.isUndefined(P)) {
      if (E(x), k.indexOf(P) !== -1)
        throw new Error("Circular reference detected in " + T.join("."));
      k.push(P), u.forEach(P, function(te, J) {
        (!(u.isUndefined(te) || te === null) && o.call(t, te, u.isString(J) ? J.trim() : J, T, F)) === !0 && v(te, T ? T.concat(J) : [J], x + 1);
      }), k.pop();
    }
  }
  if (!u.isObject(e))
    throw new TypeError("data must be an object");
  return v(e), t;
}
function ln(e) {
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
function Yt(e, t) {
  this._pairs = [], e && bt(e, this, t);
}
const Vn = Yt.prototype;
Vn.append = function(t, n) {
  this._pairs.push([t, n]);
};
Vn.toString = function(t) {
  const n = t ? (r) => t.call(this, r, ln) : ln;
  return this._pairs.map(function(a) {
    return n(a[0]) + "=" + n(a[1]);
  }, "").join("&");
};
function qa(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Gn(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = u.isFunction(n) ? {
    serialize: n
  } : n, a = u.getSafeProp(r, "encode") || qa, o = u.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = u.isURLSearchParams(t) ? t.toString() : new Yt(t, r).toString(a), i) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const et = Symbol("internals");
function Yn(e) {
  return e ? e.length : 0;
}
function dn(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function tt(e, t) {
  const n = e.handlers, r = Yn(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(o, i) {
    n[o.index] !== o.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class un {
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
      this.handlers[r.index] = null, n.iterationDepth || (dn(this.handlers), n.handlersLength = this.handlers.length);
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
      --n.iterationDepth || (tt(this, n), dn(this.handlers), n.handlersLength = Yn(this.handlers));
    }
  }
}
const Jt = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Ia = typeof URLSearchParams < "u" ? URLSearchParams : Yt, za = typeof FormData < "u" ? FormData : null, Ha = typeof Blob < "u" ? Blob : null, Wa = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Ia,
    FormData: za,
    Blob: Ha
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Qt = typeof window < "u" && typeof document < "u", Bt = typeof navigator == "object" && navigator || void 0, Va = Qt && (!Bt || ["ReactNative", "NativeScript", "NS"].indexOf(Bt.product) < 0), Ga = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Ya = Qt && window.location.href || "http://localhost", Ja = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Qt,
  hasStandardBrowserEnv: Va,
  hasStandardBrowserWebWorkerEnv: Ga,
  navigator: Bt,
  origin: Ya
}, Symbol.toStringTag, { value: "Module" })), _e = {
  ...Ja,
  ...Wa
};
function Qa(e, t) {
  return bt(e, new _e.classes.URLSearchParams(), {
    visitor: function(n, r, a, o) {
      return _e.isNode && u.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const cn = Hn;
function Jn(e) {
  if (e > cn)
    throw new L(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + cn,
      L.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Ka(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Jn(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function Xa(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const a = n.length;
  let o;
  for (r = 0; r < a; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function Qn(e) {
  function t(n, r, a, o) {
    Jn(o);
    let i = n[o++];
    if (i === "__proto__") return !0;
    const s = Number.isFinite(+i), c = o >= n.length;
    return i = !i && u.isArray(a) ? a.length : i, c ? (u.hasOwnProp(a, i) ? a[i] = u.isArray(a[i]) ? a[i].concat(r) : [a[i], r] : a[i] = r, !s) : ((!u.hasOwnProp(a, i) || !u.isObject(a[i])) && (a[i] = []), t(n, r, a[i], o) && u.isArray(a[i]) && (a[i] = Xa(a[i])), !s);
  }
  if (u.isFormData(e) && u.isFunction(e.entries)) {
    const n = {};
    return u.forEachEntry(e, (r, a) => {
      t(Ka(r), a, n, 0);
    }), n;
  }
  return null;
}
const Kn = Object.freeze([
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
]), ze = (e, t) => e != null && u.hasOwnProp(e, t) ? e[t] : void 0;
function Za(e, t, n) {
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
  transitional: Jt,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", a = r.indexOf("application/json") > -1, o = u.isObject(t);
      if (o && u.isHTMLForm(t) && (t = new FormData(t)), u.isFormData(t))
        return a ? JSON.stringify(Qn(t)) : t;
      if (u.isArrayBuffer(t) || u.isBuffer(t) || u.isStream(t) || u.isFile(t) || u.isBlob(t) || u.isReadableStream(t))
        return t;
      if (u.isArrayBufferView(t))
        return t.buffer;
      if (u.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let s;
      if (o) {
        const c = ze(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Qa(t, c).toString();
        if ((s = u.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const w = ze(this, "env"), m = w && w.FormData;
          return bt(
            s ? { "files[]": t } : t,
            m && new m(),
            c
          );
        }
      }
      return o || a ? (n.setContentType("application/json", !1), Za(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = ze(this, "transitional") || it.transitional, r = n && n.forcedJSONParsing, a = ze(this, "responseType"), o = a === "json";
      if (u.isResponse(t) || u.isReadableStream(t))
        return t;
      if (t && u.isString(t) && (r && !a || o)) {
        const s = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, ze(this, "parseReviver"));
        } catch (c) {
          if (s)
            throw c.name === "SyntaxError" ? L.from(c, L.ERR_BAD_RESPONSE, this, null, ze(this, "response")) : c;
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
    FormData: _e.classes.FormData,
    Blob: _e.classes.Blob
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
u.forEach(Kn, (e) => {
  it.headers[e] = {};
});
function Dt(e, t) {
  const n = this || it, r = t || n, a = Re.from(r.headers);
  let o = r.data;
  return u.forEach(e, function(s) {
    o = s.call(n, o, a.normalize(), t ? t.status : void 0);
  }), a.normalize(), o;
}
function Xn(e) {
  return !!(e && e.__CANCEL__);
}
let st = class extends L {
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
function Zn(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new L(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? L.ERR_BAD_REQUEST : L.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const eo = /[\t\n\r]/g;
function er(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(eo, "");
}
function Rt(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function to(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let a = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(c) {
    const w = Date.now(), m = r[o];
    i || (i = w), n[a] = c, r[a] = w;
    let k = o, D = 0;
    for (; k !== a; )
      D += n[k++], k = k % e;
    if (a = (a + 1) % e, a === o && (o = (o + 1) % e), w - i < t)
      return;
    const E = m && w - m;
    return E ? Math.round(D * 1e3 / E) : void 0;
  };
}
function no(e, t) {
  let n = 0, r = 1e3 / t, a, o;
  const i = (m, k = Date.now()) => {
    n = k, a = null, o && (clearTimeout(o), o = null), e(...m);
  };
  return [(...m) => {
    const k = Date.now(), D = k - n;
    D >= r ? i(m, k) : (a = m, o || (o = setTimeout(() => {
      o = null, i(a);
    }, r - D)));
  }, () => a && i(a), (...m) => i(m)];
}
const ht = (e, t, n = 3) => {
  let r = 0;
  const a = to(50, 250);
  return no((o) => {
    if (!o || !u.isNumber(o.loaded))
      return;
    const i = o.loaded, s = o.lengthComputable ? o.total : void 0, c = Math.max(0, s != null ? Math.min(i, s) : i), w = Math.max(0, c - r), m = a(w);
    r = Math.max(r, c);
    const k = {
      loaded: c,
      total: s,
      progress: s ? c / s : void 0,
      bytes: w,
      rate: m || void 0,
      estimated: m && s ? (s - c) / m : void 0,
      event: o,
      lengthComputable: s != null,
      [t ? "download" : "upload"]: !0
    };
    e(k);
  }, n);
}, pn = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, fn = (e, t = u.asap) => (...n) => t(() => e(...n)), ro = _e.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, _e.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(_e.origin),
  _e.navigator && /(msie|trident)/i.test(_e.navigator.userAgent)
) : () => !0, ao = _e.hasStandardBrowserEnv ? (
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
function oo(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function io(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const so = /^https?:(?!\/\/)/i;
function lo(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${mt}`);
}
function uo(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${mt}@`), n = t.indexOf("#"), a = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${mt}`
  );
  return n === -1 ? a : `${a}#${lo(t.slice(n + 1))}`;
}
function mn(e, t) {
  if (typeof e == "string") {
    const n = er(e);
    if (so.test(n))
      throw new L(
        `Invalid URL ${JSON.stringify(uo(n))}: missing "//" after protocol`,
        L.ERR_INVALID_URL,
        t
      );
  }
}
function tr(e, t, n, r) {
  mn(t, r);
  let a = !oo(t);
  return e && (a || n === !1) ? (mn(e, r), io(e, t)) : t;
}
const hn = (e) => e instanceof Re ? { ...e } : e, co = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  )
) : Object.keys(e);
function qe(e, t) {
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
  function r(m, k, D, E) {
    return u.isPlainObject(m) && u.isPlainObject(k) ? u.merge.call({ caseless: E }, m, k) : u.isPlainObject(k) ? u.merge({}, k) : u.isArray(k) ? k.slice() : k;
  }
  function a(m, k, D, E) {
    if (u.isUndefined(k)) {
      if (!u.isUndefined(m))
        return r(void 0, m, D, E);
    } else return r(m, k, D, E);
  }
  function o(m, k) {
    if (!u.isUndefined(k))
      return r(void 0, k);
  }
  function i(m, k) {
    if (u.isUndefined(k)) {
      if (!u.isUndefined(m))
        return r(void 0, m);
    } else return r(void 0, k);
  }
  function s(m) {
    const k = u.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!u.isUndefined(k))
      if (u.isPlainObject(k)) {
        if (u.hasOwnProp(k, m))
          return k[m];
      } else
        return;
    const D = u.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (u.isPlainObject(D) && u.hasOwnProp(D, m))
      return D[m];
  }
  function c(m, k, D) {
    if (u.hasOwnProp(t, D))
      return r(m, k);
    if (u.hasOwnProp(e, D))
      return r(void 0, m);
  }
  const w = {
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
    headers: (m, k, D) => a(hn(m), hn(k), D, !0)
  };
  return u.forEach(co({ ...e, ...t }), function(k) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") return;
    const D = u.hasOwnProp(w, k) ? w[k] : a, E = u.hasOwnProp(e, k) ? e[k] : void 0, C = u.hasOwnProp(t, k) ? t[k] : void 0, y = D(E, C, k);
    u.isUndefined(y) && D !== c || (n[k] = y);
  }), u.hasOwnProp(t, "validateStatus") && u.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (u.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const po = ["content-type", "content-length"];
function fo(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, a]) => {
    po.includes(r.toLowerCase()) && e.set(r, a);
  });
}
const mo = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function nr(e) {
  const t = qe({}, e), n = (D) => u.hasOwnProp(t, D) ? t[D] : void 0, r = n("data");
  let a = n("withXSRFToken");
  const o = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let s = n("headers");
  const c = n("auth"), w = n("baseURL"), m = n("allowAbsoluteUrls"), k = n("url");
  if (t.headers = s = Re.from(s), t.url = Gn(
    tr(w, k, m, t),
    n("params"),
    n("paramsSerializer")
  ), c) {
    const D = u.getSafeProp(c, "username") || "", E = u.getSafeProp(c, "password") || "";
    try {
      s.set(
        "Authorization",
        "Basic " + btoa(D + ":" + (E ? mo(E) : ""))
      );
    } catch (C) {
      throw L.from(C, L.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (u.isFormData(r)) {
    const D = u.getSafeProp(r, "getHeaders");
    _e.hasStandardBrowserEnv || _e.hasStandardBrowserWebWorkerEnv || u.isReactNative(r) ? s.setContentType(void 0) : u.isFunction(D) && fo(s, D.call(r), n("formDataHeaderPolicy"));
  }
  if (_e.hasStandardBrowserEnv && (u.isFunction(a) && (a = a(t)), a === !0 || a == null && ro(t.url))) {
    const E = o && i && ao.read(i);
    E && s.set(o, E);
  }
  return t;
}
const ho = typeof XMLHttpRequest < "u", wo = ho && function(e) {
  return new Promise(function(n, r) {
    const a = nr(e);
    let o = a.data;
    const i = Re.from(a.headers).normalize();
    let { responseType: s, onUploadProgress: c, onDownloadProgress: w } = a, m, k, D, E, C, y;
    function F() {
      E && E(), C && C(), a.cancelToken && a.cancelToken.unsubscribe(m), a.signal && a.signal.removeEventListener("abort", m);
    }
    let v = new XMLHttpRequest();
    v.open(a.method.toUpperCase(), a.url, !0), v.timeout = a.timeout;
    function P(x) {
      if (!v)
        return;
      if (v.status === 0 && (Rt(er(a.url)) || Rt(_e.origin)) !== "file" && !(v.responseURL && v.responseURL.startsWith("file:"))) {
        r(new L("Request aborted", L.ECONNABORTED, e, v)), F(), v = null;
        return;
      }
      try {
        x ? y && y(x) : C && C();
      } catch (fe) {
        setTimeout(() => {
          throw fe;
        });
      }
      if (!v)
        return;
      const B = Re.from(
        "getAllResponseHeaders" in v && v.getAllResponseHeaders()
      ), J = {
        data: !s || s === "text" || s === "json" ? v.responseText : v.response,
        status: v.status,
        statusText: v.statusText,
        headers: B,
        config: e,
        request: v
      };
      Zn(
        function(be) {
          n(be), F();
        },
        function(be) {
          r(be), F();
        },
        J
      ), v = null;
    }
    "onloadend" in v ? v.onloadend = P : v.onreadystatechange = function() {
      !v || v.readyState !== 4 || v.status === 0 && !(v.responseURL && v.responseURL.startsWith("file:")) || setTimeout(P);
    }, v.onabort = function() {
      v && (r(new L("Request aborted", L.ECONNABORTED, e, v)), F(), v = null);
    }, v.onerror = function(B) {
      const te = B && B.message ? B.message : "Network Error", J = new L(te, L.ERR_NETWORK, e, v);
      J.event = B || null, r(J), F(), v = null;
    }, v.ontimeout = function() {
      let B = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded";
      const te = a.transitional || Jt;
      a.timeoutErrorMessage && (B = a.timeoutErrorMessage), r(
        new L(
          B,
          te.clarifyTimeoutError ? L.ETIMEDOUT : L.ECONNABORTED,
          e,
          v
        )
      ), F(), v = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in v && u.forEach(In(i), function(B, te) {
      v.setRequestHeader(te, B);
    }), u.isUndefined(a.withCredentials) || (v.withCredentials = !!a.withCredentials), s && s !== "json" && (v.responseType = a.responseType), w && ([D, C, y] = ht(
      w,
      !0
    ), v.addEventListener("progress", D)), c && v.upload && ([k, E] = ht(c), v.upload.addEventListener("progress", k), v.upload.addEventListener("loadend", E)), (a.cancelToken || a.signal) && (m = (x) => {
      v && (r(!x || x.type ? new st(null, e, v) : x), v.abort(), F(), v = null);
    }, a.cancelToken && a.cancelToken.subscribe(m), a.signal && (a.signal.aborted ? m() : a.signal.addEventListener("abort", m)));
    const T = Rt(a.url);
    if (T && !_e.protocols.includes(T)) {
      r(
        new L(
          "Unsupported protocol " + T + ":",
          L.ERR_BAD_REQUEST,
          e
        )
      ), F();
      return;
    }
    v.send(o || null);
  });
}, go = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const a = function(c) {
    if (!r) {
      r = !0, i();
      const w = c instanceof Error ? c : this.reason;
      n.abort(
        w instanceof L ? w : new st(w instanceof Error ? w.message : w)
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
}, yo = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, a;
  for (; r < n; )
    a = r + t, yield e.slice(r, a), r = a;
}, bo = async function* (e, t) {
  for await (const n of vo(e))
    yield* yo(n, t);
}, vo = async function* (e) {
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
}, wn = (e, t, n, r) => {
  const a = bo(e, t);
  let o = 0, i, s = (c) => {
    i || (i = !0, r && r(c));
  };
  return new ReadableStream(
    {
      async pull(c) {
        try {
          const { done: w, value: m } = await a.next();
          if (w) {
            s(), c.close();
            return;
          }
          let k = m.byteLength;
          if (n) {
            let D = o += k;
            n(D);
          }
          c.enqueue(new Uint8Array(m));
        } catch (w) {
          throw s(w), w;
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
}, gn = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, rr = (e, t, n) => t + 2 < n && gn(e.charCodeAt(t + 1)) && gn(e.charCodeAt(t + 2)), yn = (e) => e <= 57 ? e - 48 : (e & 223) - 55, ko = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, _o = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Eo = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, So = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, Oo = (e) => {
  const t = e.length;
  let n = 0, r = 0, a = !1;
  for (let o = 0; o < t; o++) {
    let i = e.charCodeAt(o);
    if (i === 37 && rr(e, o, t) && (i = yn(e.charCodeAt(o + 1)) * 16 + yn(e.charCodeAt(o + 2)), o += 2), !_o(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!ko(i) || r > 0) {
        a = !0;
        continue;
      }
      n++;
    }
  }
  return a || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? So(e) : Eo(n);
}, Do = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), a = e.slice(n + 1);
  if (/;base64/i.test(r))
    return t(a);
  let i = 0;
  for (let s = 0, c = a.length; s < c; s++) {
    const w = a.charCodeAt(s);
    if (w === 37 && rr(a, s, c))
      i += 1, s += 2;
    else if (w < 128)
      i += 1;
    else if (w < 2048)
      i += 2;
    else if (w >= 55296 && w <= 56319 && s + 1 < c) {
      const m = a.charCodeAt(s + 1);
      m >= 56320 && m <= 57343 ? (i += 4, s++) : i += 3;
    } else
      i += 3;
  }
  return i;
};
function Ro(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return Do(
    t === -1 ? e : e.slice(0, t),
    Oo
  );
}
const Kt = "1.20.0", bn = 64 * 1024, xo = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: lt } = u, Co = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), vn = (e) => {
  if (!u.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, kn = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Po = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, To = (e) => {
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
  const { fetch: a, Request: o, Response: i } = e, s = a ? lt(a) : typeof fetch == "function", c = lt(o), w = lt(i);
  if (!s)
    return !1;
  const m = s && lt(n), k = s && (typeof r == "function" ? /* @__PURE__ */ ((v) => (P) => v.encode(P))(new r()) : async (v) => new Uint8Array(await new o(v).arrayBuffer())), D = c && m && kn(() => {
    let v = !1;
    const P = new o(_e.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return v = !0, "half";
      }
    }), T = P.headers.has("Content-Type");
    return P.body != null && P.body.cancel(), v && !T;
  }), E = w && m && kn(() => u.isReadableStream(new i("").body)), C = {
    stream: E && ((v) => v.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((v) => {
    !C[v] && (C[v] = (P, T) => {
      let x = P && P[v];
      if (x)
        return x.call(P);
      throw new L(
        `Response type '${v}' is not supported`,
        L.ERR_NOT_SUPPORT,
        T
      );
    });
  });
  const y = async (v) => {
    if (v == null)
      return 0;
    if (u.isBlob(v))
      return v.size;
    if (u.isSpecCompliantForm(v))
      return (await new o(_e.origin, {
        method: "POST",
        body: v
      }).arrayBuffer()).byteLength;
    if (u.isArrayBufferView(v) || u.isArrayBuffer(v))
      return v.byteLength;
    if (u.isURLSearchParams(v) && (v = v + ""), u.isString(v))
      return (await k(v)).byteLength;
  }, F = async (v, P) => {
    const T = u.toFiniteNumber(v.getContentLength());
    return T ?? y(P);
  };
  return async (v) => {
    let {
      url: P,
      method: T,
      data: x,
      signal: B,
      cancelToken: te,
      timeout: J,
      onDownloadProgress: fe,
      onUploadProgress: be,
      responseType: ie,
      headers: $,
      withCredentials: ue = "same-origin",
      fetchOptions: se,
      maxContentLength: z,
      maxBodyLength: R,
      maxRedirects: M
    } = nr(v);
    const Q = u.isNumber(z) && z > -1, le = u.isNumber(R) && R > -1, de = (G) => u.hasOwnProp(v, G) ? v[G] : void 0;
    let me = a || fetch;
    ie = ie ? (ie + "").toLowerCase() : "text";
    let Ee = go(
      [B, te && te.toAbortSignal()],
      J
    ), V = null;
    const re = Ee && Ee.unsubscribe && (() => {
      Ee.unsubscribe();
    });
    let ke, Te = null;
    const xe = () => new L(
      "Request body larger than maxBodyLength limit",
      L.ERR_BAD_REQUEST,
      v,
      V
    );
    try {
      let G;
      const q = de("auth");
      if (q) {
        const j = u.getSafeProp(q, "username") || "", ne = u.getSafeProp(q, "password") || "";
        G = {
          username: j,
          password: ne
        };
      }
      if (Po(P)) {
        const j = new URL(P, _e.origin);
        if (!G && (j.username || j.password)) {
          const ne = vn(j.username), he = vn(j.password);
          G = {
            username: ne,
            password: he
          };
        }
        (j.username || j.password) && (j.username = "", j.password = "", P = j.href);
      }
      if (G && ($.delete("authorization"), $.set(
        "Authorization",
        "Basic " + btoa(Co((G.username || "") + ":" + (G.password || "")))
      )), Q && typeof P == "string" && P.startsWith("data:") && Ro(P) > z)
        throw new L(
          "maxContentLength size of " + z + " exceeded",
          L.ERR_BAD_RESPONSE,
          v,
          V
        );
      if (le && T !== "get" && T !== "head") {
        const j = await y(x);
        if (typeof j == "number" && isFinite(j) && (ke = j, j > R))
          throw xe();
      }
      const g = le && (u.isReadableStream(x) || u.isStream(x)), p = (j, ne, he) => wn(
        j,
        bn,
        (ve) => {
          if (le && ve > R)
            throw Te = xe();
          ne && ne(ve);
        },
        he
      );
      if (D && T !== "get" && T !== "head" && (be || g)) {
        if (ke = ke ?? await F($, x), ke !== 0 || g) {
          let j = new o(P, {
            method: "POST",
            body: x,
            duplex: "half"
          }), ne;
          if (u.isFormData(x) && (ne = j.headers.get("content-type")) && $.setContentType(ne), j.body) {
            const [he, ve] = be && pn(
              ke,
              ht(fn(be))
            ) || [];
            x = p(j.body, he, ve);
          }
        }
      } else if (g && !c && m && T !== "get" && T !== "head")
        x = p(x);
      else if (g && c && !D && T !== "get" && T !== "head")
        throw new L(
          "Stream request bodies are not supported by the current fetch implementation",
          L.ERR_NOT_SUPPORT,
          v,
          V
        );
      u.isString(ue) || (ue = ue ? "include" : "omit");
      const d = c && "credentials" in o.prototype;
      if (u.isFormData(x)) {
        const j = $.getContentType();
        j && /^multipart\/form-data/i.test(j) && !/boundary=/i.test(j) && $.delete("content-type");
      }
      $.set("User-Agent", "axios/" + Kt, !1);
      const f = se == null ? se : Object.assign(/* @__PURE__ */ Object.create(null), se);
      f && (delete f.body, delete f.headers, delete f.method, delete f.signal, delete f.duplex, delete f.credentials);
      const S = Object.assign(/* @__PURE__ */ Object.create(null), f, {
        signal: Ee,
        method: T.toUpperCase(),
        headers: In($.normalize()),
        body: x,
        duplex: "half",
        credentials: d ? ue : void 0
      });
      c && (u.forEach(xo, (j, ne) => {
        S[ne] === void 0 && (S[ne] = j);
      }), S.signal === void 0 && (S.signal = null), S.body === void 0 && (S.body = null)), M === 0 && (S.redirect = "manual", f && (f.redirect = "manual")), V = c && new o(P, S);
      let N = await (c ? me(V, f) : me(P, S));
      const U = Re.from(N.headers);
      if (Q) {
        const j = u.toFiniteNumber(U.getContentLength());
        if (j != null && j > z)
          throw new L(
            "maxContentLength size of " + z + " exceeded",
            L.ERR_BAD_RESPONSE,
            v,
            V
          );
      }
      const Y = E && (ie === "stream" || ie === "response");
      if (E && N.body && (fe || Q || Y && re)) {
        const j = {};
        ["status", "statusText", "headers"].forEach((Qe) => {
          j[Qe] = N[Qe];
        });
        const ne = u.toFiniteNumber(U.getContentLength()), [he, ve] = fe && pn(
          ne,
          ht(fn(fe), !0)
        ) || [];
        let we = 0;
        const dr = (Qe) => {
          if (Q && (we = Qe, we > z))
            throw new L(
              "maxContentLength size of " + z + " exceeded",
              L.ERR_BAD_RESPONSE,
              v,
              V
            );
          he && he(Qe);
        };
        N = new i(
          wn(N.body, bn, dr, () => {
            ve && ve(), re && re();
          }),
          j
        );
      }
      ie = ie || "text";
      let O = await C[u.findKey(C, ie) || "text"](
        N,
        v
      );
      if (Q && !E && !Y) {
        let j;
        if (O != null && (typeof O.byteLength == "number" ? j = O.byteLength : typeof O.size == "number" ? j = O.size : typeof O == "string" && (j = typeof r == "function" ? new r().encode(O).byteLength : O.length)), typeof j == "number" && j > z)
          throw new L(
            "maxContentLength size of " + z + " exceeded",
            L.ERR_BAD_RESPONSE,
            v,
            V
          );
      }
      return !Y && re && re(), await new Promise((j, ne) => {
        Zn(j, ne, {
          data: O,
          headers: Re.from(N.headers),
          status: N.status,
          statusText: N.statusText,
          config: v,
          request: V
        });
      });
    } catch (G) {
      if (re && re(), Ee && Ee.aborted && Ee.reason instanceof L) {
        const q = Ee.reason;
        throw q.config = v, V && (q.request = V), G !== q && Object.defineProperty(q, "cause", {
          __proto__: null,
          value: G,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), q;
      }
      if (Te)
        throw V && !Te.request && (Te.request = V), Te;
      if (G instanceof L)
        throw V && !G.request && (G.request = V), G;
      if (G && G.name === "TypeError" && /Load failed|fetch/i.test(G.message)) {
        const q = new L(
          "Network Error",
          L.ERR_NETWORK,
          v,
          V,
          G && G.response
        );
        throw Object.defineProperty(q, "cause", {
          __proto__: null,
          value: G.cause || G,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), q;
      }
      throw L.from(G, G && G.code, v, V, G && G.response);
    }
  };
}, $o = /* @__PURE__ */ new Map(), ar = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: a } = t, o = [r, a, n];
  let i = o.length, s = i, c, w, m = $o;
  for (; s--; )
    c = o[s], w = m.get(c), w === void 0 && m.set(c, w = s ? /* @__PURE__ */ new Map() : To(t)), m = w;
  return w;
};
ar();
const Xt = {
  http: Ma,
  xhr: wo,
  fetch: {
    get: ar
  }
};
u.forEach(Xt, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const _n = (e) => `- ${e}`, Ao = (e) => u.isFunction(e) || e === null || e === !1;
function Lo(e, t) {
  e = u.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, a;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let s;
    if (a = r, !Ao(r) && (a = Xt[(s = String(r)).toLowerCase()], a === void 0))
      throw new L(`Unknown adapter '${s}'`);
    if (a && (u.isFunction(a) || (a = a.get(t))))
      break;
    o[s || "#" + i] = a;
  }
  if (!a) {
    const i = Object.entries(o).map(
      ([c, w]) => `adapter ${c} ` + (w === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let s = n ? i.length > 1 ? `since :
` + i.map(_n).join(`
`) : " " + _n(i[0]) : "as no adapter specified";
    throw new L(
      "There is no suitable adapter to dispatch the request " + s,
      L.ERR_NOT_SUPPORT
    );
  }
  return a;
}
const or = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Lo,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Xt
};
function xt(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new st(null, e);
}
function Ct(e) {
  const t = u.toSafeFlatObject(e);
  return xt(t), t.headers = Re.from(u.getSafeProp(t, "headers")), t.data = Dt.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), or.getAdapter(t.adapter || it.adapter, t)(t).then(
    function(a) {
      xt(t), t.response = a;
      try {
        a.data = Dt.call(t, t.transformResponse, a);
      } finally {
        delete t.response;
      }
      return a.headers = Re.from(a.headers), a;
    },
    function(a) {
      if (!Xn(a) && (xt(t), a && a.response)) {
        t.response = a.response;
        try {
          a.response.data = Dt.call(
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
const vt = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  vt[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const En = {};
vt.transitional = function(t, n, r) {
  function a(o, i) {
    return "[Axios v" + Kt + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, s) => {
    if (t === !1)
      throw new L(
        a(i, " has been removed" + (n ? " in " + n : "")),
        L.ERR_DEPRECATED
      );
    return n && !En[i] && (En[i] = !0, console.warn(
      a(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, s) : !0;
  };
};
vt.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function No(e, t, n) {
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
const pt = {
  assertOptions: No,
  validators: vt
}, Oe = pt.validators;
let Me = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new un(),
      response: new un()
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
`, s + 1), w = c === -1 ? "" : i.slice(c + 1);
            String(r.stack).endsWith(w) || (r.stack += `
` + i);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = qe(this.defaults, n);
    const { transitional: r, paramsSerializer: a, headers: o } = n;
    r !== void 0 && pt.assertOptions(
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
    } : pt.assertOptions(
      a,
      {
        encode: Oe.function,
        serialize: Oe.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), pt.assertOptions(
      n,
      {
        baseUrl: Oe.spelling("baseURL"),
        withXsrfToken: Oe.spelling("withXSRFToken")
      },
      !0
    ), n.method = (u.getSafeProp(n, "method") || u.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = o && u.merge(o.common, o[n.method]);
    o && u.forEach(Kn.concat("common"), (C) => {
      delete o[C];
    }), n.headers = Re.concat(i, o);
    const s = [];
    let c = !0;
    this.interceptors.request.forEach(function(y) {
      if (typeof y.runWhen == "function" && y.runWhen(n) === !1)
        return;
      c = c && y.synchronous;
      const F = n.transitional || Jt;
      F && F.legacyInterceptorReqResOrdering ? s.unshift(y.fulfilled, y.rejected) : s.push(y.fulfilled, y.rejected);
    });
    const w = [];
    this.interceptors.response.forEach(function(y) {
      w.push(y.fulfilled, y.rejected);
    });
    let m, k = 0, D;
    if (!c) {
      const C = [Ct.bind(this), void 0];
      for (C.unshift(...s), C.push(...w), D = C.length, m = Promise.resolve(n); k < D; )
        m = m.then(C[k++], C[k++]);
      return m;
    }
    D = s.length;
    let E = n;
    for (; k < D; ) {
      const C = s[k++], y = s[k++];
      try {
        E = C ? C(E) : E;
      } catch (F) {
        if (!y) {
          m = Promise.reject(F);
          break;
        }
        try {
          const v = y.call(this, F);
          u.isThenable(v) && (m = Promise.resolve(v).then(
            () => Ct.call(this, E)
          ));
        } catch (v) {
          m = Promise.reject(v);
        }
        break;
      }
    }
    if (!m)
      try {
        m = Ct.call(this, E);
      } catch (C) {
        m = Promise.reject(C);
      }
    for (k = 0, D = w.length; k < D; )
      m = m.then(w[k++], w[k++]);
    return m;
  }
  getUri(t) {
    t = qe(this.defaults, t);
    const n = tr(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Gn(n, t.params, t.paramsSerializer);
  }
};
u.forEach(["delete", "get", "head", "options"], function(t) {
  Me.prototype[t] = function(n, r) {
    return this.request(
      qe(r || {}, {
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
        qe(s || {}, {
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
  Me.prototype[t] = n(), t !== "query" && (Me.prototype[t + "Form"] = n(!0));
});
let jo = class ir {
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
      token: new ir(function(a) {
        t = a;
      }),
      cancel: t
    };
  }
};
function Fo(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Mo(e) {
  return u.isObject(e) && e.isAxiosError === !0;
}
const ft = {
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
Object.entries(ft).forEach(([e, t]) => {
  ft[t] === void 0 && (ft[t] = e);
});
function sr(e) {
  const t = new Me(e), n = Tn(Me.prototype.request, t);
  return u.extend(n, Me.prototype, t, { allOwnKeys: !0 }), u.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(a) {
    return sr(qe(e, a));
  }, n;
}
const ye = sr(it);
ye.Axios = Me;
ye.CanceledError = st;
ye.CancelToken = jo;
ye.isCancel = Xn;
ye.VERSION = Kt;
ye.toFormData = bt;
ye.AxiosError = L;
ye.Cancel = ye.CanceledError;
ye.all = function(t) {
  return Promise.all(t);
};
ye.spread = Fo;
ye.isAxiosError = Mo;
ye.mergeConfig = qe;
ye.AxiosHeaders = Re;
ye.formToJSON = (e) => Qn(u.isHTMLForm(e) ? new FormData(e) : e);
ye.getAdapter = or.getAdapter;
ye.HttpStatusCode = ft;
ye.default = ye;
const {
  Axios: Rd,
  AxiosError: xd,
  CanceledError: Cd,
  isCancel: Pd,
  CancelToken: Td,
  VERSION: $d,
  all: Ad,
  Cancel: Ld,
  isAxiosError: Nd,
  spread: jd,
  toFormData: Fd,
  AxiosHeaders: Md,
  HttpStatusCode: Ud,
  formToJSON: Bd,
  getAdapter: qd,
  mergeConfig: Id,
  create: zd
} = ye, kt = ye.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Sn() {
  const e = "csrftoken=", n = decodeURIComponent(document.cookie).split(";");
  for (let r of n)
    if (r = r.trim(), r.indexOf(e) === 0)
      return r.substring(e.length);
  return "";
}
kt.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
kt.interceptors.response.use(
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
function On(e, t = {}) {
  const n = jt(e), r = ee(null), a = ee(null), o = ee(!0), i = kt.get(n, {
    headers: t
  }).then((s) => (a.value = s.data, o.value = !1, { loading: o, backendError: r, responseData: a })).catch((s) => (r.value = s, o.value = !1, { loading: o, backendError: r, responseData: a }));
  return {
    loading: o,
    backendError: r,
    responseData: a,
    then: (s, c) => i.then(s, c)
  };
}
function qt(e, t, n = {}) {
  const r = jt(e), a = ee(null), o = ee(null), i = ee(!0), s = kt.post(r, jt(t), {
    headers: n
  }).then((c) => (o.value = c.data, i.value = !1, { loading: i, backendError: a, responseData: o })).catch((c) => (a.value = c, i.value = !1, { loading: i, backendError: a, responseData: o }));
  return {
    loading: i,
    backendError: a,
    responseData: o,
    then: (c, w) => s.then(c, w)
  };
}
const He = {
  async wspost(e, t, n = {}) {
    const r = {
      Authorization: "Bearer " + window.service_token
    }, { loading: a, backendError: o, responseData: i } = await qt(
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
    }, { loading: r, backendError: a, responseData: o } = await On(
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
      "X-CSRFToken": Sn(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: a, backendError: o, responseData: i } = await qt(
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
      "X-CSRFToken": Sn(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: r, backendError: a, responseData: o } = await On(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...n, ...t }
    );
    if (a.value)
      throw new Error(a.value);
    return { loading: r, responseData: o };
  }
}, Uo = {
  async getOperationplanDetails(e) {
    return He.get("operationplan/?reference=" + encodeURIComponent(e.reference), {});
  },
  async getOperationplanDetailsBatch(e) {
    const t = e.map((n) => "reference=" + encodeURIComponent(n)).join("&");
    return He.get("operationplan/?" + t, {});
  },
  async postToEngine(e) {
    const t = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: n } = await qt(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      t
    );
    if (n.value)
      throw new Error(n.value);
  },
  async postOperationplanDetails(e) {
    return He.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return He.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const t = new URLSearchParams(e).toString(), n = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + t;
    return He.get(n.startsWith("/") ? n.substring(1) : n, {});
  },
  async getCalendarData(e) {
    return He.get(e, {});
  }
};
function Pt(e, t) {
  const n = { key: e, fallback: t };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: n })), n.value;
}
function Tt(e) {
  document.dispatchEvent(new CustomEvent("preferences:set", { detail: { patch: e } }));
}
const Bo = 864e5;
function _t() {
  return typeof window < "u" ? window.moment : void 0;
}
function Je(e) {
  const t = _t();
  if (!t) return null;
  const n = t(e);
  return typeof n.locale == "function" ? n.locale("en") : n;
}
function wt(e) {
  return String(e).padStart(2, "0");
}
function Dn(e) {
  const t = _t();
  return t ? t(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${wt(e.getMonth() + 1)}-${wt(e.getDate())} 00:00:00`;
}
function $t(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t;
}
function Ne(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function At(e) {
  return `${e.getFullYear()}-${wt(e.getMonth() + 1)}-${wt(e.getDate())}`;
}
const qo = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function Io(e, t, n) {
  const r = qo[e] || { days: 1 }, a = new Date(t), o = a.getFullYear() + n * (r.years || 0), i = a.getMonth() + n * (r.months || 0), s = a.getDate() + n * (r.days || 0);
  if (a.setFullYear(o, i, s), e === "calendarmonth") {
    const c = new Date(o, i + 1, 1);
    if (c.getTime() <= a.getTime())
      return new Date(c - Bo);
  }
  return a;
}
function zo(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = new Date(t, n, 1), a = 1 - r.getDay(), o = a > 0 ? 7 - a : -a, i = new Date(r);
  o > 0 && i.setDate(-o + 1);
  const s = new Date(i);
  return s.setDate(s.getDate() + 42), { start: i, end: s };
}
function Ho(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate(), a = e.getDay(), o = new Date(t, n, r - a), i = new Date(t, n, r - a + 7);
  return { start: o, end: i };
}
function Wo(e) {
  const t = e.getFullYear(), n = e.getMonth(), r = e.getDate();
  return { start: new Date(t, n, r), end: new Date(t, n, r + 1) };
}
function Vo(e, t) {
  return e === "calendarmonth" ? zo(t) : e === "calendarweek" ? Ho(t) : Wo(t);
}
function Lt(e, t) {
  const n = new Array(t), r = new Date(e);
  r.setHours(12);
  let a = 0;
  for (; a < t; )
    n[a++] = new Date(r), r.setDate(r.getDate() + 1);
  return n;
}
function Go(e) {
  const t = new Date(e.getFullYear(), 0, 1).getDay(), n = new Date(e.getFullYear(), 0, (t <= 4 ? 5 : 12) - t), a = new Date(e.getFullYear(), e.getMonth(), e.getDate() + (4 - e.getDay())) - n;
  return 1 + Math.round(a / 6048e5);
}
function Yo(e) {
  const t = e.start, n = t.getDate(), r = (t.getMonth() + (n !== 1 ? 1 : 0)) % 12, a = t.getFullYear() + (n !== 1 && r === 0 ? 1 : 0), o = new Date(a, r, 1), i = Je(o);
  return i ? i.format("MMMM YYYY") : o.toDateString();
}
function Jo(e) {
  const t = new Date(e), n = new Date(t.getFullYear(), 0, 1), r = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (4 - t.getDay()));
  return 1 + Math.round((r - n) / 6048e5);
}
function Qo(e) {
  const t = Je(e.start);
  return `${t ? t.format("MMMM YYYY") : e.start.toDateString()}, Week ${Jo(e.start)}`;
}
function Ko(e) {
  const t = Je(e.start);
  return t ? t.format("MMMM DD, YYYY") : e.start.toDateString();
}
function Xo(e, t) {
  return e === "calendarmonth" ? Yo(t) : e === "calendarweek" ? Qo(t) : Ko(t);
}
function Zo(e) {
  const t = Je(e);
  return t ? t.format("ddd") : e.toDateString().slice(0, 3);
}
function ei(e) {
  const t = Je(e);
  return t ? t.format("D") : String(e.getDate());
}
function ti(e) {
  const t = Je(e);
  return t ? t.format("ddd D") : e.toDateString();
}
function lr(e) {
  if (!e) return "";
  const t = _t();
  return t ? t(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function ni(e) {
  if (!e) return "";
  const t = _t();
  if (!t) return new Date(e).toLocaleString();
  const n = t(e);
  return n.year() > 1971 ? n.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function It(e, t = 6) {
  if (e == null || e === "") return "";
  const n = typeof window < "u" ? window.grid : void 0;
  if (n && typeof n.formatNumber == "function") return n.formatNumber(e, t);
  const r = Number(e);
  return Number.isNaN(r) ? String(e) : String(r);
}
function ri(e) {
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
function Ie(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function gt(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function ai(e, t) {
  const n = Ie(e);
  if (!n) return !1;
  const r = new Date(n);
  return t instanceof Date ? Ne(r, t) : Ne(r, t.date);
}
function oi(e, t) {
  let n = gt(e);
  if (!n) return !1;
  n = new Date(n);
  const r = Ie(e);
  return r && n > new Date(r) && (n = new Date(n - 1)), t instanceof Date ? Ne(n, t) : Ne(n, t.date);
}
function ii(e, t, n) {
  const r = t instanceof Date ? t : t.date, a = Ie(e), o = gt(e), i = () => {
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
function si(e, t) {
  const n = Ie(e) ? new Date(Ie(e)) : null, r = gt(e) ? new Date(gt(e)) : null, a = t.start, o = t.end;
  return !((r || n) <= a || (n || r) >= o);
}
function li(e, t) {
  const n = Ie(e), r = Ie(t);
  return (n ? new Date(n).getTime() : 0) - (r ? new Date(r).getTime() : 0);
}
const di = ["value"], ui = ["value"], ci = ["value"], pi = ["value"], fi = { key: 1 }, Pe = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = ee(void 0), r = Z(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__" + t.field) ? "operationplan__" + t.field : t.field
    ), a = Z(() => !!t.opplan.selected), o = Z(
      () => !!(t.opplan.__dirty && t.opplan.__dirty[r.value])
    ), i = Z(() => t.opplan[r.value]), s = Z(() => t.kind !== "remark" ? !0 : !!(i.value || t.editable && a.value)), c = Z(() => t.kind === "quantity" ? It(i.value !== void 0 ? i.value : 0) : t.kind === "datetime" ? ni(i.value) : lr(i.value));
    function w(D) {
      return String(D).padStart(2, "0");
    }
    function m(D) {
      if (!D) return "";
      const E = new Date(D);
      if (Number.isNaN(E.getTime())) return "";
      const C = `${E.getFullYear()}-${w(E.getMonth() + 1)}-${w(E.getDate())}`;
      return t.kind === "date" ? C : `${C}T${w(E.getHours())}:${w(E.getMinutes())}`;
    }
    function k(D) {
      t.changeCard(t.opplan, r.value, n.value, D);
    }
    return (D, E) => s.value ? (h(), b("p", {
      key: 0,
      class: ge({ dirty: o.value })
    }, [
      e.editable && a.value ? (h(), b(oe, { key: 0 }, [
        e.kind === "quantity" ? (h(), b("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: i.value,
          onFocus: E[0] || (E[0] = (C) => n.value = i.value),
          onChange: E[1] || (E[1] = (C) => k(C.target.value))
        }, null, 40, di)) : e.kind === "date" ? (h(), b("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: m(i.value),
          onFocus: E[2] || (E[2] = (C) => n.value = i.value),
          onChange: E[3] || (E[3] = (C) => k(C.target.value))
        }, null, 40, ui)) : e.kind === "datetime" ? (h(), b("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: m(i.value),
          onFocus: E[4] || (E[4] = (C) => n.value = i.value),
          onChange: E[5] || (E[5] = (C) => k(C.target.value))
        }, null, 40, ci)) : (h(), b("input", {
          key: 3,
          class: "form-control",
          value: i.value,
          onFocus: E[6] || (E[6] = (C) => n.value = i.value),
          onChange: E[7] || (E[7] = (C) => k(C.target.value))
        }, null, 40, pi))
      ], 64)) : (h(), b("span", fi, A(c.value), 1))
    ], 2)) : H("", !0);
  }
}, mi = ["data-reference", "draggable"], hi = { key: 0 }, wi = {
  key: 0,
  class: "badge bg-danger float-end"
}, gi = {
  key: 1,
  class: "fa fa-step-backward"
}, yi = ["title"], bi = {
  key: 2,
  class: "fa fa-step-forward"
}, vi = {
  key: 4,
  class: "btn-group",
  role: "group"
}, ki = ["title", "onClick"], _i = ["title", "onClick"], Ei = ["href"], Si = { key: 0 }, Oi = ["href"], Di = ["href"], Ri = { key: 1 }, xi = {
  key: 0,
  class: "badge bg-danger float-end"
}, Ci = {
  key: 1,
  class: "fa fa-step-backward"
}, Pi = ["title"], Ti = {
  key: 2,
  class: "fa fa-step-forward"
}, $i = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Ai = ["title", "onClick"], Li = ["title", "onClick"], Ni = ["href"], ji = { key: 0 }, Fi = ["href"], Mi = ["href"], Ui = { key: 2 }, Bi = {
  key: 0,
  class: "badge bg-danger float-end"
}, qi = {
  key: 1,
  class: "fa fa-step-backward"
}, Ii = ["title"], zi = {
  key: 2,
  class: "fa fa-step-forward"
}, Hi = {
  key: 4,
  class: "btn-group",
  role: "group"
}, Wi = ["title", "onClick"], Vi = ["title", "onClick"], Gi = { key: 0 }, Yi = ["href"], Ji = { key: 1 }, Qi = ["href"], Ki = { key: 2 }, Xi = {
  key: 3,
  "data-no-drag": ""
}, Zi = ["title"], es = ["href"], ts = { key: 0 }, ns = {
  key: 4,
  "data-no-drag": ""
}, rs = ["title"], as = { key: 0 }, os = ["href"], is = { key: 1 }, ss = ["href"], Nt = {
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
    const t = e, n = ["proposed", "approved", "confirmed", "completed", "closed"], r = Z(() => t.opplan.type || t.opplan.operationplan__type), a = Z(
      () => Object.prototype.hasOwnProperty.call(t.opplan, "operationplan__status")
    ), o = Z(() => t.editable && !!t.opplan.selected);
    function i(C) {
      return I(C);
    }
    function s(C, y) {
      return ai(C, y);
    }
    function c(C, y) {
      return oi(C, y);
    }
    function w(C) {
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
    const m = Z(() => w(t.opplan.status || t.opplan.operationplan__status));
    function k(C) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(C) : encodeURIComponent(C ?? "");
    }
    function D(C, y) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${C}/${k(y)}/`;
    }
    function E(C, y, F) {
      t.changeCard(t.opplan, C, y, F);
    }
    return (C, y) => (h(), b("div", {
      class: ge(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: We({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      r.value === "PO" ? (h(), b("div", hi, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (h(), b("span", wi, A(i("unsaved")), 1)) : H("", !0),
          s(e.opplan, e.dt) ? (h(), b("i", gi)) : H("", !0),
          y[11] || (y[11] = W("  ", -1)),
          l("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Purchase Order")
          }, null, 8, yi),
          y[12] || (y[12] = W("  ", -1)),
          l("strong", null, A(e.opplan.operationplan__reference || e.opplan.reference), 1),
          y[13] || (y[13] = W("  ", -1)),
          c(e.opplan, e.dt) ? (h(), b("i", bi)) : H("", !0),
          y[14] || (y[14] = W("  ", -1)),
          o.value ? H("", !0) : (h(), b("i", {
            key: 3,
            class: ge(m.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (h(), b("span", vi, [
            (h(), b(oe, null, Se(n, (F) => (h(), b(oe, { key: F }, [
              a.value ? (h(), b("button", {
                key: 1,
                type: "button",
                class: ge(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(F),
                onClick: pe((v) => E("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ge(w(F))
                }, null, 2)
              ], 10, _i)) : (h(), b("button", {
                key: 0,
                type: "button",
                class: ge(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: i(F),
                onClick: pe((v) => E("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ge(w(F))
                }, null, 2)
              ], 10, ki))
            ], 64))), 64))
          ])) : H("", !0)
        ]),
        l("p", null, [
          W(A(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: D("item", e.opplan.item__name || e.opplan.item),
            onClick: y[0] || (y[0] = pe(() => {
            }, ["stop"]))
          }, [...y[15] || (y[15] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ei)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (h(), b("p", Si, A(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : H("", !0),
        l("p", null, [
          W(A(e.opplan.location) + "  ", 1),
          l("a", {
            href: D("location", e.opplan.location),
            onClick: y[1] || (y[1] = pe(() => {
            }, ["stop"]))
          }, [...y[16] || (y[16] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Oi)
        ]),
        l("p", null, [
          W(A(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          l("a", {
            href: D("supplier", e.opplan.supplier),
            onClick: y[2] || (y[2] = pe(() => {
            }, ["stop"]))
          }, [...y[17] || (y[17] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Di)
        ]),
        De(Pe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "DO" ? (h(), b("div", Ri, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (h(), b("span", xi, A(i("unsaved")), 1)) : H("", !0),
          s(e.opplan, e.dt) ? (h(), b("i", Ci)) : H("", !0),
          y[18] || (y[18] = W("  ", -1)),
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Distribution Order")
          }, null, 8, Pi),
          y[19] || (y[19] = W("  ", -1)),
          l("strong", null, A(e.opplan.operationplan__reference || e.opplan.reference), 1),
          y[20] || (y[20] = W("  ", -1)),
          c(e.opplan, e.dt) ? (h(), b("i", Ti)) : H("", !0),
          y[21] || (y[21] = W("  ", -1)),
          o.value ? H("", !0) : (h(), b("i", {
            key: 3,
            class: ge(m.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (h(), b("span", $i, [
            (h(), b(oe, null, Se(n, (F) => (h(), b(oe, { key: F }, [
              a.value ? (h(), b("button", {
                key: 1,
                type: "button",
                class: ge(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                title: i(F),
                onClick: pe((v) => E("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ge(w(F))
                }, null, 2)
              ], 10, Li)) : (h(), b("button", {
                key: 0,
                type: "button",
                class: ge(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                title: i(F),
                onClick: pe((v) => E("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ge(w(F))
                }, null, 2)
              ], 10, Ai))
            ], 64))), 64))
          ])) : H("", !0)
        ]),
        l("p", null, [
          W(A(e.opplan.item__name || e.opplan.item) + "  ", 1),
          l("a", {
            href: D("item", e.opplan.item__name || e.opplan.item),
            onClick: y[3] || (y[3] = pe(() => {
            }, ["stop"]))
          }, [...y[22] || (y[22] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Ni)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (h(), b("p", ji, A(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : H("", !0),
        l("p", null, [
          W(A(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          l("a", {
            href: D("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: y[4] || (y[4] = pe(() => {
            }, ["stop"]))
          }, [...y[23] || (y[23] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Fi)
        ]),
        l("p", null, [
          W(A(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          l("a", {
            href: D("location", e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location),
            onClick: y[5] || (y[5] = pe(() => {
            }, ["stop"]))
          }, [...y[24] || (y[24] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Mi)
        ]),
        De(Pe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "MO" || r.value === "WO" ? (h(), b("div", Ui, [
        l("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (h(), b("span", Bi, A(i("unsaved")), 1)) : H("", !0),
          s(e.opplan, e.dt) ? (h(), b("i", qi)) : H("", !0),
          y[25] || (y[25] = W("  ", -1)),
          l("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Manufacturing Order")
          }, null, 8, Ii),
          y[26] || (y[26] = W("  ", -1)),
          l("strong", null, A(e.opplan.operationplan__reference || e.opplan.reference), 1),
          y[27] || (y[27] = W("  ", -1)),
          c(e.opplan, e.dt) ? (h(), b("i", zi)) : H("", !0),
          y[28] || (y[28] = W("  ", -1)),
          o.value ? H("", !0) : (h(), b("i", {
            key: 3,
            class: ge(m.value),
            "aria-hidden": "true"
          }, null, 2)),
          o.value ? (h(), b("span", Hi, [
            (h(), b(oe, null, Se(n, (F) => (h(), b(oe, { key: F }, [
              a.value ? (h(), b("button", {
                key: 1,
                type: "button",
                class: ge(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === F }]),
                title: i(F),
                onClick: pe((v) => E("operationplan__status", e.opplan.operationplan__status, F), ["stop"])
              }, [
                l("i", {
                  class: ge(w(F))
                }, null, 2)
              ], 10, Vi)) : (h(), b("button", {
                key: 0,
                type: "button",
                class: ge(["btn btn-sm btn-primary", { active: e.opplan.status === F }]),
                title: i(F),
                onClick: pe((v) => E("status", e.opplan.status, F), ["stop"])
              }, [
                l("i", {
                  class: ge(w(F))
                }, null, 2)
              ], 10, Wi))
            ], 64))), 64))
          ])) : H("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (h(), b("p", Gi, [
          W(A(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          l("a", {
            href: D("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: y[6] || (y[6] = pe(() => {
            }, ["stop"]))
          }, [...y[29] || (y[29] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Yi)
        ])) : H("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (h(), b("p", Ji, A(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : H("", !0),
        l("p", null, [
          W(A(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          l("a", {
            href: D("operation", e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation),
            onClick: y[7] || (y[7] = pe(() => {
            }, ["stop"]))
          }, [...y[30] || (y[30] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, Qi)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (h(), b("p", Ki, A(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : H("", !0),
        De(Pe, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        De(Pe, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : r.value === "STCK" ? (h(), b("div", Xi, [
        l("p", null, [
          l("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Stock")
          }, null, 8, Zi),
          y[32] || (y[32] = W("  ", -1)),
          l("strong", null, A(e.opplan.item__name) + " @ " + A(e.opplan.location), 1),
          y[33] || (y[33] = W("  ", -1)),
          l("a", {
            href: D("buffer", (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location),
            onClick: y[8] || (y[8] = pe(() => {
            }, ["stop"]))
          }, [...y[31] || (y[31] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, es)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (h(), b("p", ts, A(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : H("", !0),
        l("p", null, A(_(It)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : r.value === "DLVR" ? (h(), b("div", ns, [
        l("p", null, [
          l("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: i("Delivery")
          }, null, 8, rs),
          y[34] || (y[34] = W("  ", -1)),
          l("strong", null, A(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (h(), b("p", as, [
          W(A(e.opplan.item) + "  ", 1),
          l("a", {
            href: D("item", e.opplan.item__name),
            onClick: y[9] || (y[9] = pe(() => {
            }, ["stop"]))
          }, [...y[35] || (y[35] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, os)
        ])) : H("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (h(), b("p", is, A(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : H("", !0),
        l("p", null, [
          W(A(e.opplan.location) + "  ", 1),
          l("a", {
            href: D("location", e.opplan.location),
            onClick: y[10] || (y[10] = pe(() => {
            }, ["stop"]))
          }, [...y[36] || (y[36] = [
            l("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, ss)
        ]),
        l("p", null, A(_(lr)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        l("p", null, A(_(It)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : H("", !0)
    ], 14, mi));
  }
}, ls = {
  key: 0,
  class: "text-center mt-3"
}, ds = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, us = { key: 2 }, cs = { class: "row calendar-navbar" }, ps = { class: "col-auto me-auto ver-align-middle" }, fs = { key: 0 }, ms = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, hs = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, ws = ["onClick"], gs = { class: "col-1 hor-align-right ver-align-middle" }, ys = { class: "calendar-header col-2" }, bs = { class: "badge bg-primary" }, vs = {
  key: 0,
  style: { "font-size": "65%" }
}, ks = { class: "col-1 alignleft ver-align-middle" }, _s = { class: "col-auto ms-auto ver-align-middle" }, Es = { class: "dropdown" }, Ss = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, Os = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, Ds = { key: 0 }, Rs = { class: "table table-bordered table-fixed monthview-datetable" }, xs = {
  class: "calendar-week-column text-center",
  title: "week number"
}, Cs = { class: "table table-bordered table-fixed monthview-datetable" }, Ps = ["data-row"], Ts = ["rowspan"], $s = { class: "calendar-week-column text-center" }, As = ["data-date", "onDrop"], Ls = ["onClick", "onDragstart"], Ns = { key: 1 }, js = { class: "table table-bordered table-fixed weekview-header" }, Fs = { class: "table table-bordered table-fixed" }, Ms = ["data-row"], Us = { key: 0 }, Bs = ["data-date", "onDrop"], qs = ["onClick", "onDragstart"], Is = { key: 2 }, zs = { class: "table table-bordered table-fixed" }, Hs = ["data-row"], Ws = { key: 0 }, Vs = ["data-date"], Gs = ["onClick"], Ys = {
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
    const t = e, n = Z(() => "calendar" + t.calendarMode), r = ee(!0), a = ee(null), o = ee([]), i = ee(0), s = ee(null), c = ee(ue()), w = ee(!0), m = ee({}), k = Z(() => Object.keys(m.value).length > 0), D = typeof window < "u" && window.preferences || {}, E = ee(D.grouping ?? Pt("grouping", null) ?? null), C = ee(D.groupingdir || Pt("groupingdir", "asc") || "asc"), y = ee(
      D.calendarmode || Pt("calendarmode", null) || t.defaultCalendarmode || "duration"
    ), F = Z(() => ({
      start: I("View start events"),
      end: I("View end events"),
      start_end: I("View start and end events"),
      duration: I("View full duration")
    }));
    function v() {
      if (t.anchorDate) {
        const g = new Date(t.anchorDate);
        if (!Number.isNaN(g.getTime())) return $t(g);
      }
      if (typeof window < "u" && window.currentdate) {
        const g = new Date(window.currentdate);
        if (!Number.isNaN(g.getTime())) return $t(g);
      }
      return $t(/* @__PURE__ */ new Date());
    }
    const P = ee(v()), T = Z(() => Vo(n.value, P.value)), x = Z(() => Xo(n.value, T.value)), B = Z(() => T.value.start), te = Z(() => Lt(T.value.start, 7).map((g) => Zo(g))), J = Z(
      () => Lt(T.value.start, 7).map((g) => ({ date: g, key: At(g), label: ti(g) }))
    ), fe = Z(() => {
      const g = Lt(T.value.start, 42), p = T.value.start, d = p.getDate(), f = (p.getMonth() + (d !== 1 ? 1 : 0)) % 12, S = g.map((U) => ({
        date: U,
        key: At(U),
        label: ei(U),
        secondary: U.getMonth() !== f
      })), N = [];
      for (let U = 0; U < 6; U++) {
        const Y = S.slice(U * 7, U * 7 + 7);
        N.push({ days: Y, week: Go(Y[3].date) });
      }
      return N;
    }), be = Z(() => o.value.filter((g) => si(g, T.value))), ie = Z(() => {
      if (!E.value) return ["dummy"];
      const g = [];
      for (const p of be.value) {
        const d = p[E.value];
        d !== void 0 && !g.includes(d) && g.push(d);
      }
      return C.value === "desc" ? g.sort().reverse() : g.sort();
    });
    function $(g, p) {
      return g instanceof Date ? be.value.filter(
        (d) => (!E.value || (d[E.value] || "") === (p || "")) && ii(d, g, y.value)
      ).sort(li) : [];
    }
    function ue() {
      try {
        const g = document.createElement("div");
        g.style.visibility = "hidden", g.style.width = "100px", g.style.msOverflowStyle = "scrollbar", document.body.appendChild(g);
        const p = g.offsetWidth;
        g.style.overflow = "scroll";
        const d = document.createElement("div");
        d.style.width = "100%", g.appendChild(d);
        const f = d.offsetWidth;
        return g.parentNode.removeChild(g), p - f;
      } catch {
        return 0;
      }
    }
    function se(g) {
      const p = typeof window < "u" && window.preferences || {}, d = typeof window < "u" ? window.jQuery : void 0;
      if (p.details && p.details !== "bottom" && d) {
        const f = d("#content-main");
        return Math.max(150, d(window).height() - f.offset().top - g - 40);
      } else if (p && p.height)
        return p.height - g;
      return 220 - g;
    }
    function z() {
      const g = t.store && t.store.base || "/spa", p = t.store && t.store.prefix || "";
      return t.reportPath === g || t.reportPath.startsWith(g + "/") ? p + t.reportPath.slice(g.length) : p + t.reportPath;
    }
    function R(g) {
      const p = { ...g };
      return p.type = p.operationplan__type || p.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(p, "enddate") && (p.enddate = new Date(p.enddate)), Object.prototype.hasOwnProperty.call(p, "operationplan__enddate") && (p.operationplan__enddate = new Date(p.operationplan__enddate), p.enddate = p.operationplan__enddate), Object.prototype.hasOwnProperty.call(p, "startdate") && (p.startdate = new Date(p.startdate)), Object.prototype.hasOwnProperty.call(p, "operationplan__startdate") && (p.operationplan__startdate = new Date(p.operationplan__startdate), p.startdate = p.operationplan__startdate), Object.prototype.hasOwnProperty.call(p, "quantity") && (p.quantity = parseFloat(p.quantity)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity") && (p.operationplan__quantity = parseFloat(p.operationplan__quantity)), Object.prototype.hasOwnProperty.call(p, "quantity_completed") && (p.quantity_completed = parseFloat(p.quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__quantity_completed") && (p.operationplan__quantity_completed = parseFloat(p.operationplan__quantity_completed)), Object.prototype.hasOwnProperty.call(p, "operationplan__status") && (p.status = p.operationplan__status), Object.prototype.hasOwnProperty.call(p, "operationplan__origin") && (p.origin = p.operationplan__origin), [p.color, p.inventory_status] = ri(p), p.id === void 0 && p.operationplan__reference !== void 0 && (p.id = p.operationplan__reference), p.reference === void 0 && p.operationplan__reference !== void 0 && (p.reference = p.operationplan__reference), p;
    }
    async function M() {
      r.value = !0, a.value = null;
      try {
        const g = t.search || "", p = new URLSearchParams(g.startsWith("?") ? g.slice(1) : g);
        p.set("format", "calendar"), p.set("calendarstart", Dn(T.value.start)), p.set("calendarend", Dn(T.value.end));
        const d = typeof window < "u" && window.preferences || {};
        if (!p.has("sidx") && d.sidx && p.set("sidx", d.sidx), !p.has("sord") && d.sord && p.set("sord", d.sord), !p.has("filters")) {
          const O = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          O && p.set("filters", typeof O == "string" ? O : JSON.stringify(O));
        }
        const f = `${z()}?${p.toString()}`.replace(/^\//, ""), S = await Uo.getCalendarData(f), N = S && S.responseData ? S.responseData : S, U = N && N.value !== void 0 ? N.value : N, Y = U && U.rows || [];
        i.value = U && U.records || Y.length, o.value = Y.map(R).filter((O) => O.reference || O.id), s.value && !o.value.some((O) => O === s.value) && (s.value = null);
      } catch (g) {
        a.value = g;
      } finally {
        r.value = !1;
      }
    }
    function Q(g) {
      P.value = Io(n.value, P.value, g), M();
    }
    function le(g) {
      E.value = g, Tt({ grouping: g }), M();
    }
    function de(g) {
      C.value = g, Tt({ groupingdir: g });
    }
    function me(g) {
      y.value = g, Tt({ calendarmode: g });
    }
    function Ee() {
      if (typeof document > "u") return;
      const g = document.getElementById("save"), p = document.getElementById("undo");
      g && (g.classList.remove("btn-primary", "btn-danger"), g.classList.add("btn-danger"), g.disabled = !1), p && (p.classList.remove("btn-primary", "btn-danger"), p.classList.add("btn-danger"), p.disabled = !1);
    }
    function V(g, p, d, f) {
      Object.prototype.hasOwnProperty.call(g, p + "Original") || (g[p + "Original"] = d), g.dirty = !0, g.__dirty || (g.__dirty = {}), g.__dirty[p] = !0, f !== void 0 && (g[p] = f);
      const S = g.id || g.reference;
      _r(S, p, f, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(g, "operationplan__reference")
      }), Ee();
    }
    function re(g) {
      if (s.value) {
        if (s.value.reference && s.value.reference === g.reference && g.selected || s.value.operationplan__reference && s.value.operationplan__reference === g.reference && g.selected)
          return;
        delete s.value.selected;
      }
      g.selected = !0, s.value = g;
      const p = g.reference || g.id, d = typeof document < "u" ? document.getElementById("app") : null;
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
        const S = document.getElementById(f);
        S && (S.disabled = !1);
      }
    }
    function ke(g, p, d) {
      if (!t.editable || t.calendarMode === "day") {
        g.preventDefault();
        return;
      }
      g.dataTransfer.effectAllowed = "move", g.dataTransfer.setData("dragstart", d), g.dataTransfer.setData("dragreference", String(p.id || p.reference));
      const f = g.target && g.target.closest ? g.target.closest("[data-row]") : null;
      g.dataTransfer.setData("dragrow", f ? f.getAttribute("data-row") : ""), g.stopPropagation();
    }
    function Te(g, p) {
      if (!t.editable || t.calendarMode === "day") return;
      const d = new Date(g.dataTransfer.getData("dragstart")), f = new Date(p), S = g.dataTransfer.getData("dragreference"), N = g.dataTransfer.getData("dragrow"), U = g.target && g.target.closest ? g.target.closest("[data-row]") : null;
      let Y = U ? U.getAttribute("data-row") : N;
      if (E.value === "resource" && N === Y && d.getTime() === f.getTime()) {
        g.preventDefault();
        return;
      } else if (E.value !== "resource" && d.getTime() === f.getTime()) {
        g.preventDefault(), Y = N;
        return;
      }
      for (const O of o.value) {
        if ((O.id || O.reference) != S) continue;
        const j = (ve) => Object.prototype.hasOwnProperty.call(O, ve), ne = xe(O, d), he = G(O, d);
        if (ne)
          j("operationplan__startdate") ? (V(O, "operationplan__startdate", O.operationplan__startdate, f), O.operationplan__startdate = f, O.startdate = f, O.operationplan__enddate < f && (O.operationplan__enddate = f)) : j("startdate") && (V(O, "startdate", O.startdate, f), O.startdate = f, O.enddate < f && (O.enddate = f));
        else if (he)
          j("operationplan__enddate") ? (V(O, "operationplan__enddate", O.operationplan__enddate, f), O.operationplan__enddate = f, O.enddate = f, O.operationplan__startdate > f && (O.operationplan__startdate = f)) : j("enddate") && (V(O, "enddate", O.enddate, f), O.enddate = f, O.startdate > f && (O.startdate = f));
        else {
          const ve = (f - d) / 864e5;
          if (j("operationplan__startdate")) {
            const we = new Date(O.operationplan__startdate);
            we.setDate(O.operationplan__startdate.getDate() + ve), V(O, "operationplan__startdate", O.operationplan__startdate, we), O.operationplan__startdate = we, O.startdate = we, O.operationplan__enddate < we && (O.operationplan__enddate = f);
          } else if (j("startdate")) {
            const we = new Date(O.startdate);
            we.setDate(O.startdate.getDate() + ve), V(O, "startdate", O.startdate, we), O.startdate = we, O.enddate < we && (O.enddate = we);
          }
        }
        N !== Y && O.resource == N && (V(O, "resource", O.resource, Y), O.resource = Y);
        break;
      }
      g.preventDefault();
    }
    function xe(g, p) {
      const d = g.startdate || g.operationplan__startdate;
      if (!d) return !1;
      const f = new Date(d);
      return f.getFullYear() === p.getFullYear() && f.getMonth() === p.getMonth() && f.getDate() === p.getDate();
    }
    function G(g, p) {
      let d = g.enddate || g.operationplan__enddate;
      if (!d) return !1;
      d = new Date(d);
      const f = g.startdate || g.operationplan__startdate;
      return f && d > new Date(f) && (d = new Date(d - 1)), d.getFullYear() === p.getFullYear() && d.getMonth() === p.getMonth() && d.getDate() === p.getDate();
    }
    function q() {
      M();
    }
    return Ft(
      () => t.calendarMode,
      () => {
        P.value = v(), M();
      }
    ), Ft(
      () => t.search,
      () => M()
    ), Rn(() => {
      m.value = typeof window < "u" && window.groupingcfg || {}, c.value = ue(), window.addEventListener("spa-board-reload", q), M();
    }), zt(() => {
      window.removeEventListener("spa-board-reload", q);
    }), (g, p) => (h(), b("div", null, [
      r.value ? (h(), b("div", ls, [...p[13] || (p[13] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : a.value ? (h(), b("div", ds, [
        W(A(_(I)("Failed to load calendar data.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: pe(M, ["prevent"])
        }, A(_(I)("Retry")), 1)
      ])) : (h(), b("div", us, [
        l("div", cs, [
          l("div", ps, [
            k.value ? (h(), b("span", fs, [
              l("button", ms, [
                W(A(E.value ? _(I)("Group by") + " " + m.value[E.value] : _(I)("No grouping")) + "  ", 1),
                p[14] || (p[14] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", hs, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[0] || (p[0] = (d) => le(null))
                  }, A(_(I)("No grouping")), 1)
                ]),
                (h(!0), b(oe, null, Se(m.value, (d, f) => (h(), b("li", { key: f }, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: (S) => le(f)
                  }, A(_(I)("Group by")) + " " + A(d), 9, ws)
                ]))), 128))
              ])
            ])) : H("", !0)
          ]),
          l("div", gs, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[1] || (p[1] = (d) => Q(-1))
            }, [...p[15] || (p[15] = [
              l("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          l("div", ys, [
            W(A(x.value) + " ", 1),
            l("span", bs, [
              W(A(i.value) + " ", 1),
              i.value > o.value.length ? (h(), b("span", vs, A(o.value.length) + " " + A(_(I)("shown")), 1)) : H("", !0)
            ])
          ]),
          l("div", ks, [
            l("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: p[2] || (p[2] = (d) => Q(1))
            }, [...p[16] || (p[16] = [
              l("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          l("div", _s, [
            l("div", Es, [
              l("button", Ss, [
                W(A(F.value[y.value]) + "  ", 1),
                p[17] || (p[17] = l("i", { class: "caret" }, null, -1))
              ]),
              l("ul", Os, [
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[3] || (p[3] = (d) => me("start"))
                  }, A(F.value.start), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[4] || (p[4] = (d) => me("end"))
                  }, A(F.value.end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[5] || (p[5] = (d) => me("start_end"))
                  }, A(F.value.start_end), 1)
                ]),
                l("li", null, [
                  l("a", {
                    class: "dropdown-item",
                    onClick: p[6] || (p[6] = (d) => me("duration"))
                  }, A(F.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (h(), b("div", Ds, [
          l("div", null, [
            l("table", Rs, [
              l("thead", null, [
                l("tr", null, [
                  E.value && C.value !== "desc" ? (h(), b("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[7] || (p[7] = (d) => de("desc"))
                  }, [
                    W(A(m.value[E.value]) + " ", 1),
                    p[18] || (p[18] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : H("", !0),
                  E.value && C.value === "desc" ? (h(), b("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[8] || (p[8] = (d) => de("asc"))
                  }, [
                    W(A(m.value[E.value]) + " ", 1),
                    p[19] || (p[19] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : H("", !0),
                  ae(l("th", xs, "#", 512), [
                    [Zt, w.value]
                  ]),
                  (h(!0), b(oe, null, Se(te.value, (d, f) => (h(), b("th", {
                    key: f,
                    class: "text-center"
                  }, [
                    l("small", null, A(d), 1)
                  ]))), 128)),
                  l("th", {
                    class: "gutter-column",
                    style: We({ width: c.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          l("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: We({ height: se(45) + "px" })
          }, [
            l("table", Cs, [
              (h(!0), b(oe, null, Se(ie.value, (d) => (h(), b("tbody", { key: d }, [
                (h(!0), b(oe, null, Se(fe.value, (f, S) => (h(), b("tr", {
                  key: S,
                  "data-row": d
                }, [
                  E.value && S === 0 ? (h(), b("td", {
                    key: 0,
                    rowspan: fe.value.length
                  }, A(d), 9, Ts)) : H("", !0),
                  ae(l("td", $s, [
                    l("small", null, A(f.week), 1)
                  ], 512), [
                    [Zt, w.value]
                  ]),
                  (h(!0), b(oe, null, Se(f.days, (N) => (h(), b("td", {
                    key: N.key,
                    class: ge(["text-center datecell", { "calendar-outside": N.secondary }]),
                    "data-date": N.key,
                    onDragover: p[9] || (p[9] = pe(() => {
                    }, ["prevent"])),
                    onDrop: (U) => Te(U, N.key)
                  }, [
                    l("div", null, [
                      l("p", null, [
                        l("strong", null, A(N.label), 1)
                      ]),
                      (h(!0), b(oe, null, Se($(N.date, d), (U) => (h(), b("div", {
                        key: U.id || U.reference,
                        class: "card-month",
                        onClick: (Y) => re(U),
                        onDragstart: (Y) => ke(Y, U, N.key)
                      }, [
                        De(Nt, {
                          opplan: U,
                          mode: n.value,
                          calendarmode: y.value,
                          editable: e.editable,
                          dt: N,
                          "change-card": V
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, Ls))), 128))
                    ])
                  ], 42, As))), 128))
                ], 8, Ps))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (h(), b("div", Ns, [
          l("div", null, [
            l("table", js, [
              l("thead", null, [
                l("tr", null, [
                  E.value && C.value !== "desc" ? (h(), b("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: p[10] || (p[10] = (d) => de("desc"))
                  }, [
                    W(A(m.value[E.value]) + " ", 1),
                    p[20] || (p[20] = l("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : H("", !0),
                  E.value && C.value === "desc" ? (h(), b("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: p[11] || (p[11] = (d) => de("asc"))
                  }, [
                    W(A(m.value[E.value]) + " ", 1),
                    p[21] || (p[21] = l("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : H("", !0),
                  (h(!0), b(oe, null, Se(J.value, (d) => (h(), b("th", {
                    key: d.key,
                    class: "text-center weekview-header-label"
                  }, A(d.label), 1))), 128)),
                  l("th", {
                    class: "gutter-column",
                    style: We({ width: c.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          l("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: We({ height: se(60) + "px" })
          }, [
            l("table", Fs, [
              l("tbody", null, [
                (h(!0), b(oe, null, Se(ie.value, (d) => (h(), b("tr", {
                  key: d,
                  "data-row": d
                }, [
                  E.value ? (h(), b("td", Us, A(d), 1)) : H("", !0),
                  (h(!0), b(oe, null, Se(J.value, (f) => (h(), b("td", {
                    key: f.key,
                    class: "datecell",
                    "data-date": f.key,
                    onDragover: p[12] || (p[12] = pe(() => {
                    }, ["prevent"])),
                    onDrop: (S) => Te(S, f.key)
                  }, [
                    (h(!0), b(oe, null, Se($(f.date, d), (S) => (h(), b("div", {
                      key: S.id || S.reference,
                      class: "card-month",
                      onClick: (N) => re(S),
                      onDragstart: (N) => ke(N, S, f.key)
                    }, [
                      De(Nt, {
                        opplan: S,
                        mode: n.value,
                        calendarmode: y.value,
                        editable: e.editable,
                        dt: f,
                        "change-card": V
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, qs))), 128))
                  ], 40, Bs))), 128))
                ], 8, Ms))), 128))
              ])
            ])
          ], 4)
        ])) : (h(), b("div", Is, [
          l("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: We({ height: se(25) + "px" })
          }, [
            l("table", zs, [
              l("tbody", null, [
                (h(!0), b(oe, null, Se(ie.value, (d) => (h(), b("tr", {
                  key: d,
                  "data-row": d
                }, [
                  E.value ? (h(), b("td", Ws, A(d), 1)) : H("", !0),
                  l("td", {
                    class: "datecell",
                    "data-date": _(At)(B.value)
                  }, [
                    l("div", null, [
                      (h(!0), b(oe, null, Se($(B.value, d), (f) => (h(), b("div", {
                        key: f.id || f.reference,
                        class: "card-month",
                        onClick: (S) => re(f)
                      }, [
                        De(Nt, {
                          opplan: f,
                          mode: n.value,
                          calendarmode: y.value,
                          editable: e.editable,
                          dt: { date: B.value },
                          "change-card": V
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, Gs))), 128))
                    ])
                  ], 8, Vs)
                ], 8, Hs))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, Js = { class: "row mt-3" }, Qs = { class: "col" }, Ks = { style: { position: "relative" } }, Xs = {
  key: 0,
  id: "filterform"
}, Zs = { class: "input-group d-inline-flex w-auto" }, el = ["placeholder"], tl = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, nl = { class: "col-auto d-flex ms-auto" }, rl = { key: 0 }, al = ["href"], ol = { class: "row" }, il = {
  id: "save_undo",
  class: "col-auto"
}, sl = { class: "d-inline-block" }, ll = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, dl = { class: "d-inline-block" }, ul = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, cl = ["value"], pl = ["name"], fl = { class: "dropdown d-inline" }, ml = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, hl = {
  class: "dropdown-menu",
  id: "actionsul"
}, wl = ["name"], gl = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, yl = {
  class: "btn-group",
  role: "group"
}, bl = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, vl = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, kl = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, _l = { class: "dropdown-menu" }, El = {
  class: "dropdown-item",
  id: "calendarmonth"
}, Sl = { href: "#" }, Ol = {
  class: "dropdown-item",
  id: "calendarweek"
}, Dl = { href: "#" }, Rl = {
  class: "dropdown-item",
  id: "calendarday"
}, xl = { href: "#" }, Cl = { class: "d-inline-block" }, Pl = { class: "d-inline-block" }, Tl = {
  class: "btn d-none btn-sm btn-primary",
  id: "zoomin",
  "data-bs-placement": "top"
}, $l = {
  class: "btn d-none btn-sm btn-primary",
  id: "zoomout",
  "data-bs-placement": "top"
}, Al = { class: "row text-center" }, Ll = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em" }
}, Nl = { style: { "min-height": "120px" } }, jl = {
  key: 0,
  class: "text-center py-4"
}, Fl = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, Ml = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = mr(), r = Cn(), a = ee(0), o = Z(() => t.meta.report || {}), i = Z(() => t.meta.permissions || {}), s = Z(() => t.meta.actions || []), c = Z(() => X(t.meta.post_title || t.meta.title || "")), w = Z(() => t.meta.help_url), m = Z(() => !!(o.value.editable && i.value.haschangeperm)), k = Z(() => n.path), D = Rr({
      meta: t.meta,
      origin: { path: t.origin, prefix: "", search: t.search },
      store: r,
      t: I
    }), E = D.mode, C = D.widgetStatus, y = Z(() => String(E.value).startsWith("calendar")), F = Z(() => E.value === "calendarweek" ? "week" : E.value === "calendarday" ? "day" : "month");
    Ft(
      () => Object.keys(Ve.dirty).length,
      (z) => {
        const R = document.getElementById("save"), M = document.getElementById("undo");
        R && (z > 0 ? (R.classList.remove("btn-primary"), R.classList.add("btn-danger"), R.disabled = !1, M && (M.classList.remove("btn-primary"), M.classList.add("btn-danger"), M.disabled = !1)) : (R.classList.add("btn-primary"), R.classList.remove("btn-danger"), R.disabled = !0, M && (M.classList.add("btn-primary"), M.classList.remove("btn-danger"), M.disabled = !0)));
      }
    );
    function v() {
      a.value += 1;
    }
    function P(z) {
      window.grid.showFieldList(z.target);
    }
    function T(z) {
      window.grid.keyDownSearch(z);
    }
    function x() {
      window.grid.showFilter();
    }
    function B() {
      window.grid.resetFilter();
    }
    function te() {
      window.grid.showBucket();
    }
    function J() {
      window.grid.showExport(!0, t.meta.scenario_permissions);
    }
    function fe() {
      window.grid.showCustomize(!1);
    }
    function be() {
      D.init().catch(() => {
      });
    }
    function ie() {
      window.import_show("", void 0, !0);
    }
    function $() {
      const z = t.meta.model;
      z && (window.location.href = `${r.prefix}/data/${z.app_label}/${z.model_name}/add/`);
    }
    function ue() {
      const z = document.getElementById("app");
      z ? z.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function se() {
      const z = t.meta.model, R = z ? `${r.prefix}/data/${z.app_label}/${z.model_name}/` : "", M = document.getElementById("app");
      M ? M.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: R } })) : window.grid.showDelete(R);
    }
    return Rn(async () => {
      await cr(), await D.init(), window.addEventListener("spa-board-reload", v);
    }), zt(() => {
      window.removeEventListener("spa-board-reload", v), D.destroy();
    }), (z, R) => {
      const M = pr("tooltip");
      return h(), b("div", null, [
        l("div", Js, [
          l("div", Qs, [
            l("h1", Ks, [
              W(A(c.value), 1),
              l("small", null, [
                R[3] || (R[3] = W("  ", -1)),
                o.value.filterable ? (h(), b("span", Xs, [
                  R[1] || (R[1] = l("span", { id: "curfilter" }, null, -1)),
                  R[2] || (R[2] = W("   ", -1)),
                  l("div", Zs, [
                    l("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: _(I)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: P,
                      onKeydown: T
                    }, null, 40, el),
                    ae((h(), b("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: x
                    }, [...R[0] || (R[0] = [
                      l("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [M, _(I)("Filter editor")]
                    ])
                  ]),
                  ae((h(), b("div", tl, [
                    l("div", null, [
                      l("i", {
                        id: "resetfilter",
                        onClick: B,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [M, _(X)(_(I)("clear filters"))]
                  ])
                ])) : H("", !0),
                R[4] || (R[4] = W("   ", -1)),
                R[5] || (R[5] = l("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          l("div", nl, [
            w.value ? (h(), b("h1", rl, [
              ae((h(), b("a", {
                class: "ms-1",
                href: "/static/doc/" + w.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...R[6] || (R[6] = [
                l("span", { class: "fa fa-question" }, null, -1)
              ])], 8, al)), [
                [M, _(X)(_(I)("help"))]
              ])
            ])) : H("", !0)
          ])
        ]),
        l("div", ol, [
          l("div", il, [
            !e.meta.is_popup && o.value.editable && i.value.haschangeperm ? (h(), b(oe, { key: 0 }, [
              ae((h(), b("span", sl, [
                l("button", ll, [
                  R[7] || (R[7] = l("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  W(" " + A(_(X)(_(I)("Save"))), 1)
                ])
              ])), [
                [M, _(X)(_(I)("save changes"))]
              ]),
              ae((h(), b("span", dl, [
                l("button", ul, A(_(X)(_(I)("Undo"))), 1)
              ])), [
                [M, _(X)(_(I)("undo changes"))]
              ]),
              s.value.length ? (h(), b(oe, { key: 0 }, [
                s.value.length === 1 ? (h(), b(oe, { key: 0 }, [
                  l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: s.value[0].name
                  }, null, 8, cl),
                  l("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: s.value[0].name
                  }, A(_(X)(s.value[0].label)), 9, pl)
                ], 64)) : (h(), b(oe, { key: 1 }, [
                  R[8] || (R[8] = l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  l("div", fl, [
                    l("button", ml, [
                      l("span", null, A(_(X)(_(I)("select action"))), 1)
                    ]),
                    l("ul", hl, [
                      (h(!0), b(oe, null, Se(s.value, (Q) => (h(), b("li", {
                        key: Q.name
                      }, [
                        l("a", {
                          class: "dropdown-item",
                          name: Q.name
                        }, A(_(X)(Q.label)), 9, wl)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : H("", !0)
            ], 64)) : H("", !0)
          ]),
          l("div", gl, [
            l("div", yl, [
              ae((h(), b("button", bl, [...R[9] || (R[9] = [
                l("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [M, _(X)(_(I)("display table"))]
              ]),
              ae((h(), b("button", vl, [...R[10] || (R[10] = [
                l("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [M, _(X)(_(I)("display kanban cards"))]
              ]),
              ae((h(), b("div", kl, [
                R[11] || (R[11] = l("button", {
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
                l("ul", _l, [
                  l("li", El, [
                    l("a", Sl, A(_(X)(_(I)("month"))), 1)
                  ]),
                  l("li", Ol, [
                    l("a", Dl, A(_(X)(_(I)("week"))), 1)
                  ]),
                  l("li", Rl, [
                    l("a", xl, A(_(X)(_(I)("day"))), 1)
                  ])
                ])
              ])), [
                [M, _(X)(_(I)("display calendar"))]
              ])
            ]),
            i.value.hasaddperm ? ae((h(), b("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: $,
              "data-bs-placement": "top"
            }, [...R[12] || (R[12] = [
              l("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [M, _(I)("Create new object")]
            ]) : H("", !0),
            ae((h(), b("span", Cl, [
              i.value.hasaddperm && !e.meta.is_popup && o.value.canDuplicate ? (h(), b("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: ue,
                "data-bs-placement": "top"
              }, [...R[13] || (R[13] = [
                l("span", { class: "fa fa-copy" }, null, -1)
              ])])) : H("", !0)
            ])), [
              [M, _(X)(_(I)("Copy selected objects"))]
            ]),
            ae((h(), b("span", Pl, [
              i.value.hasdeleteperm && !e.meta.is_popup ? (h(), b("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "delete_selected",
                onClick: se,
                "data-bs-placement": "top"
              }, [...R[14] || (R[14] = [
                l("span", { class: "fa fa-minus" }, null, -1)
              ])])) : H("", !0)
            ])), [
              [M, _(X)(_(I)("Delete selected objects"))]
            ]),
            o.value.hasTimeBuckets ? ae((h(), b("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: te,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...R[15] || (R[15] = [
              l("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [M, _(X)(_(I)("set time horizon"))]
            ]) : H("", !0),
            ae((h(), b("button", Tl, [...R[16] || (R[16] = [
              l("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [M, _(X)(_(I)("Zoom in"))]
            ]),
            ae((h(), b("button", $l, [...R[17] || (R[17] = [
              l("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [M, _(X)(_(I)("Zoom out"))]
            ]),
            i.value.hasaddperm ? ae((h(), b("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: ie
            }, [...R[18] || (R[18] = [
              l("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [M, _(X)(_(I)("Import CSV or Excel file"))]
            ]) : H("", !0),
            ae((h(), b("button", {
              class: "btn btn-sm btn-primary",
              onClick: J,
              "data-bs-placement": "top"
            }, [...R[19] || (R[19] = [
              l("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [M, _(X)(_(I)("export as CSV or Excel file"))]
            ]),
            ae((h(), b("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: fe,
              "data-bs-placement": "top"
            }, [...R[20] || (R[20] = [
              l("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [M, _(X)(_(I)("customize"))]
            ])
          ])
        ]),
        l("div", null, [
          l("div", Al, [
            l("div", Ll, [
              l("div", {
                id: "tablemode",
                class: ge({ "d-none": _(E) !== "table" })
              }, [...R[21] || (R[21] = [
                l("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                l("div", { id: "gridpager" }, null, -1)
              ])], 2),
              l("div", {
                id: "calendar",
                class: ge(["col-md-12", { "d-none": !y.value }])
              }, [
                y.value ? (h(), Le(Ys, {
                  key: "cal-" + a.value,
                  "report-path": k.value,
                  search: e.search,
                  "calendar-mode": F.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": o.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: m.value,
                  store: _(r)
                }, null, 8, ["report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : H("", !0)
              ], 2),
              l("div", {
                id: "kanban",
                class: ge(["row", { "d-none": _(E) !== "kanban" }])
              }, null, 2)
            ]),
            R[22] || (R[22] = l("span", {
              id: "resize-handle",
              class: "fa fa-bars handle",
              style: { display: "inline-block" }
            }, null, -1))
          ]),
          R[23] || (R[23] = l("svg", {
            width: "0",
            height: "0"
          }, [
            l("defs", { id: "gradients" })
          ], -1))
        ]),
        l("div", Nl, [
          _(C) === "loading" ? (h(), b("div", jl, [...R[24] || (R[24] = [
            l("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : _(C) === "error" ? (h(), b("div", Fl, [
            R[25] || (R[25] = W(" Detail panel failed to load ", -1)),
            l("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: be
            }, "Retry")
          ])) : H("", !0),
          R[26] || (R[26] = l("div", { id: "app" }, null, -1))
        ]),
        R[27] || (R[27] = l("div", {
          id: "popup",
          class: "modal fade in",
          role: "dialog",
          style: { "z-index": "10000" }
        }, null, -1))
      ]);
    };
  }
}, Ul = {
  key: 0,
  class: "text-center mt-5"
}, Bl = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, ql = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Ht(["operationplan"]);
    return (c, w) => (h(), b("div", null, [
      _(n) ? (h(), b("div", Ul, [...w[1] || (w[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : _(a) ? (h(), Le(_(Wt), { key: 1 })) : _(r) ? (h(), b("div", Bl, [
        W(A(_(I)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: w[0] || (w[0] = pe((...m) => _(o) && _(o)(...m), ["prevent"]))
        }, A(_(I)("Retry")), 1)
      ])) : _(t) ? (h(), Le(Ml, {
        key: 3,
        meta: _(t),
        origin: _(i),
        search: _(s)
      }, null, 8, ["meta", "origin", "search"])) : H("", !0)
    ]));
  }
};
function Il() {
  return typeof window > "u" ? null : window.d3 || null;
}
function zl(e) {
  return !e || !e.scale ? !1 : typeof e.scale.ordinal == "function" && typeof e.scale.linear == "function" && typeof e.select == "function" && typeof (e.svg && e.svg.axis) == "function";
}
function Hl() {
  const e = Il();
  return zl(e) ? e : null;
}
function Wl({ t: e = (n) => n, onViewChange: t = null } = {}) {
  let n = [], r = /* @__PURE__ */ new Date(), a = /* @__PURE__ */ new Date(), o = /* @__PURE__ */ new Date(), i = /* @__PURE__ */ new Date(), s = 0, c = 0, w = null, m = null, k = null, D = null, E = null, C = null, y = null;
  const F = () => Hl(), v = () => document.getElementById("contextgraph"), P = () => document.getElementById("focusgraph"), T = ($) => $ ? $.clientWidth : 0, x = ($) => $ ? $.clientHeight : 0, B = ($) => {
    $ && ($.innerHTML = "");
  };
  function te() {
    for (const $ of n)
      $[0] = new Date($[0]), $[1] = new Date($[1]), w || (w = $[0]), m = $[1], $[3] < s && (s = $[3]), $[3] > c && (c = $[3]), $[5] < s && (s = $[5]), $[5] > c && (c = $[5]);
  }
  function J() {
    t && t(o, i);
  }
  function fe() {
    const $ = F();
    if (!$ || !$.scale || typeof $.scale.linear != "function") return;
    const ue = v(), se = T(ue), z = x(ue);
    B(ue);
    const R = $.select(ue).append("svg").attr("width", se).attr("height", z), M = $.scale.linear().rangeRound([50, se]).domain([w, m]), Q = $.scale.linear().rangeRound([0, z]).domain([c, s]), le = [];
    let de = null, me = 0;
    for (const re of n) {
      de === null && (le.push([M(o), Q(0)]), de = Q(re[5]), le.push([M(o), de]));
      const ke = M(re[1]);
      le.push([ke, de !== null ? de : Q(s)]), de = Q(re[3]), le.push([ke, de]), me = ke;
    }
    le.push([me, Q(0)]), le.push([M(r), Q(0)]);
    const Ee = $.svg.line().x((re) => re[0]).y((re) => re[1]);
    R.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", Ee(le)), k = $.svg.brush().x(M).extent([o, i]).on("brush", function() {
      if (k.empty())
        o = new Date(r.getTime()), i = new Date(a.getTime());
      else {
        const re = k.extent();
        o = new Date(re[0]), i = new Date(re[1]);
      }
      J(), be();
    });
    const V = R.append("g").call(k);
    V.selectAll(".extent").attr("x", M(o)).attr("width", M(i) - M(o)).attr("y", z / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", z / 2), V.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + z / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", z / 2);
  }
  function be() {
    const $ = F();
    if (!$ || !$.scale || typeof $.scale.linear != "function") return;
    const ue = P(), se = T(ue), z = x(ue), R = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
    B(ue);
    const M = $.select(ue).append("svg").attr("width", se).attr("height", z).append("g").attr("transform", "translate(50,10)");
    M.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", se - 50).attr("height", z);
    const Q = $.scale.linear().rangeRound([0, se - 50]).domain([o, i]), le = $.scale.linear().rangeRound([0, z - 30]).domain([c, s]), de = [];
    let me = null, Ee = 0;
    for (const q of n) {
      const g = Q(q[1]);
      me === null && (de.push([Q(o), le(0)]), me = le(q[5]), de.push([Q(o), me])), de.push([g, me !== null ? me : le(s)]), me = le(q[3]), de.push([g, me]), Ee = g;
    }
    de.push([Ee, le(0)]), de.push([Q(o), le(0)]);
    const V = $.svg.line().x((q) => q[0]).y((q) => q[1]);
    M.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", V(de)), M.selectAll("g").data(n).enter().append("rect").filter((q) => q[1] >= o && q[0] <= i).attr("x", (q) => Q(q[0])).attr("width", (q) => Q(q[1]) - Q(q[0])).attr("y", 0).attr("fill", "black").attr("height", z - 20).attr("opacity", (q) => R.includes("" + q[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(q) {
      window.jQuery("#grid").jqGrid("resetSelection"), q[4] && window.jQuery("#grid").jqGrid("setSelection", q[4], !1);
      const g = window.gettext || ((d) => d), p = window.datetimeformat;
      q[4] ? window.graph.showTooltip(
        window.interpolate(g("Between %s<br>and %s<br>the entry %s<br>sets value %s"), [
          window.moment(q[0]).format(p),
          window.moment(q[1]).format(p),
          q[4],
          q[5]
        ])
      ) : window.graph.showTooltip(
        window.interpolate(g("Between %s<br>and %s<br>the default value %s is set"), [
          window.moment(q[0]).format(p),
          window.moment(q[1]).format(p),
          q[5]
        ])
      );
    }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
    const re = $.svg.axis().scale(le).orient("left").ticks(4).tickFormat($.format("s"));
    M.append("g").attr("class", "y axis").call(re);
    const ke = [], Te = Math.max((i - o) / 10, 864e5);
    let xe = new Date(o.getTime() + 864e5);
    for (; xe < i; )
      xe = new Date(xe.getFullYear(), xe.getMonth(), xe.getDate()), ke.push(xe), xe = new Date(xe.getTime() + Te);
    const G = $.svg.axis().scale(Q).orient("bottom").tickValues(ke).tickFormat((q) => window.moment(new Date(q)).format(window.dateformat));
    M.append("g").attr("class", "x axis").attr("transform", "translate(0," + (z - 30) + ")").call(G), D = $.behavior.zoom().x(Q).on("zoom", function() {
      const q = C.getTime() - E.getTime(), g = q / $.event.scale - q, p = 0;
      o = new Date(E.getTime() - g / 2 + p), i = new Date(C.getTime() + g / 2 + p), o < r && (o = new Date(r.getTime())), i > a && (i = new Date(a.getTime())), k.extent([o, i]), J(), fe(), be();
    }).on("zoomstart", function() {
      E = new Date(o.getTime()), C = new Date(i.getTime());
    }), M.call(D);
  }
  function ie() {
    fe(), be();
  }
  return {
    init($, ue, se) {
      n = $ || [], r = ue, a = se, o = new Date(r.getTime()), i = new Date((r.getTime() + a.getTime()) / 2), s = 0, c = 0, w = null, m = null, te(), ie(), J(), y = () => ie(), window.jQuery(window).resize(y);
    },
    drawFocus: be,
    redraw: ie,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents($) {
      n = $ || [], s = 0, c = 0, w = null, m = null, te(), ie();
    },
    destroy() {
      y && window.jQuery(window).off("resize", y);
    }
  };
}
const Vl = { key: 0 }, Gl = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, Yl = { class: "col-auto d-flex align-items-center" }, Jl = { class: "d-inline-block me-3" }, Ql = ["disabled"], Kl = { class: "d-inline-block me-2" }, Xl = { class: "mt-1 help-block" }, Zl = { class: "d-inline-block me-2" }, ed = { class: "mt-1 help-block" }, td = { class: "d-inline-block me-2" }, nd = { class: "mt-1 help-block" }, rd = { class: "col-auto d-flex align-items-center" }, ad = ["id", "onUpdate:modelValue"], od = { class: "mt-1 help-block" }, id = { class: "col-auto d-flex align-items-center" }, sd = { class: "d-inline-block ms-2 me-2" }, ld = { class: "mt-1 help-block" }, dd = { class: "d-inline-block" }, ud = { class: "mt-1 help-block" }, cd = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = Cn(), r = Z(() => !!(t.meta.permissions && t.meta.permissions.hasaddperm)), a = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], o = ee(a.map(() => !0)), i = ee(""), s = ee(""), c = ee(""), w = ee("00:00:00"), m = ee("23:59:59");
    let k = null;
    function D(T, x) {
      if (!T) return x;
      const B = new Date(typeof T == "string" ? T.replace(" ", "T") : T);
      return isNaN(B.getTime()) ? x : B;
    }
    function E(T) {
      const x = (B) => ("0" + B).slice(-2);
      return `${T.getFullYear()}-${x(T.getMonth() + 1)}-${x(T.getDate())}T00:00`;
    }
    function C(T, x) {
      i.value = E(T), s.value = E(x);
    }
    function y() {
      const T = t.meta.extra || {}, x = D(t.meta.report_startdate, /* @__PURE__ */ new Date()), B = D(t.meta.report_enddate, /* @__PURE__ */ new Date());
      k = Wl({
        t: I,
        onViewChange: C
      }), k.init(T.events || [], x, B);
    }
    function F() {
      k && k.drawFocus();
    }
    async function v() {
      try {
        const T = n.prefix || "", x = T && t.origin.startsWith(T) ? t.origin.slice(T.length) : t.origin, B = await en(`${x}?format=events`, {}, n);
        k && B && B.events && k.setEvents(B.events);
      } catch (T) {
        console.error("Failed to refresh calendar events", T);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function P() {
      if (!k) return;
      const T = t.meta.extra || {}, x = [
        {
          calendar: T.calendar,
          startdate: i.value,
          enddate: s.value,
          value: c.value,
          priority: T.minpriority,
          monday: o.value[0],
          tuesday: o.value[1],
          wednesday: o.value[2],
          thursday: o.value[3],
          friday: o.value[4],
          saturday: o.value[5],
          sunday: o.value[6],
          starttime: w.value,
          endtime: m.value
        }
      ];
      try {
        await en(
          "/api/input/calendarbucket/",
          { method: "POST", body: JSON.stringify(x), headers: { "Content-Type": "application/json" } },
          n
        ), await v();
      } catch (B) {
        console.error("Failed to add calendar bucket", B);
      }
    }
    return zt(() => {
      k && k.destroy();
    }), (T, x) => (h(), Le(_(Pn), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": v,
      onGridReady: y,
      onRowSelected: F
    }, {
      "before-table": xn(() => [
        x[5] || (x[5] = l("div", { class: "row" }, [
          l("div", {
            id: "focusgraph",
            style: { clear: "both", height: "210px", padding: "10px" }
          })
        ], -1)),
        x[6] || (x[6] = l("div", { class: "row" }, [
          l("div", {
            id: "contextgraph",
            style: { clear: "both", height: "50px", padding: "10px" }
          })
        ], -1)),
        r.value ? (h(), b("form", Vl, [
          l("div", Gl, [
            l("div", Yl, [
              l("div", Jl, [
                l("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !c.value,
                  onClick: P
                }, A(_(X)(_(I)("Add"))), 9, Ql)
              ]),
              l("div", Kl, [
                ae(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": x[0] || (x[0] = (B) => i.value = B)
                }, null, 512), [
                  [Ke, i.value]
                ]),
                l("div", Xl, A(_(X)(_(I)("start date"))), 1)
              ]),
              l("div", Zl, [
                ae(l("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": x[1] || (x[1] = (B) => s.value = B)
                }, null, 512), [
                  [Ke, s.value]
                ]),
                l("div", ed, A(_(X)(_(I)("end date"))), 1)
              ]),
              l("div", td, [
                ae(l("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": x[2] || (x[2] = (B) => c.value = B)
                }, null, 512), [
                  [Ke, c.value]
                ]),
                l("div", nd, A(_(X)(_(I)("value"))), 1)
              ])
            ]),
            l("div", rd, [
              (h(), b(oe, null, Se(a, (B, te) => l("div", {
                key: B,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                ae(l("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + B,
                  "onUpdate:modelValue": (J) => o.value[te] = J
                }, null, 8, ad), [
                  [fr, o.value[te]]
                ]),
                l("div", od, " " + A(_(X)(_(I)(B))) + " ", 1)
              ])), 64))
            ]),
            l("div", id, [
              l("div", sd, [
                ae(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": x[3] || (x[3] = (B) => w.value = B)
                }, null, 512), [
                  [Ke, w.value]
                ]),
                l("div", ld, A(_(X)(_(I)("start time"))), 1)
              ]),
              l("div", dd, [
                ae(l("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": x[4] || (x[4] = (B) => m.value = B)
                }, null, 512), [
                  [Ke, m.value]
                ]),
                l("div", ud, A(_(X)(_(I)("end time"))), 1)
              ])
            ])
          ])
        ])) : H("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, pd = {
  key: 0,
  class: "text-center mt-5"
}, fd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, md = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Ht(["calendardetail"]);
    return (c, w) => (h(), b("div", null, [
      _(n) ? (h(), b("div", pd, [...w[1] || (w[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : _(a) ? (h(), Le(_(Wt), { key: 1 })) : _(r) ? (h(), b("div", fd, [
        W(A(_(I)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: w[0] || (w[0] = pe((...m) => _(o) && _(o)(...m), ["prevent"]))
        }, A(_(I)("Retry")), 1)
      ])) : _(t) ? (h(), Le(cd, {
        key: 3,
        meta: _(t),
        origin: _(i),
        search: _(s)
      }, null, 8, ["meta", "origin", "search"])) : H("", !0)
    ]));
  }
}, hd = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    return (t, n) => (h(), Le(_(Pn), {
      meta: e.meta,
      origin: e.origin,
      search: e.search
    }, {
      "before-table": xn(() => [...n[0] || (n[0] = [
        l("div", {
          id: "svggraph",
          style: { clear: "both", height: "400px", padding: "10px", overflow: "auto" }
        }, null, -1)
      ])]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, wd = {
  key: 0,
  class: "text-center mt-5"
}, gd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, yd = {
  __name: "PathReportView",
  setup(e) {
    const { meta: t, loading: n, error: r, isNotFound: a, reload: o, origin: i, search: s } = Ht(["path"]);
    return (c, w) => (h(), b("div", null, [
      _(n) ? (h(), b("div", wd, [...w[1] || (w[1] = [
        l("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : _(a) ? (h(), Le(_(Wt), { key: 1 })) : _(r) ? (h(), b("div", gd, [
        W(A(_(I)("Failed to load this report.")) + " ", 1),
        l("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: w[0] || (w[0] = pe((...m) => _(o) && _(o)(...m), ["prevent"]))
        }, A(_(I)("Retry")), 1)
      ])) : _(t) ? (h(), Le(hd, {
        key: 3,
        meta: _(t),
        origin: _(i),
        search: _(s)
      }, null, 8, ["meta", "origin", "search"])) : H("", !0)
    ]));
  }
}, ce = (e, t, n) => ({
  path: e,
  name: t,
  component: wr,
  meta: { app: "input", reportKey: n }
}), K = (e, t, n) => ({
  path: e,
  name: t,
  component: ql,
  meta: { app: "input", reportKey: n }
}), Ae = (e, t, n) => ({
  path: e,
  name: t,
  component: yd,
  meta: { app: "input", reportKey: n }
}), bd = [
  // Master data grids.
  ce("/data/input/buffer/", "input-buffer-list", "freppledb.input.views.inventory.BufferList"),
  ce("/data/input/calendar/", "input-calendar-list", "freppledb.input.views.manufacturing.CalendarList"),
  ce("/data/input/calendarbucket/", "input-calendarbucket-list", "freppledb.input.views.manufacturing.CalendarBucketList"),
  ce("/data/input/customer/", "input-customer-list", "freppledb.input.views.sales.CustomerList"),
  ce("/data/input/deliveryorder/", "input-deliveryorder-list", "freppledb.input.views.sales.DeliveryOrderList"),
  ce("/data/input/demand/", "input-demand-list", "freppledb.input.views.sales.DemandList"),
  ce("/data/input/item/", "input-item-list", "freppledb.input.views.sales.ItemList"),
  ce("/data/input/itemdistribution/", "input-itemdistribution-list", "freppledb.input.views.inventory.ItemDistributionList"),
  ce("/data/input/itemsupplier/", "input-itemsupplier-list", "freppledb.input.views.purchasing.ItemSupplierList"),
  ce("/data/input/location/", "input-location-list", "freppledb.input.views.sales.LocationList"),
  ce("/data/input/operation/", "input-operation-list", "freppledb.input.views.manufacturing.OperationList"),
  ce("/data/input/operationdependency/", "input-operationdependency-list", "freppledb.input.views.manufacturing.OperationDependencyList"),
  ce("/data/input/operationmaterial/", "input-operationmaterial-list", "freppledb.input.views.manufacturing.OperationMaterialList"),
  ce("/data/input/operationresource/", "input-operationresource-list", "freppledb.input.views.manufacturing.OperationResourceList"),
  ce("/data/input/resourceskill/", "input-resourceskill-list", "freppledb.input.views.capacity.ResourceSkillList"),
  ce("/data/input/setupmatrix/", "input-setupmatrix-list", "freppledb.input.views.capacity.SetupMatrixList"),
  ce("/data/input/setuprule/", "input-setuprule-list", "freppledb.input.views.capacity.SetupRuleList"),
  ce("/data/input/skill/", "input-skill-list", "freppledb.input.views.capacity.SkillList"),
  ce("/data/input/suboperation/", "input-suboperation-list", "freppledb.input.views.manufacturing.SubOperationList"),
  ce("/data/input/supplier/", "input-supplier-list", "freppledb.input.views.purchasing.SupplierList"),
  ce("/data/input/deliveryorder/item/:name(.+)/", "input-deliveryorder-item", "freppledb.input.views.sales.DeliveryOrderList"),
  ce("/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-deliveryorder-consumed", "freppledb.input.views.sales.DeliveryOrderList"),
  ce("/data/input/resource/", "input-resource-list", "freppledb.input.views.capacity.ResourceList"),
  // Work orders.
  K("/data/input/workorder/", "input-workorder-list", "freppledb.input.views.manufacturing.WorkOrderList"),
  K("/data/input/workorder/item/:name(.+)/", "input-workorder-item", "freppledb.input.views.manufacturing.WorkOrderList"),
  K("/data/input/workorder/location/:name(.+)/", "input-workorder-location", "freppledb.input.views.manufacturing.WorkOrderList"),
  K("/data/input/workorder/operation/:name(.+)/", "input-workorder-operation", "freppledb.input.views.manufacturing.WorkOrderList"),
  K("/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-consumed", "freppledb.input.views.manufacturing.WorkOrderList"),
  K("/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-workorder-produced", "freppledb.input.views.manufacturing.WorkOrderList"),
  K("/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-workorder-operationplanmaterial", "freppledb.input.views.manufacturing.WorkOrderList"),
  // Purchase orders.
  K("/data/input/purchaseorder/", "input-purchaseorder-list", "freppledb.input.views.purchasing.PurchaseOrderList"),
  K("/data/input/purchaseorder/item/:name(.+)/", "input-purchaseorder-item", "freppledb.input.views.purchasing.PurchaseOrderList"),
  K("/data/input/purchaseorder/location/:name(.+)/", "input-purchaseorder-location", "freppledb.input.views.purchasing.PurchaseOrderList"),
  K("/data/input/purchaseorder/supplier/:name(.+)/", "input-purchaseorder-supplier", "freppledb.input.views.purchasing.PurchaseOrderList"),
  K("/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-purchaseorder-produced", "freppledb.input.views.purchasing.PurchaseOrderList"),
  K("/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-purchaseorder-operationplanmaterial", "freppledb.input.views.purchasing.PurchaseOrderList"),
  // Manufacturing orders.
  K("/data/input/manufacturingorder/", "input-manufacturingorder-list", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  K("/data/input/manufacturingorder/item/:name(.+)/", "input-manufacturingorder-item", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  K("/data/input/manufacturingorder/location/:name(.+)/", "input-manufacturingorder-location", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  K("/data/input/manufacturingorder/operation/:name(.+)/", "input-manufacturingorder-operation", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  K("/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-consumed", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  K("/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-manufacturingorder-produced", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  K("/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-manufacturingorder-operationplanmaterial", "freppledb.input.views.manufacturing.ManufacturingOrderList"),
  // Distribution orders.
  K("/data/input/distributionorder/", "input-distributionorder-list", "freppledb.input.views.inventory.DistributionOrderList"),
  K("/data/input/distributionorder/item/:name(.+)/", "input-distributionorder-item", "freppledb.input.views.inventory.DistributionOrderList"),
  K("/data/input/distributionorder/location/:name(.+)/in/", "input-distributionorder-location-in", "freppledb.input.views.inventory.DistributionOrderList"),
  K("/data/input/distributionorder/location/:name(.+)/out/", "input-distributionorder-location-out", "freppledb.input.views.inventory.DistributionOrderList"),
  K("/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-consumed", "freppledb.input.views.inventory.DistributionOrderList"),
  K("/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/", "input-distributionorder-produced", "freppledb.input.views.inventory.DistributionOrderList"),
  K("/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/", "input-distributionorder-operationplanmaterial", "freppledb.input.views.inventory.DistributionOrderList"),
  // Operationplan detail screens.
  K("/data/input/operationplanmaterial/", "input-operationplanmaterial-list", "freppledb.input.views.inventory.InventoryDetail"),
  K("/data/input/operationplanmaterial/buffer/:name(.+)/", "input-operationplanmaterial-buffer", "freppledb.input.views.inventory.InventoryDetail"),
  K("/data/input/operationplanmaterial/item/:name(.+)/", "input-operationplanmaterial-item", "freppledb.input.views.inventory.InventoryDetail"),
  K("/data/input/operationplanresource/", "input-operationplanresource-list", "freppledb.input.views.capacity.ResourceDetail"),
  K("/data/input/operationplanresource/resource/:name(.+)/", "input-operationplanresource-resource", "freppledb.input.views.capacity.ResourceDetail"),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: md,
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
], vd = "/spa/api/input/context/", Hd = { app: "input", routes: bd, contextPath: vd };
export {
  vd as contextPath,
  Hd as default,
  bd as routes
};
