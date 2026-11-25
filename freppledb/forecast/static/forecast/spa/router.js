import { ref as Ce, onMounted as ct, onBeforeUnmount as ut, openBlock as ue, createBlock as Ae, unref as U, withCtx as Ye, createElementVNode as ge, normalizeStyle as qt, createElementBlock as Te, createTextVNode as ft, toDisplayString as Le, withModifiers as dt, createCommentVNode as pt, withDirectives as St, vShow as Tt, createSlots as ht, renderList as mt, renderSlot as gt, normalizeProps as yt, guardReactiveProps as wt } from "vue";
import { FreppleGrid as jt, useReportScreen as Mt, NotFound as Ht, t as Ee, useSpaStore as Ct, apiGet as At, fetchReportPreferences as zt, callWidget as at, publishPreferences as Nt, GridReportView as Pt, PivotReportView as Ot } from "@spa";
import { useRoute as Bt } from "vue-router";
const It = { style: { "text-align": "center" } }, Ve = 150, Wt = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(i) {
    const f = Ce(null);
    function b() {
      return typeof window > "u" ? 345 : Math.max(Ve, Math.min(345, window.innerHeight - 340));
    }
    function a() {
      return typeof window > "u" ? 1 / 0 : Math.max(Ve, window.innerHeight - 150);
    }
    const m = Ce(b());
    let x = !1, P = 0, h = 0;
    function c(w) {
      x = !0, P = w.clientY, h = m.value;
      try {
        w.target.setPointerCapture(w.pointerId);
      } catch {
      }
      w.preventDefault();
    }
    function u(w) {
      if (!x) return;
      const O = h + (w.clientY - P);
      m.value = Math.max(Ve, Math.min(a(), O));
    }
    function y() {
      x = !1;
    }
    function g() {
      m.value > a() && (m.value = a());
    }
    return ct(() => {
      window.addEventListener("pointermove", u), window.addEventListener("pointerup", y), window.addEventListener("resize", g);
    }), ut(() => {
      window.removeEventListener("pointermove", u), window.removeEventListener("pointerup", y), window.removeEventListener("resize", g);
    }), (w, O) => (ue(), Ae(U(jt), {
      meta: i.meta,
      origin: i.origin,
      search: i.search,
      "tree-factory": i.treeFactory
    }, {
      "before-table": Ye(() => [
        ge("div", {
          ref_key: "graphHost",
          ref: f,
          "data-d3-path": "",
          id: "svggraph",
          style: qt({ clear: "both", height: m.value + "px", overflow: "hidden" })
        }, null, 4),
        ge("div", It, [
          ge("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: c
          }, null, 32)
        ]),
        O[0] || (O[0] = ge("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search", "tree-factory"]));
  }
}, Lt = {
  key: 0,
  class: "text-center mt-5"
}, Et = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Qt = {
  __name: "PathReportView",
  props: {
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(i) {
    const { meta: f, loading: b, error: a, isNotFound: m, reload: x, origin: P, search: h } = Mt(["path"]);
    return (c, u) => (ue(), Te("div", null, [
      U(b) ? (ue(), Te("div", Lt, [...u[1] || (u[1] = [
        ge("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : U(m) ? (ue(), Ae(U(Ht), { key: 1 })) : U(a) ? (ue(), Te("div", Et, [
        ft(Le(U(Ee)("Failed to load this report.")) + " ", 1),
        ge("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: u[0] || (u[0] = dt((...y) => U(x) && U(x)(...y), ["prevent"]))
        }, Le(U(Ee)("Retry")), 1)
      ])) : U(f) ? (ue(), Ae(Wt, {
        key: 3,
        meta: U(f),
        origin: U(P),
        search: U(h),
        "tree-factory": i.treeFactory
      }, null, 8, ["meta", "origin", "search", "tree-factory"])) : pt("", !0)
    ]));
  }
}, Dt = {
  key: 0,
  class: "text-center mt-5"
}, Gt = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Vt = "freppledb.forecast.planning", Yt = "/static/forecast/main.js", Ut = "/static/forecast/main.css", it = {
  __name: "ForecastEditorView",
  setup(i) {
    const f = Bt(), b = Ct(), a = Ce(null), m = Ce(!1), x = Ce(null);
    let P = !1;
    function h(g) {
      return new Promise((w, O) => {
        if (document.querySelector(`script[data-forecast-editor="${g}"]`)) {
          w();
          return;
        }
        const $ = document.createElement("script");
        $.type = "module", $.src = g, $.dataset.forecastEditor = g, $.onload = () => w(), $.onerror = () => O(new Error(`failed to load ${g}`)), document.head.appendChild($);
      });
    }
    function c(g) {
      if (document.querySelector(`link[data-forecast-editor="${g}"]`)) return;
      const w = document.createElement("link");
      w.rel = "stylesheet", w.href = g, w.dataset.forecastEditor = g, document.head.appendChild(w);
    }
    function u(g, w) {
      window.measures = g.measures || {}, window.bucketsperyear = g.bucketsperyear || [], window.currentbucket = g.currentbucket || "", window.currentdate = g.currentdate || "", window.language = b.language, window.service_token = g.token || "", window.service_url = g.proxied ? `/svc/${b.database}/` : `${location.protocol}//${g.port}/`, Nt({ preferences: w, favorites: w.favorites || {} });
    }
    async function y() {
      m.value = !0, x.value = null;
      try {
        c(Ut);
        const [g, w] = await Promise.all([
          At(`${f.path}?format=json`, b),
          zt(b, Vt),
          h(Yt)
        ]);
        u(g, w), g.title && b.pushCrumb(g.title, f.fullPath), await at("forecast:mount-request", "forecast:mounted", {
          target: a.value
        }), P = !0;
      } catch (g) {
        x.value = g, P = !1;
      } finally {
        m.value = !1;
      }
    }
    return ct(y), ut(() => {
      P && (P = !1, at("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(() => {
      }));
    }), (g, w) => (ue(), Te("div", null, [
      m.value ? (ue(), Te("div", Dt, [...w[0] || (w[0] = [
        ge("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : x.value ? (ue(), Te("div", Gt, [
        ft(Le(U(Ee)("The forecast editor could not be loaded.")) + " ", 1),
        ge("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: dt(y, ["prevent"])
        }, Le(U(Ee)("Retry")), 1)
      ])) : pt("", !0),
      St(ge("div", {
        ref_key: "host",
        ref: a
      }, null, 512), [
        [Tt, !x.value]
      ])
    ]));
  }
}, Xt = {
  __name: "ForecastGridReportView",
  props: {
    // Forwarded to the generic grid screen; owned by the forecast routes.
    formatterFactory: { type: Function, default: null },
    treeFactory: { type: Function, default: null }
  },
  setup(i) {
    return (f, b) => (ue(), Ae(U(Pt), {
      "formatter-factory": i.formatterFactory,
      "tree-factory": i.treeFactory
    }, ht({ _: 2 }, [
      mt(f.$slots, (a, m) => ({
        name: m,
        fn: Ye((x) => [
          gt(f.$slots, m, yt(wt(x)))
        ])
      }))
    ]), 1032, ["formatter-factory", "tree-factory"]));
  }
}, Kt = {
  __name: "ForecastPivotReportView",
  props: {
    // Forwarded to the generic pivot screen; owned by the forecast routes.
    rendererFactory: { type: Function, default: null }
  },
  setup(i) {
    return (f, b) => (ue(), Ae(U(Ot), { "renderer-factory": i.rendererFactory }, ht({ _: 2 }, [
      mt(f.$slots, (a, m) => ({
        name: m,
        fn: Ye((x) => [
          gt(f.$slots, m, yt(wt(x)))
        ])
      }))
    ]), 1032, ["renderer-factory"]));
  }
}, Jt = (i, f) => (b, a, m, x, P) => ({
  path: b,
  name: a,
  component: i,
  props: { formatterFactory: x, treeFactory: P },
  meta: { app: f, reportKey: m }
}), Zt = (i, f) => (b, a, m, x) => ({
  path: b,
  name: a,
  component: i,
  props: { rendererFactory: x },
  meta: { app: f, reportKey: m }
});
function er(i) {
  if (i)
    try {
      if (typeof i.matches == "function" && i.matches("#graph,[data-d3-single]"))
        return i;
      if (typeof i.querySelector == "function") {
        const f = i.querySelector("#graph,[data-d3-single]");
        if (f) return f;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Ue() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function tr(i, f, b) {
  const a = Ue();
  let m = 0, x = 0;
  if (i && (m = i.clientWidth || 0, x = i.clientHeight || 0), (!m || !x) && a)
    try {
      !m && f && (m = a(f).width() || 0), !x && b && (x = a(b).height() || 0);
    } catch {
    }
  return { width: m, height: x };
}
function rr(i, f) {
  if (i && typeof i.querySelector == "function") {
    const a = i.querySelector(f);
    if (a && a.clientWidth) return a.clientWidth;
    if (i.clientWidth) return i.clientWidth;
  }
  const b = Ue();
  if (b)
    try {
      const a = b(f).width();
      if (a) return a;
    } catch {
    }
  return 0;
}
function nr({ hostEl: i, singleEl: f, single: b }) {
  if (b) return f ? [f] : [];
  const a = Ue(), m = i || (typeof document < "u" ? document : null);
  if (a && m)
    try {
      if (m === document) return a("#grid").find(".graph").toArray();
      const x = a(m).find(".graph").toArray();
      if (x.length) return x;
    } catch {
    }
  return m && typeof m.querySelectorAll == "function" ? Array.from(m.querySelectorAll(".graph")) : [];
}
function vt(i) {
  const f = i || (typeof document < "u" ? document : null);
  if (!(!f || typeof f.querySelectorAll != "function"))
    try {
      f.querySelectorAll("svg").forEach((b) => b.remove());
    } catch {
    }
}
const Re = (i) => i && i.charAt(0).toUpperCase() + i.slice(1), We = (i, f) => window.grid.formatNumber(i, f), oe = (i) => window.admin_escape(i);
function or(i = "table") {
  return { mountRoot: null, currentMode: i || "table" };
}
function ar(i, f, b, a) {
  i.mountRoot = f || null, b && a(b, f);
}
function ir(i, f, b) {
  f && b(f, i.mountRoot);
}
function sr(i, f) {
  try {
    vt(f || i.mountRoot);
  } catch {
  }
  i.mountRoot = null;
}
function lr(i, f) {
  i.currentMode = f || "table";
}
function st({ prefix: i = "", t: f = (h) => h, store: b = null, extra: a = {}, mode: m = "table", d3: x = null, graph: P = null } = {}) {
  let h = [];
  const c = or(m);
  let u = [], y = [], g = ["", ""];
  const w = a && a.proxied ? `/svc/${b && b.database || "default"}/` : `${location.protocol}//${a.port}/`, O = a.token || "";
  function B(l, _, F) {
    u = l || [], y = _ || [], h = F || [];
    try {
      g = a.currency ? JSON.parse(a.currency) : ["", ""];
    } catch {
      g = ["", ""];
    }
    window.currency = g;
  }
  function $() {
    const l = window.jQuery, _ = window.event;
    if (!_ || !_.target) return;
    const F = l(_.target).offset().left, v = l("#grid_frozen").offset().left + l("#grid_frozen").width(), q = l("#gbox_grid").offset().left + l("#gbox_grid").width();
    if (F < v || F + l(_.target).width() > q) {
      const N = l(".ui-jqgrid-bdiv");
      N.scrollLeft(N.scrollLeft() + F - v - 3);
    }
  }
  function E() {
    const l = window.jQuery, _ = [];
    return l(".dirty-cell").each(function() {
      const F = window.jQuery.jgrid.getCellIndex(l(this).closest("td,th")), v = l(this).closest("tr").attr("id"), q = l("#grid").jqGrid("getRowData", v), N = l("#grid").jqGrid("getGridParam", "colModel")[F], ie = l(this).attr("data-measure"), de = l(this).attr("tabindex");
      _.push({
        id: v,
        item: q.item,
        location: q.location,
        customer: q.customer,
        startdate: N.startdate,
        enddate: N.enddate,
        [ie]: l(this).val() ? l(this).val() : u[y[de]].defaultvalue
      });
    }), _;
  }
  function ae(l) {
    const _ = window.jQuery;
    _(l.target).addClass("dirty-cell"), window.upload.select();
  }
  function C(l, _) {
    const F = window.jQuery;
    F.ajax({
      url: w + "forecast/detail/",
      data: JSON.stringify(l),
      type: "POST",
      headers: { Authorization: "Bearer " + O },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), F("#save i").addClass("hidden"), F(".ng-dirty").removeClass("ng-dirty"), typeof _ < "u" && _();
      },
      error: window.ajaxerror
    });
  }
  function z(l, _, F) {
    let v = "";
    for (const q in y) {
      const N = u[y[q]];
      if (l[0] == 1 && N.mode_past == "edit" || l[1] == 1 && N.mode_future == "edit")
        v += '<input type="number" class="w-100 smallpadding" data-measure="' + N.key + '" value="' + (l[y[q]] === null ? "" : l[y[q]]) + '" tabindex="' + q + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (l[0] == 1 && N.mode_past == "view" || l[1] == 1 && N.mode_future == "view") {
        const ie = N.key.includes("backlog") && l[y[q]] !== null && l[y[q]] > 0;
        switch (ie && (v += "<span class='red'>"), N.formatter == "currency" ? v += g[0] + We(l[y[q]], 2) + g[1] : v += We(l[y[q]]), ie && (v += "</span>"), N.key) {
          case "orderstotal":
          case "orderstotalvalue":
            l[y[q]] != 0 && (v += `<a href="${i}/forecast/demand/?noautofilter&item__name__ico=` + oe(F.item) + "&location__name__ico=" + oe(F.location) + "&customer__name__ico=" + oe(F.customer) + "&o=5a&due__gte=" + _.colModel.startdate + "&due__lt=" + _.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), l[2] && (v += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + f("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            l[y[q]] != 0 && (v += `<a href="${i}/forecast/demand/?noautofilter&item__name__ico=` + oe(F.item) + "&location__name__ico=" + oe(F.location) + "&customer__name__ico=" + oe(F.customer) + "&o=5a&due__gte=" + _.colModel.startdate + "&due__lt=" + _.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            l[1] === 1 && l[y[q]] != 0 && (v += `<a href="${i}/data/input/deliveryorder/?noautofilter&item=` + oe(F.item) + "&location=" + oe(F.location) + "&cust=" + oe(F.customer) + "&o=5a&enddate__gte=" + _.colModel.startdate + "&enddate__lt=" + _.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            l[1] === 1 && l[y[q]] != 0 && F.hasForecastRecord == "True" && (v += `<a href="${i}/demandpegging/forecast/` + oe(F.forecast) + "/?noautofilter&startdate=" + _.colModel.startdate + "&enddate=" + _.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        N.editable && (v += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), v += "<br>";
      } else
        N.editable ? v += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : v += '<span class="invisible">-</span><br>';
    }
    return v;
  }
  function X(l, _ = null) {
    _ && (c.mountRoot = _);
    const F = _ || c.mountRoot, v = x;
    if (!v) return;
    const q = P, N = window.jQuery;
    N("#curerror").html("");
    const ie = er(F), de = !!ie, ne = de ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, ze = de ? tr(ie, "#graph", "#graph") : { width: rr(F, "#grid_graph"), height: 80 }, he = ze.width - ne.left - ne.right, _e = ze.height - ne.top - ne.bottom, R = {};
    for (const me of y) R[u[me].key] = 0;
    const Ne = [];
    let je = 0;
    for (const me in h)
      Ne.push(h[me].name), je = Math.max(h[me].name.length, je);
    const ke = v.scale.ordinal().domain(Ne).rangeRoundBands([0, he], 0), ye = ke.rangeBand();
    c.currentMode === "graph" && q && q.header && q.header(ne.left, ke);
    const J = v.scale.linear().rangeRound([_e, 0]);
    nr({ hostEl: F, singleEl: ie, single: de }).forEach((me, we) => {
      N(me).html("");
      const ve = v.select(me).append("svg").attr("class", "graphcell").attr("width", he + ne.left + ne.right).attr("height", _e + ne.top + ne.bottom).append("g").attr("transform", "translate(" + ne.left + "," + ne.top + ")");
      let D = 0;
      const Qe = 0, Me = [];
      for (const k in h) {
        const Z = l.rows[we][h[k].name], T = { forecast: l.rows[we].forecast, bucket: k };
        for (const ce in u) T[u[ce].key] = Z[ce];
        Me.push(T), T.forecastoverride > D && ("forecastoverride" in R || "forecastoverridevalue" in R) && (D = T.forecastoverride), T.forecasttotal > D && ("forecasttotal" in R || "forecasttotalvalue" in R) && (D = T.forecasttotal), T.orderstotal > D && ("orderstotal" in R || "orderstotalvalue" in R) && (D = T.orderstotal), T.ordersplanned + T.forecastplanned > D && ("ordersplanned" in R || "ordersplannedvalue" in R) && ("forecastplanned" in R || "forecastplannedvalue" in R) ? D = T.ordersplanned + T.forecastplanned : T.ordersplanned > D && ("ordersplanned" in R || "ordersplannedvalue" in R) ? D = T.ordersplanned : T.forecastplanned > D && ("forecastplanned" in R || "forecastplannedvalue" in R) && (D = T.forecastplanned), T.backlog > D && ("backlog" in R || "backlogvalue" in R) && (D = T.backlog);
      }
      J.domain([Qe, D]);
      const Pe = J(0);
      ve.selectAll("g").data(Me).enter().append("g").attr("transform", (k) => "translate(" + ke(h[k.bucket].name) + ",0)").each(function(k) {
        const Z = v.select(this);
        k.ordersopen > 0 && ("ordersopen" in R || "ordersopenvalue" in R) && Z.append("rect").attr("width", ye / 2).attr("height", Pe - J(k.ordersopen)).attr("x", ye / 2).attr("y", J(k.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), k.ordersplanned > 0 && ("ordersplanned" in R || "ordersplannedvalue" in R) && Z.append("rect").attr("width", ye / 2).attr("y", J(k.ordersplanned)).attr("height", Pe - J(k.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), k.forecastplanned > 0 && ("forecastplanned" in R || "forecastplannedvalue" in R) && Z.append("rect").attr("width", ye / 2).attr("y", J(k.forecastplanned + k.ordersplanned)).attr("height", J(k.ordersplanned) - J(k.forecastplanned + k.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), Z.append("rect").attr("height", _e).attr("width", ye).attr("fill-opacity", 0).on("click", function() {
          v.event.defaultPrevented || k.orderstotal === 0 || (v.select("#tooltip").style("display", "none"), window.location = `${i}/forecast/demand/?noautofilter&item__name__ico=` + oe(l.rows[we].item) + "&location__name__ico=" + oe(l.rows[we].location) + "&customer__name__ico=" + oe(l.rows[we].customer) + "&o=5a&due__gte=" + h[k.bucket].startdate + "&o=5a&due__lt=" + h[k.bucket].enddate, v.event.stopPropagation());
        }).on("mouseenter", function() {
          let T = '<div style="text-align:center; font-weight:bold">' + h[k.bucket].name + "</div><table>";
          for (const ce of y) {
            const I = u[ce];
            (k.future == 1 && I.mode_future != "hide" || k.past == 1 && I.mode_past != "hide") && (I.formatter == "currency" ? T += "<tr><td>" + I.name + '</td><td style="text-align:right">' + g[0] + We(k[I.key], 2) + g[1] + "</td></tr>" : T += "<tr><td>" + I.name + '</td><td style="text-align:right">' + We(k[I.key]) + "</td></tr>");
          }
          T += "</table>", q && q.showTooltip(T);
        }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
      });
      const be = (k, Z, T) => {
        const ce = v.svg.line().x((I) => ke(h[I.bucket].name) + ye / 2).y((I) => J(Z(I)));
        ve.append("svg:path").attr("class", "graphline").attr("stroke", T).attr("d", ce(Me));
      };
      ("orderstotal" in R || "orderstotalvalue" in R) && be("orderstotal", (k) => k.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in R || "forecasttotalvalue" in R || "forecastoverride" in R || "forecastoverridevalue" in R) && (be("forecasttotal", (k) => k.future == 1 ? k.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), be("forecasttotal", (k) => k.future != 1 ? k.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in R || "backlogvalue" in R) && be("backlog", (k) => k.backlog, "#090808");
      const Oe = v.svg.axis().scale(J).orient("left").tickFormat(v.format("s"));
      if (!de && q && q.miniAxis)
        ve.append("g").attr("class", "miniaxis").call(q.miniAxis.bind(Oe));
      else {
        ve.append("g").attr("class", "y axis").call(Oe);
        const k = Math.ceil(h.length / he * je * 10) || 1, Z = [];
        for (const pe in h) pe % k === 0 && Z.push(h[pe].name);
        const T = v.svg.axis().scale(ke).tickValues(Z).orient("bottom");
        ve.append("g").attr("class", "x axis").attr("transform", "translate(0," + _e + ")").call(T);
        const ce = ve.append("g"), I = [
          [Re(f("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Re(f("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Re(f("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Re(f("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Re(f("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Re(f("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Re(f("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let qe = 0;
        for (const pe of I)
          !(pe[2] in R) && !(pe[2] + "value" in R) || (ce.append("rect").attr("x", he + 82).attr("width", 18).attr("height", 18).style("fill", pe[1]).attr("transform", "translate(0," + (qe * 20 + 10) + ")"), ce.append("text").attr("x", he + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(pe[0]).attr("transform", "translate(0," + (qe * 20 + 10) + ")"), qe += 1);
      }
    });
  }
  function re(l, _) {
    ar(c, l, _, X);
  }
  function L(l) {
    ir(c, l, X);
  }
  function Q(l) {
    sr(c, l);
  }
  function fe(l) {
    lr(c, l);
  }
  function K() {
    if (typeof window > "u" || !window.jQuery) return null;
    const l = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 55,
      height: l > 800 || l < 580 ? 280 : l - 520
    };
  }
  return {
    init: B,
    setMode: fe,
    crosses: z,
    mount: re,
    update: L,
    destroy: Q,
    singleSize: K,
    installGlobals() {
      window.assureVisible = $, window.getDirtyData = E, window.onChange = ae, window.saveData = C;
    }
  };
}
function cr({
  prefix: i = "",
  t: f = (a) => a,
  d3: b = null
} = {}) {
  let a = [], m = [], x = {}, P = {}, h = {}, c = {}, u = 0, y = 0, g = 150, w = null, O = null, B = null, $ = null, E = null, ae = null, C = null, z = null, X = { translate: [0, 0], scale: 1 }, re = null, L = null, Q = null, fe = null, K = !1;
  const l = {}, _ = {}, F = {};
  let v = null;
  function q() {
    if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
    const e = document.createElement("style");
    e.id = "frepple-path-styles", e.textContent = `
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
`, document.head.appendChild(e);
  }
  const N = () => {
    var e, n;
    if (v) {
      if ((e = v.matches) != null && e.call(v, "#svggraph,[data-d3-single]")) return v;
      const r = (n = v.querySelector) == null ? void 0 : n.call(v, "#svggraph,[data-d3-path]");
      return r || v;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function ie(e) {
    return e && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes(e.type);
  }
  function de(e) {
    switch (e) {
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
  function ne(e) {
    if (e === void 0 || e === "") return "";
    let n = "";
    for (const r in e) {
      const t = Array.isArray(e[r]) ? e[r][0] : e[r];
      n += t + `<a href="${i}/detail/input/resource/` + window.admin_escape(String(t)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return n;
  }
  function ze(e) {
    return e.type === "resource" ? "resource" : e.type === "buffer" ? "buffer" : "operation";
  }
  function he() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function _e(e) {
    if (!e || !e.operation || typeof document > "u") return "";
    const n = document.createElement("div");
    return n.innerHTML = e.operation, (n.textContent || "").trim();
  }
  function R() {
    const e = typeof window < "u" ? window.jQuery : null;
    if (!e) return { jq: null, grid: null, ids: [] };
    const n = e("#grid");
    if (!n.length) return { jq: e, grid: null, ids: [] };
    try {
      return { jq: e, grid: n, ids: n.jqGrid("getDataIDs") || [] };
    } catch {
      return { jq: e, grid: null, ids: [] };
    }
  }
  function Ne() {
    const e = typeof window < "u" ? window.jQuery : null;
    e && e("#grid").find(".table-success").removeClass("table-success");
  }
  function je(e) {
    const { jq: n, grid: r, ids: t } = R();
    if (!n || !r) return;
    let s = null;
    for (const ee of t) {
      const M = _e(r.jqGrid("getRowData", ee));
      if (M && e.indexOf(M) >= 0) {
        const te = r.find("#" + n.escapeSelector(String(ee)));
        te.addClass("table-success"), s || (s = te);
      }
    }
    if (!s) return;
    const d = s.closest(".ui-jqgrid-bdiv");
    if (!d.length) return;
    const p = s[0].offsetTop, j = d.scrollTop(), A = d.height(), G = s.outerHeight();
    (p < j || p + G > j + A) && d.stop().animate({ scrollTop: p - A / 2 + G / 2 }, 200);
  }
  function ke(e) {
    const n = he();
    n && (n.textContent = e.tooltip ? e.tooltip.join(`
`) : e.name, n.style.display = "block"), je(e.operationNames || [e.name]);
  }
  function ye() {
    const e = he(), n = typeof window < "u" ? window.jQuery : null, r = b.event;
    if (!e || !n || !r) return;
    const t = n(e).outerWidth(), s = n(e).outerHeight();
    let d = r.clientX + 10, p = r.clientY - 32;
    d + t > window.innerWidth && (d = r.clientX - t - 10), p + s > window.innerHeight && (p = r.clientY - s - 8), p < 0 && (p = r.clientY + 16), e.style.left = d + "px", e.style.top = p + "px";
  }
  function J() {
    const e = he();
    e && (e.style.display = "none"), Ne();
  }
  function Xe(e) {
    if (!w || !C) return;
    const n = w.attr("viewBox");
    if (!n) return;
    const [r, t, s, d] = n.split(/[\s,]+/).map(Number), p = X.scale || 1, [j, A] = X.translate || [0, 0], G = e.x * p + j, ee = e.y * p + A, M = 60;
    if (G > r + M && G < r + s - M && ee > t + M && ee < t + d - M)
      return;
    const te = r + s / 2 - e.x * p, se = t + d / 2 - e.y * p;
    C.translate([te, se]), X = { translate: [te, se], scale: p };
    const Be = "translate(" + te + "," + se + ") scale(" + p + ")";
    for (const Ie of [O, z])
      Ie && Ie.transition().duration(300).attr("transform", Be);
  }
  function me(e, n) {
    B && B.each(function(r) {
      if (!r || !(r.id === e.id || r.operationNames && r.operationNames.indexOf(n) >= 0)) return;
      const s = b.select(this);
      this.style.setProperty(
        "--node-translate",
        s.attr("transform") || "translate(0,0)"
      ), s.classed("path-node-highlight", !0);
    });
  }
  function we() {
    B && b.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function ve(e) {
    const n = typeof window < "u" ? window.jQuery : null;
    if (!n) return;
    const r = n("#grid").jqGrid("getRowData", n(e).attr("id")), t = _e(r);
    if (!t || !(t in x)) return;
    const s = a[x[t]];
    s && (Xe(s), me(s, t));
  }
  function D(e) {
    const n = e.currentTarget;
    Q && clearTimeout(Q), fe = n, Q = setTimeout(() => {
      Q = null, fe === n && ve(n);
    }, 1e3);
  }
  function Qe() {
    Q && (clearTimeout(Q), Q = null), fe = null, we();
  }
  function Me() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || K || (e(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", D), e(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", Qe), K = !0);
  }
  function Pe() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || !K || (e(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), e(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), K = !1);
  }
  function be() {
    const e = N();
    if (!e) return null;
    const n = typeof getComputedStyle == "function" ? getComputedStyle(e) : null, r = n ? (parseFloat(n.paddingLeft) || 0) + (parseFloat(n.paddingRight) || 0) : 0, t = n ? (parseFloat(n.paddingTop) || 0) + (parseFloat(n.paddingBottom) || 0) : 0;
    return {
      el: e,
      width: Math.max(200, (e.clientWidth || 800) - r),
      height: Math.max(150, (e.clientHeight || 400) - t)
    };
  }
  function Oe(e) {
    let n = e.halfW || 52, r = e.halfH || 14;
    return (e.type === "routing" || e.type === "alternate" || e.type === "split") && e.numsuboperations > 0 && (e.type === "alternate" || e.type === "split" ? r = 13 * (2 + e.numsuboperations) : r = 13 * 1.4), [n, r];
  }
  function k() {
    if (!w) return;
    const e = be();
    if (!e) return;
    let n = 1 / 0, r = -1 / 0, t = 1 / 0, s = -1 / 0;
    for (const M of a) {
      if (!F[M.id]) continue;
      const [te, se] = Oe(M);
      M.x - te < n && (n = M.x - te), M.x + te > r && (r = M.x + te), M.y - se < t && (t = M.y - se), M.y + se > s && (s = M.y + se);
    }
    if (!isFinite(n) || !isFinite(t)) return;
    t -= 50;
    const d = 40;
    let p = n - d, j = t - d, A = r - n + 2 * d, G = s - t + 2 * d;
    const ee = e.width / e.height;
    if (A / G < ee) {
      const M = G * ee;
      p -= (M - A) / 2, A = M;
    } else {
      const M = A / ee;
      j -= (M - G) / 2, G = M;
    }
    w.attr("width", e.width).attr("height", e.height).attr("viewBox", p + " " + j + " " + A + " " + G), e.el.scrollTop = 0, e.el.scrollLeft = 0;
  }
  function Z() {
    if (!w) return;
    const e = be();
    e && (w.attr("width", e.width), k());
  }
  function T() {
    if (L && (clearTimeout(L), L = null), !!re) {
      try {
        re.disconnect();
      } catch {
      }
      re = null;
    }
  }
  function ce() {
    T();
    const e = N();
    !e || typeof ResizeObserver > "u" || (re = new ResizeObserver(() => {
      L && clearTimeout(L), L = setTimeout(() => {
        L = null, Z();
      }, 120);
    }), re.observe(e));
  }
  function I(e, n) {
    const r = {}, t = [e];
    for (r[e] = !0; t.length; ) {
      const s = t.pop();
      for (const d of m) {
        const p = d.source.id, j = d.target.id;
        let A = -1;
        n ? j === s && (A = p) : p === s && (A = j), A >= 0 && !r[A] && (r[A] = !0, t.push(A));
      }
    }
    return r;
  }
  function qe(e) {
    const n = {};
    for (const r of a) r.level === e && (n[r.id] = !0);
    return n;
  }
  function pe(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || t.parent < 0) continue;
        const s = a[t.parent];
        if (!(!s || s.type !== "routing")) {
          e[s.id] || (e[s.id] = !0, r = !0);
          for (const d of a)
            if (d.parent === s.id) {
              e[d.id] || (e[d.id] = !0, r = !0);
              const p = I(d.id, n);
              for (const j in p)
                e[j] || (e[j] = !0, r = !0);
            }
        }
      }
    }
    return e;
  }
  function bt(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || t.parent < 0) continue;
        const s = a[t.parent];
        if (!s || s.type !== "routing") continue;
        const d = I(t.id, !0);
        for (const p in d) {
          const j = a[parseInt(p)];
          j && j.type === "buffer" && !n[p] && !e[p] && (e[p] = !0, r = !0);
        }
      }
    }
    return e;
  }
  function xt(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || !ie(t)) continue;
        const s = I(t.id, !0);
        for (const d in s)
          !n[d] && !e[d] && (e[d] = !0, r = !0);
      }
    }
    return e;
  }
  function Ke(e, n) {
    for (const r of a) {
      if (r.type !== "resource" || n && n[r.id]) continue;
      let t = !0, s = !1;
      for (const d of m)
        if (d.type === "load" && d.target.id === r.id && (s = !0, !e[d.source.id])) {
          t = !1;
          break;
        }
      s && t && (e[r.id] = !0);
    }
    return e;
  }
  function Je(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (e[t.id] || n && n[t.id] || !ie(t)) continue;
        let s = !1, d = !0;
        for (const p of m) {
          if (p.type !== "flow") continue;
          let j = null;
          if (p.source.id === t.id && p.target.type === "buffer" ? j = p.target : p.target.id === t.id && p.source.type === "buffer" && (j = p.source), !!j && (s = !0, !e[j.id])) {
            d = !1;
            break;
          }
        }
        s && d && (e[t.id] = !0, r = !0);
      }
    }
    return e;
  }
  function Ze(e, n) {
    for (const r of a) {
      if (r.type !== "buffer" || n[r.id]) continue;
      let t = !1, s = !0;
      for (const d of m)
        if (d.type === "flow" && d.target.id === r.id && ie(d.source) && (t = !0, !e[d.source.id])) {
          s = !1;
          break;
        }
      t && s && (e[r.id] = !0);
    }
    return e;
  }
  function et() {
    for (const t of a) F[t.id] = !0;
    const e = {};
    let n = null, r = null;
    for (const t in l)
      l[t] && (n === null || parseFloat(t) < n) && (n = parseFloat(t));
    for (const t in _)
      _[t] && (r === null || parseFloat(t) > r) && (r = parseFloat(t));
    if (n !== null) {
      let t = {};
      const s = qe(n);
      for (const d in s) e[d] = !0;
      for (const d in s) {
        const p = I(parseInt(d), !0);
        for (const j in p) s[j] || (t[j] = !0);
      }
      t = pe(t, !0), t = Ze(t, e), t = Je(t, e), t = Ke(t, e);
      for (const d in t)
        e[d] || (F[d] = !1);
    }
    if (r !== null) {
      let t = {};
      const s = qe(r), d = {};
      for (const p in s) {
        e[p] = !0;
        const j = I(parseInt(p), !0);
        for (const A in j) d[A] = !0;
      }
      for (const p in s) {
        const j = I(parseInt(p), !1);
        for (const A in j) s[A] || (t[A] = !0);
      }
      t = pe(t, !1), t = xt(t, d), t = bt(t, d), t = Ze(t, e), t = Je(t, e), t = Ke(t, e);
      for (const p in t)
        e[p] || (F[p] = !1);
    }
    B && B.style("display", (t) => F[t.id] ? null : "none"), $ && $.style(
      "display",
      (t) => F[t.source.id] && F[t.target.id] ? null : "none"
    ), E && (E.style("display", (t) => {
      for (const s in l)
        if (l[s] && t.level > parseFloat(s)) return "none";
      for (const s in _)
        if (_[s] && t.level < parseFloat(s)) return "none";
      return null;
    }), E.selectAll("line.level-upstream-vertical").style(
      "display",
      (t) => t.show_upstream && !l[t.level] ? null : "none"
    ), E.selectAll("line.level-downstream-vertical").style(
      "display",
      (t) => t.show_downstream && !_[t.level] ? null : "none"
    )), tt();
  }
  function _t(e, n) {
    const r = n === "upstream" ? l : _;
    if (r[e]) delete r[e];
    else {
      for (const t in r) r[t] && delete r[t];
      r[e] = !0;
    }
    et();
  }
  function Se(e, n) {
    b.event.stopPropagation(), _t(e.level, n);
  }
  function kt(e) {
    if (e.parent >= 0 && e.suboperindex >= 0) {
      const n = a[e.parent], r = n && n.halfW ? 2 * n.halfW : 105, t = n && n.numsuboperations > 0 ? n.numsuboperations : 1, s = 8, d = 4, p = (r - 2 * s) / t;
      e._subopW = p - 2 * d;
    }
    return "translate(" + e.x + " " + e.y + ")";
  }
  function $t(e) {
    const n = 2 * e.alpha / 10;
    B.attr("transform", (r) => {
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
      ].includes(r.type))
        if (r.parent >= 0)
          if (r.suboperindex < 0)
            r.x = a[r.parent].x, r.y = a[r.parent].y + (r.suboperindex + a[r.parent].numsuboperations + 1) * 30 - 5;
          else {
            const t = a[r.parent], s = t && t.halfW ? 2 * t.halfW : 105, d = s / 2, p = 8;
            r.y = a[r.parent].y, r.x = a[r.parent].x - d + p + (r.suboperindex - 0.5) * (s - 2 * p) / a[r.parent].numsuboperations;
          }
        else
          r.x = g * (0.5 + y - r.level), r.type !== "buffer" && (r.y += (1e3 - r.y) * n);
      else r.parent < 0 && (r.type !== "resource" && (r.x = g * (0.5 + y - r.level)), r.y += (1e3 - r.y) * n);
      return kt(r);
    }), Ft();
  }
  function Ft() {
    $ && $.attr("d", function(e) {
      const n = e.source, r = e.target, t = (n.x + r.x) / 2;
      return `M${n.x},${n.y} C${t},${n.y} ${t},${r.y} ${r.x},${r.y}`;
    });
  }
  function tt() {
    if (!E) return;
    let e = 1 / 0;
    for (const r of a) {
      let t = r.y;
      r.type === "resource" ? t = r.y - (r.halfH || 14) : (r.type === "routing" || r.type === "alternate" || r.type === "split") && r.numsuboperations && (t = r.type === "routing" ? r.y - 40 : r.y - 13), t < e && (e = t);
    }
    isFinite(e) || (e = 60);
    const n = e - 40;
    E.attr("transform", (r) => "translate(" + r.x + " " + n + ")");
  }
  function rt(e) {
    const n = b, r = N();
    if (!n || !r) return;
    a = [], m = [], x = {}, P = {}, h = {}, c = {}, u = 0, y = 0;
    for (const o in l) delete l[o];
    for (const o in _) delete _[o];
    const t = e && e.rows || [];
    let s = -1;
    const d = {};
    for (const o of t) {
      const S = o.operation || o.item || o.id;
      if (!S || S in x && o.type !== "purchase") continue;
      const V = parseInt(o.realdepth) || 0;
      c[V] = !0, V < u && (u = V), V > y && (y = V);
      let $e = -1;
      o.parentoper != null && o.parentoper in x && ($e = x[o.parentoper]);
      let le = "operation";
      (o.alternate === "true" || o.alternate === !0) && (le = "operation_alternate"), ["alternate", "routing", "split"].includes(o.type) ? le = o.type : o.type === "purchase" ? le = "itemsupplier" : o.type === "distribution" && (le = o.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const De = o.numsuboperations != null ? Math.abs(parseInt(o.numsuboperations)) : 0;
      let Y = -1;
      if (le === "itemsupplier" && Array.isArray(o.buffers)) {
        const H = o.buffers.map((W) => W[0]).sort().join("|");
        H && H in d && (Y = d[H]);
      }
      if (Y < 0)
        s += 1, Y = a.push({
          id: s,
          level: V,
          name: S,
          operationNames: [S],
          item: o.item || S,
          tooltip: o.type === "purchase" ? [S.replace(" from ", ` from:
`) + " (" + (o.priority || 1) + ")"] : [S],
          weight: 1,
          type: le,
          parent: $e,
          suboperindex: o.suboperation != null ? parseInt(o.suboperation) : 0,
          numsuboperations: De,
          halfW: 52,
          halfH: 13,
          y: 1e3 + s,
          charge: $e > -1 ? 0 : -200
        }) - 1;
      else if (le === "itemsupplier") {
        const H = S.split(" from "), W = (H.length > 1 ? H[1] : S) + " (" + (o.priority || 1) + ")", xe = a[Y];
        xe.tooltip.indexOf(W) < 0 && xe.tooltip.push(W), xe.operationNames.indexOf(S) < 0 && xe.operationNames.push(S);
      }
      if (x[S] = a[Y].id, Array.isArray(o.blockedby))
        for (const H of o.blockedby)
          H && H[0] in x && m.push({ source: a[x[H[0]]], target: a[Y], type: "depends" });
      if (Array.isArray(o.blocking))
        for (const H of o.blocking)
          H && H[0] in x && m.push({ source: a[Y], target: a[x[H[0]]], type: "depends" });
      if (Array.isArray(o.resources))
        for (const H of o.resources) {
          const W = H && H[0];
          W && (W in P || (s += 1, P[W] = a.push({
            id: s,
            level: V,
            name: W,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + s,
            charge: -200
          }) - 1), m.push({ source: a[Y], target: a[P[W]], type: "load" }));
        }
      if (Array.isArray(o.buffers))
        for (const H of o.buffers) {
          const W = H && H[0];
          if (!W) continue;
          const xe = H[1] > 0, ot = H[2] === "infinite", Fe = xe ? V - 0.5 : V + 0.5;
          if (Fe < u && (u = Fe), Fe > y && (y = Fe), W in h) {
            const Ge = a[h[W]];
            Ge.level < Fe && (Ge.level = Fe), ot && (Ge.infinite = !0), xe ? m.push({ source: a[Y], target: a[h[W]], type: "flow" }) : m.push({ source: a[h[W]], target: a[Y], type: "flow" });
          } else
            s += 1, h[W] = a.push({
              id: s,
              level: Fe,
              name: W,
              weight: 1,
              type: "buffer",
              infinite: ot,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, xe ? m.push({ source: a[Y], target: a[h[W]], type: "flow" }) : m.push({ source: a[h[W]], target: a[Y], type: "flow" });
        }
    }
    if (!a.length) return;
    let p = !0, j = 50;
    for (; p && j-- > 0; ) {
      p = !1;
      for (const o of m) {
        if (o.type !== "flow" && o.type !== "depends") continue;
        const S = o.source, V = o.target;
        if (o.type === "depends" && S.parent >= 0 && S.parent === V.parent) continue;
        let $e = S.level;
        S.parent >= 0 && a[S.parent] && ($e = Math.max($e, a[S.parent].level));
        let le = V.level;
        if (V.parent >= 0 && a[V.parent] && (le = Math.max(le, a[V.parent].level)), $e > le) continue;
        const De = S.type === "buffer" || V.type === "buffer" ? 0.5 : 1, Y = le + De;
        let H = S;
        S.parent >= 0 && a[S.parent] && (H = a[S.parent]), H.level < Y && (H.level = Y, Y > y && (y = Y), p = !0);
      }
    }
    const A = {};
    for (const o of a) A[o.level] = !0;
    const G = Object.keys(A).map(parseFloat).sort((o, S) => o - S), ee = {};
    for (let o = 0; o < G.length; o++) ee[G[o]] = o * 0.5;
    for (const o of a) o.level = ee[o.level];
    const M = {};
    for (const o in c) {
      const S = parseFloat(o);
      ee[S] !== void 0 && (M[ee[S]] = !0);
    }
    c = M, u = G.length > 0 ? 0 : u, y = G.length > 0 ? (G.length - 1) * 0.5 : y, r.innerHTML = "", q();
    const te = be(), se = te ? te.width : r.clientWidth || 800, Be = 2e3;
    g = se / (y - u + 1), g < 500 && (g = 500);
    for (const o of a) o.x = g * (0.5 + y - o.level);
    ae = n.layout.force().charge((o) => o.charge || -200).linkDistance(70).size([se, Be]).nodes(a).links(m).start(), w = n.select(r).append("svg").attr("width", se).attr("height", Be).attr("preserveAspectRatio", "xMinYMin meet"), O = w.append("g");
    const Ie = w.append("defs"), nt = (o, S) => {
      Ie.append("marker").attr("id", o).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", S);
    };
    nt("path-arrow", "#475569"), nt("path-arrow-load", "#94a3b8"), $ = O.selectAll("path.graphlink").data(m).enter().append("path").attr("class", (o) => "graphlink " + o.type).attr("fill", "none").attr(
      "stroke",
      (o) => o.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (o) => o.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (o) => o.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (o) => o.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), B = O.selectAll("g.path-node").data(a).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(o) {
      n.event && n.event.defaultPrevented || (window.location.href = `${i}/detail/input/${ze(o)}/${window.admin_escape(o.name)}/`);
    }).on("mouseover", function(o) {
      ke(o);
    }).on("mousemove", function() {
      ye();
    }).on("mouseout", function() {
      const o = b.event;
      o && o.relatedTarget && this.contains(o.relatedTarget) || J();
    }).call(ae.drag), B.filter((o) => o.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (o) => de(o.type)), B.filter((o) => o.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (o) => de(o.type)), B.filter((o) => o.type !== "resource" && o.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (o) => de(o.type)), B.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((o) => o.name && o.name.length > 16 ? o.name.slice(0, 15) + "…" : o.name), ae.on("tick", $t), Rt(), C = n.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      X = {
        translate: [n.event.translate[0], n.event.translate[1]],
        scale: n.event.scale
      };
      const o = "translate(" + X.translate + ") scale(" + X.scale + ")";
      O.attr("transform", o), z && z.attr("transform", o);
    }), w.call(C).on("dblclick.zoom", null), et(), Me(), ce(), k();
  }
  function Rt(e) {
    const n = [];
    for (const t in c) n.push(parseFloat(t));
    n.sort((t, s) => t - s);
    const r = [];
    for (let t = 0; t < n.length; t++)
      r.push({
        level: n[t],
        x: g * (0.5 + y - n[t]),
        y: 900,
        show_upstream: t < n.length - 1,
        show_downstream: t > 0
      });
    z = w.append("svg:g"), E = z.selectAll("g.level-control").data(r).enter().append("svg:g").attr("class", "level-control").attr("transform", (t) => "translate(" + t.x + " " + t.y + ")"), E.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Se(t, "upstream")).append("svg:title").text(f("Collapse/expand upstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Se(t, "upstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Se(t, "upstream")), E.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Se(t, "downstream")).append("svg:title").text(f("Collapse/expand downstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Se(t, "downstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Se(t, "downstream")), tt();
  }
  return {
    id: "path",
    globals: { reslistfmt: ne },
    mount(e, n) {
      if (e && (v = e), n)
        try {
          rt(n);
        } catch (r) {
          console.error("Failed to draw the supply path graph", r);
        }
    },
    update(e) {
      if (e)
        try {
          rt(e);
        } catch (n) {
          console.error("Failed to draw the supply path graph", n);
        }
    },
    resize: Z,
    destroy(e = null) {
      if (Pe(), T(), Q && (clearTimeout(Q), Q = null), fe = null, J(), we(), ae && ae.stop(), w)
        try {
          w.remove();
        } catch {
        }
      try {
        vt(e || v);
      } catch {
      }
      B = null, $ = null, E = null, z = null, w = null, O = null, X = { translate: [0, 0], scale: 1 }, (!e || e === v) && (v = null);
    }
  };
}
function ur({ prefix: i = "", t: f = (b) => b } = {}) {
  function b(h) {
    let c = parseInt(h.color);
    if (h.inventory_item || h.leadtime) {
      if (!isNaN(c))
        return c >= 100 && c < 999999 ? "#008000" : c === 0 ? "#f00" : c === 999999 ? "white" : (c = Math.round(c / 100 * 255), "rgb(255," + c + ",0)");
    } else {
      const u = Math.round(parseInt(h.delay) / 8640) / 10;
      if (parseInt(h.criticality) === 999) return "#f00";
      if (u < 0 || u === 0) return "#008000";
      if (u > 0)
        return c > 100 || c < 0 ? "#f00" : "rgb(255," + Math.round(c / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function a(h) {
    return typeof h == "string" || h instanceof String ? h.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : h;
  }
  function m(h, c, u) {
    const y = window.gantt, g = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, w = window.jQuery("#jqgh_grid_operationplans").width() || 1, O = w / 1e4, B = 1e4 / w * 0.5, $ = [], E = (u.operationplans || []).slice().sort((C, z) => {
      const X = Number(C.start_ts ?? C.startdate ?? C.x ?? 0), re = Number(z.start_ts ?? z.startdate ?? z.x ?? 0);
      if (X !== re) return X - re;
      const L = Number(C.end_ts ?? C.enddate ?? (C.x ?? 0) + (C.w ?? 0)), Q = Number(z.end_ts ?? z.enddate ?? (z.x ?? 0) + (z.w ?? 0));
      if (L !== Q) return L - Q;
      const fe = Number(C.x) || 0, K = Number(z.x) || 0;
      if (fe !== K) return fe - K;
      const l = Number(C.w) || 0, _ = Number(z.w) || 0;
      return l !== _ ? l - _ : String(C.reference || "").localeCompare(String(z.reference || ""));
    }), ae = [];
    for (const C of E) {
      const z = Number(C.x) || 0, X = Math.max(Number(C.w) || 0, 1), re = z + X;
      let L = 0;
      for (; L < $.length; ++L)
        if (z >= $[L] - B) {
          $[L] = re;
          break;
        }
      L >= $.length && $.push(re);
      const Q = g[C.type] || "";
      let K = `<a href="${Q ? `${i}/data/input/${Q}/?reference=${encodeURIComponent(String(C.reference || ""))}` : "#"}"><rect class="opplan" x="${z}" y="${-L * y.rowsize}" fill="${b(C)}" width="${X}" height="${y.rowsize - 3}"`;
      C.status === "proposed" && (K += ' fill-opacity="0.5"');
      for (const [l, _] of Object.entries(C))
        _ != null && (l === "w" || l === "x" || (K += ` data-${l}="${a(String(_))}"`));
      K += "/></a>", ae.push(K);
    }
    return ae.push(
      `<line x1="${u.due}" y1="${y.rowsize}" x2="${u.due}" y2="-${$.length * y.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ae.push(
      `<line x1="${u.current}" y1="${y.rowsize}" x2="${u.current}" y2="-${$.length * y.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${y.rowsize * $.length + 3}px"><g class="transformer" transform="scale(${O},1) translate(0, ${($.length - 1) * y.rowsize + 3})" title="${$.length}">` + ae.join(`
`) + "</g></svg>";
  }
  function x(h) {
    if (h === void 0 || h === "") return "";
    let c = "";
    for (const u in h)
      c += h[u] + `<a href="${i}/detail/input/resource/` + window.admin_escape(h[u]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return c;
  }
  function P() {
    const h = this, c = ($) => window.jQuery(h).attr("data-" + $), u = window.gettext || (($) => $);
    let y = "", g = Math.round(parseFloat(parseInt(c("delay"))) / 8640) / 10;
    g < 0.1 ? g = "" + -g + " days early" : g > 0.1 ? g = "" + g + " days late" : g = "on time", c("description") && (y += u("description") + ": " + c("description") + "<br>"), c("batch") && (y += u("batch") + ": " + c("batch") + "<br>");
    const w = c("type"), O = ($) => window.grid ? window.grid.formatNumber($) : $, B = ($) => u($) + "<br>" + (c("operation") ? c("operation") + "<br>" : "") + u("reference") + ": " + c("reference") + "<br>" + y + u("start") + ": " + c("startdate") + "<br>" + u("end") + ": " + c("enddate") + "<br>" + u("quantity") + ": " + O(parseFloat(c("quantity"))) + "<br>" + (c("required_quantity") != null ? u("required quantity") + ": " + O(parseFloat(c("required_quantity"))) + "<br>" : "") + u("criticality") + ": " + c("criticality") + "<br>" + u("delay") + ": " + g + "<br>" + u("status") + ": " + u(c("status")) + "<br>";
    return w === "MO" ? B("manufacturing order") : w === "WO" ? B("work order") : w === "PO" ? B("purchase order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("supplier") ? u("supplier") + ": " + c("supplier") + "<br>" : "")
    ) : w === "DO" ? B("distribution order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("origin") ? u("origin") + ": " + c("origin") + "<br>" : "")
    ) : w === "STCK" ? u("inventory") + "<br>" + c("item") + " @ " + c("location") + "<br>" + u("quantity") + ": " + O(parseFloat(c("quantity"))) + "<br>" : w === "DLVR" ? u("customer delivery") + "<br>" + y + c("item") + " @ " + c("location") + "<br>" + u("demand") + ": " + c("demand") + "<br>" + u("start") + ": " + c("startdate") + "<br>" + u("end") + ": " + c("enddate") + "<br>" + u("quantity") + ": " + O(parseFloat(c("quantity"))) + "<br>" + u("criticality") + ": " + c("criticality") + "<br>" + u("delay") + ": " + g + "<br>" + u("status") + ": " + u(c("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: m, reslistfmt: x, buildcolor: b, escapeAttribute: a, buildtooltip: P },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(h) {
      if (window.jQuery("#curerror").html(""), h.rows && h.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(f("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: P,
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
const lt = Zt(Kt, "forecast"), He = Jt(Xt, "forecast"), fr = [
  // The forecast report. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry).
  lt("/forecast/", "forecast-overview", "freppledb.forecast.views.OverviewReport", (i) => st(i)),
  lt("/forecast/:name(.+)/", "forecast-overview-detail", "freppledb.forecast.views.OverviewReport", (i) => st(i)),
  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: "/forecast/editor/",
    name: "forecast-editor",
    component: it,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: it,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  He("/data/forecast/forecast/", "forecast-list", "freppledb.forecast.views.ForecastList"),
  He("/data/forecast/measure/", "forecast-measure-list", "freppledb.forecast.views.MeasureList"),
  He("/forecast/demand/", "forecast-demand-list", "freppledb.forecast.views.OrderReport"),
  // The forecast constraint report.
  He("/constraintforecast/:name(.+)/", "forecast-constraint", "freppledb.forecast.views.ConstraintReport"),
  // The pegging tree of a forecast.
  He("/demandpegging/forecast/:name(.+)/", "forecast-demandpegging", "freppledb.forecast.views.PeggingReport", null, (i) => ur(i)),
  // The supply path of a forecast.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: Qt,
    props: { treeFactory: (i) => cr(i) },
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.UpstreamForecastPath" }
  }
], dr = "/spa/api/forecast/context/", gr = { app: "forecast", routes: fr, contextPath: dr };
export {
  dr as contextPath,
  gr as default,
  fr as routes
};
