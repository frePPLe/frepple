import { ref as Ce, onMounted as lt, onBeforeUnmount as ct, openBlock as me, createBlock as Ve, unref as X, withCtx as xt, createElementVNode as ge, normalizeStyle as _t, createElementBlock as je, createTextVNode as ut, toDisplayString as We, withModifiers as ft, createCommentVNode as dt, withDirectives as kt, vShow as Rt } from "vue";
import { FreppleGrid as $t, useReportScreen as Ft, NotFound as qt, t as Le, useSpaStore as Tt, apiGet as jt, fetchReportPreferences as St, callWidget as ot, publishPreferences as Mt, PivotReportView as Ht, GridReportView as Ct } from "@spa";
import { useRoute as At } from "vue-router";
const Nt = { style: { "text-align": "center" } }, Ge = 150, zt = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(l) {
    const h = Ce(null);
    function b() {
      return typeof window > "u" ? 345 : Math.max(Ge, Math.min(345, window.innerHeight - 340));
    }
    function a() {
      return typeof window > "u" ? 1 / 0 : Math.max(Ge, window.innerHeight - 150);
    }
    const v = Ce(b());
    let _ = !1, O = 0, p = 0;
    function c(y) {
      _ = !0, O = y.clientY, p = v.value;
      try {
        y.target.setPointerCapture(y.pointerId);
      } catch {
      }
      y.preventDefault();
    }
    function u(y) {
      if (!_) return;
      const B = p + (y.clientY - O);
      v.value = Math.max(Ge, Math.min(a(), B));
    }
    function g() {
      _ = !1;
    }
    function m() {
      v.value > a() && (v.value = a());
    }
    return lt(() => {
      window.addEventListener("pointermove", u), window.addEventListener("pointerup", g), window.addEventListener("resize", m);
    }), ct(() => {
      window.removeEventListener("pointermove", u), window.removeEventListener("pointerup", g), window.removeEventListener("resize", m);
    }), (y, B) => (me(), Ve(X($t), {
      meta: l.meta,
      origin: l.origin,
      search: l.search,
      "tree-factory": l.treeFactory
    }, {
      "before-table": xt(() => [
        ge("div", {
          ref_key: "graphHost",
          ref: h,
          "data-d3-path": "",
          id: "svggraph",
          style: _t({ clear: "both", height: v.value + "px", overflow: "hidden" })
        }, null, 4),
        ge("div", Nt, [
          ge("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: c
          }, null, 32)
        ]),
        B[0] || (B[0] = ge("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search", "tree-factory"]));
  }
}, Ot = {
  key: 0,
  class: "text-center mt-5"
}, Bt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, It = {
  __name: "PathReportView",
  props: {
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(l) {
    const { meta: h, loading: b, error: a, isNotFound: v, reload: _, origin: O, search: p } = Ft(["path"]);
    return (c, u) => (me(), je("div", null, [
      X(b) ? (me(), je("div", Ot, [...u[1] || (u[1] = [
        ge("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : X(v) ? (me(), Ve(X(qt), { key: 1 })) : X(a) ? (me(), je("div", Bt, [
        ut(We(X(Le)("Failed to load this report.")) + " ", 1),
        ge("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: u[0] || (u[0] = ft((...g) => X(_) && X(_)(...g), ["prevent"]))
        }, We(X(Le)("Retry")), 1)
      ])) : X(h) ? (me(), Ve(zt, {
        key: 3,
        meta: X(h),
        origin: X(O),
        search: X(p),
        "tree-factory": l.treeFactory
      }, null, 8, ["meta", "origin", "search", "tree-factory"])) : dt("", !0)
    ]));
  }
}, Pt = {
  key: 0,
  class: "text-center mt-5"
}, Wt = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Lt = "freppledb.forecast.planning", Et = "/static/forecast/main.js", Qt = "/static/forecast/main.css", at = {
  __name: "ForecastEditorView",
  setup(l) {
    const h = At(), b = Tt(), a = Ce(null), v = Ce(!1), _ = Ce(null);
    let O = !1;
    function p(m) {
      return new Promise((y, B) => {
        if (document.querySelector(`script[data-forecast-editor="${m}"]`)) {
          y();
          return;
        }
        const R = document.createElement("script");
        R.type = "module", R.src = m, R.dataset.forecastEditor = m, R.onload = () => y(), R.onerror = () => B(new Error(`failed to load ${m}`)), document.head.appendChild(R);
      });
    }
    function c(m) {
      if (document.querySelector(`link[data-forecast-editor="${m}"]`)) return;
      const y = document.createElement("link");
      y.rel = "stylesheet", y.href = m, y.dataset.forecastEditor = m, document.head.appendChild(y);
    }
    function u(m, y) {
      window.measures = m.measures || {}, window.bucketsperyear = m.bucketsperyear || [], window.currentbucket = m.currentbucket || "", window.currentdate = m.currentdate || "", window.language = b.language, window.service_token = m.token || "", window.service_url = m.proxied ? `/svc/${b.database}/` : `${location.protocol}//${m.port}/`, Mt({ preferences: y, favorites: y.favorites || {} });
    }
    async function g() {
      v.value = !0, _.value = null;
      try {
        c(Qt);
        const [m, y] = await Promise.all([
          jt(`${h.path}?format=json`, b),
          St(b, Lt),
          p(Et)
        ]);
        u(m, y), m.title && b.pushCrumb(m.title, h.fullPath), await ot("forecast:mount-request", "forecast:mounted", {
          target: a.value
        }), O = !0;
      } catch (m) {
        _.value = m, O = !1;
      } finally {
        v.value = !1;
      }
    }
    return lt(g), ct(() => {
      O && (O = !1, ot("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(() => {
      }));
    }), (m, y) => (me(), je("div", null, [
      v.value ? (me(), je("div", Pt, [...y[0] || (y[0] = [
        ge("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : _.value ? (me(), je("div", Wt, [
        ut(We(X(Le)("The forecast editor could not be loaded.")) + " ", 1),
        ge("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: ft(g, ["prevent"])
        }, We(X(Le)("Retry")), 1)
      ])) : dt("", !0),
      kt(ge("div", {
        ref_key: "host",
        ref: a
      }, null, 512), [
        [Rt, !_.value]
      ])
    ]));
  }
}, Dt = (l, h) => (b, a, v, _, O) => ({
  path: b,
  name: a,
  component: l,
  props: { formatterFactory: _, treeFactory: O },
  meta: { app: h, reportKey: v }
}), Gt = (l, h) => (b, a, v, _) => ({
  path: b,
  name: a,
  component: l,
  props: { rendererFactory: _ },
  meta: { app: h, reportKey: v }
});
function Vt(l) {
  if (l)
    try {
      if (typeof l.matches == "function" && l.matches("#graph,[data-d3-single]"))
        return l;
      if (typeof l.querySelector == "function") {
        const h = l.querySelector("#graph,[data-d3-single]");
        if (h) return h;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Ye() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Yt(l, h, b) {
  const a = Ye();
  let v = 0, _ = 0;
  if (l && (v = l.clientWidth || 0, _ = l.clientHeight || 0), (!v || !_) && a)
    try {
      !v && h && (v = a(h).width() || 0), !_ && b && (_ = a(b).height() || 0);
    } catch {
    }
  return { width: v, height: _ };
}
function Ut(l, h) {
  if (l && typeof l.querySelector == "function") {
    const a = l.querySelector(h);
    if (a && a.clientWidth) return a.clientWidth;
    if (l.clientWidth) return l.clientWidth;
  }
  const b = Ye();
  if (b)
    try {
      const a = b(h).width();
      if (a) return a;
    } catch {
    }
  return 0;
}
function Xt({ hostEl: l, singleEl: h, single: b }) {
  if (b) return h ? [h] : [];
  const a = Ye(), v = l || (typeof document < "u" ? document : null);
  if (a && v)
    try {
      if (v === document) return a("#grid").find(".graph").toArray();
      const _ = a(v).find(".graph").toArray();
      if (_.length) return _;
    } catch {
    }
  return v && typeof v.querySelectorAll == "function" ? Array.from(v.querySelectorAll(".graph")) : [];
}
function pt(l) {
  const h = l || (typeof document < "u" ? document : null);
  if (!(!h || typeof h.querySelectorAll != "function"))
    try {
      h.querySelectorAll("svg").forEach((b) => b.remove());
    } catch {
    }
}
const Fe = (l) => l && l.charAt(0).toUpperCase() + l.slice(1), Pe = (l, h) => window.grid.formatNumber(l, h), oe = (l) => window.admin_escape(l);
function Kt(l = "table") {
  return { mountRoot: null, currentMode: l || "table" };
}
function Jt(l, h, b, a) {
  l.mountRoot = h || null, b && a(b, h);
}
function Zt(l, h, b) {
  h && b(h, l.mountRoot);
}
function er(l, h) {
  try {
    pt(h || l.mountRoot);
  } catch {
  }
  l.mountRoot = null;
}
function tr(l, h) {
  l.currentMode = h || "table";
}
function it({ prefix: l = "", t: h = (p) => p, store: b = null, extra: a = {}, mode: v = "table", d3: _ = null, graph: O = null } = {}) {
  let p = [];
  const c = Kt(v);
  let u = [], g = [], m = ["", ""];
  const y = a && a.proxied ? `/svc/${b && b.database || "default"}/` : `${location.protocol}//${a.port}/`, B = a.token || "";
  function I(s, x, $) {
    u = s || [], g = x || [], p = $ || [];
    try {
      m = a.currency ? JSON.parse(a.currency) : ["", ""];
    } catch {
      m = ["", ""];
    }
    window.currency = m;
  }
  function R() {
    const s = window.jQuery, x = window.event;
    if (!x || !x.target) return;
    const $ = s(x.target).offset().left, w = s("#grid_frozen").offset().left + s("#grid_frozen").width(), q = s("#gbox_grid").offset().left + s("#gbox_grid").width();
    if ($ < w || $ + s(x.target).width() > q) {
      const z = s(".ui-jqgrid-bdiv");
      z.scrollLeft(z.scrollLeft() + $ - w - 3);
    }
  }
  function E() {
    const s = window.jQuery, x = [];
    return s(".dirty-cell").each(function() {
      const $ = window.jQuery.jgrid.getCellIndex(s(this).closest("td,th")), w = s(this).closest("tr").attr("id"), q = s("#grid").jqGrid("getRowData", w), z = s("#grid").jqGrid("getGridParam", "colModel")[$], ie = s(this).attr("data-measure"), fe = s(this).attr("tabindex");
      x.push({
        id: w,
        item: q.item,
        location: q.location,
        customer: q.customer,
        startdate: z.startdate,
        enddate: z.enddate,
        [ie]: s(this).val() ? s(this).val() : u[g[fe]].defaultvalue
      });
    }), x;
  }
  function ae(s) {
    const x = window.jQuery;
    x(s.target).addClass("dirty-cell"), window.upload.select();
  }
  function C(s, x) {
    const $ = window.jQuery;
    $.ajax({
      url: y + "forecast/detail/",
      data: JSON.stringify(s),
      type: "POST",
      headers: { Authorization: "Bearer " + B },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), $("#save i").addClass("hidden"), $(".ng-dirty").removeClass("ng-dirty"), typeof x < "u" && x();
      },
      error: window.ajaxerror
    });
  }
  function N(s, x, $) {
    let w = "";
    for (const q in g) {
      const z = u[g[q]];
      if (s[0] == 1 && z.mode_past == "edit" || s[1] == 1 && z.mode_future == "edit")
        w += '<input type="number" class="w-100 smallpadding" data-measure="' + z.key + '" value="' + (s[g[q]] === null ? "" : s[g[q]]) + '" tabindex="' + q + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (s[0] == 1 && z.mode_past == "view" || s[1] == 1 && z.mode_future == "view") {
        const ie = z.key.includes("backlog") && s[g[q]] !== null && s[g[q]] > 0;
        switch (ie && (w += "<span class='red'>"), z.formatter == "currency" ? w += m[0] + Pe(s[g[q]], 2) + m[1] : w += Pe(s[g[q]]), ie && (w += "</span>"), z.key) {
          case "orderstotal":
          case "orderstotalvalue":
            s[g[q]] != 0 && (w += `<a href="${l}/forecast/demand/?noautofilter&item__name__ico=` + oe($.item) + "&location__name__ico=" + oe($.location) + "&customer__name__ico=" + oe($.customer) + "&o=5a&due__gte=" + x.colModel.startdate + "&due__lt=" + x.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), s[2] && (w += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + h("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            s[g[q]] != 0 && (w += `<a href="${l}/forecast/demand/?noautofilter&item__name__ico=` + oe($.item) + "&location__name__ico=" + oe($.location) + "&customer__name__ico=" + oe($.customer) + "&o=5a&due__gte=" + x.colModel.startdate + "&due__lt=" + x.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            s[1] === 1 && s[g[q]] != 0 && (w += `<a href="${l}/data/input/deliveryorder/?noautofilter&item=` + oe($.item) + "&location=" + oe($.location) + "&cust=" + oe($.customer) + "&o=5a&enddate__gte=" + x.colModel.startdate + "&enddate__lt=" + x.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            s[1] === 1 && s[g[q]] != 0 && $.hasForecastRecord == "True" && (w += `<a href="${l}/demandpegging/forecast/` + oe($.forecast) + "/?noautofilter&startdate=" + x.colModel.startdate + "&enddate=" + x.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        z.editable && (w += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), w += "<br>";
      } else
        z.editable ? w += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : w += '<span class="invisible">-</span><br>';
    }
    return w;
  }
  function U(s, x = null) {
    x && (c.mountRoot = x);
    const $ = x || c.mountRoot, w = _;
    if (!w) return;
    const q = O, z = window.jQuery;
    z("#curerror").html("");
    const ie = Vt($), fe = !!ie, ne = fe ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Ae = fe ? Yt(ie, "#graph", "#graph") : { width: Ut($, "#grid_graph"), height: 80 }, pe = Ae.width - ne.left - ne.right, _e = Ae.height - ne.top - ne.bottom, F = {};
    for (const he of g) F[u[he].key] = 0;
    const Ne = [];
    let Se = 0;
    for (const he in p)
      Ne.push(p[he].name), Se = Math.max(p[he].name.length, Se);
    const ke = w.scale.ordinal().domain(Ne).rangeRoundBands([0, pe], 0), ye = ke.rangeBand();
    c.currentMode === "graph" && q && q.header && q.header(ne.left, ke);
    const J = w.scale.linear().rangeRound([_e, 0]);
    Xt({ hostEl: $, singleEl: ie, single: fe }).forEach((he, we) => {
      z(he).html("");
      const ve = w.select(he).append("svg").attr("class", "graphcell").attr("width", pe + ne.left + ne.right).attr("height", _e + ne.top + ne.bottom).append("g").attr("transform", "translate(" + ne.left + "," + ne.top + ")");
      let D = 0;
      const Ee = 0, Me = [];
      for (const k in p) {
        const Z = s.rows[we][p[k].name], j = { forecast: s.rows[we].forecast, bucket: k };
        for (const ce in u) j[u[ce].key] = Z[ce];
        Me.push(j), j.forecastoverride > D && ("forecastoverride" in F || "forecastoverridevalue" in F) && (D = j.forecastoverride), j.forecasttotal > D && ("forecasttotal" in F || "forecasttotalvalue" in F) && (D = j.forecasttotal), j.orderstotal > D && ("orderstotal" in F || "orderstotalvalue" in F) && (D = j.orderstotal), j.ordersplanned + j.forecastplanned > D && ("ordersplanned" in F || "ordersplannedvalue" in F) && ("forecastplanned" in F || "forecastplannedvalue" in F) ? D = j.ordersplanned + j.forecastplanned : j.ordersplanned > D && ("ordersplanned" in F || "ordersplannedvalue" in F) ? D = j.ordersplanned : j.forecastplanned > D && ("forecastplanned" in F || "forecastplannedvalue" in F) && (D = j.forecastplanned), j.backlog > D && ("backlog" in F || "backlogvalue" in F) && (D = j.backlog);
      }
      J.domain([Ee, D]);
      const ze = J(0);
      ve.selectAll("g").data(Me).enter().append("g").attr("transform", (k) => "translate(" + ke(p[k.bucket].name) + ",0)").each(function(k) {
        const Z = w.select(this);
        k.ordersopen > 0 && ("ordersopen" in F || "ordersopenvalue" in F) && Z.append("rect").attr("width", ye / 2).attr("height", ze - J(k.ordersopen)).attr("x", ye / 2).attr("y", J(k.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), k.ordersplanned > 0 && ("ordersplanned" in F || "ordersplannedvalue" in F) && Z.append("rect").attr("width", ye / 2).attr("y", J(k.ordersplanned)).attr("height", ze - J(k.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), k.forecastplanned > 0 && ("forecastplanned" in F || "forecastplannedvalue" in F) && Z.append("rect").attr("width", ye / 2).attr("y", J(k.forecastplanned + k.ordersplanned)).attr("height", J(k.ordersplanned) - J(k.forecastplanned + k.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), Z.append("rect").attr("height", _e).attr("width", ye).attr("fill-opacity", 0).on("click", function() {
          w.event.defaultPrevented || k.orderstotal === 0 || (w.select("#tooltip").style("display", "none"), window.location = `${l}/forecast/demand/?noautofilter&item__name__ico=` + oe(s.rows[we].item) + "&location__name__ico=" + oe(s.rows[we].location) + "&customer__name__ico=" + oe(s.rows[we].customer) + "&o=5a&due__gte=" + p[k.bucket].startdate + "&o=5a&due__lt=" + p[k.bucket].enddate, w.event.stopPropagation());
        }).on("mouseenter", function() {
          let j = '<div style="text-align:center; font-weight:bold">' + p[k.bucket].name + "</div><table>";
          for (const ce of g) {
            const P = u[ce];
            (k.future == 1 && P.mode_future != "hide" || k.past == 1 && P.mode_past != "hide") && (P.formatter == "currency" ? j += "<tr><td>" + P.name + '</td><td style="text-align:right">' + m[0] + Pe(k[P.key], 2) + m[1] + "</td></tr>" : j += "<tr><td>" + P.name + '</td><td style="text-align:right">' + Pe(k[P.key]) + "</td></tr>");
          }
          j += "</table>", q && q.showTooltip(j);
        }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
      });
      const be = (k, Z, j) => {
        const ce = w.svg.line().x((P) => ke(p[P.bucket].name) + ye / 2).y((P) => J(Z(P)));
        ve.append("svg:path").attr("class", "graphline").attr("stroke", j).attr("d", ce(Me));
      };
      ("orderstotal" in F || "orderstotalvalue" in F) && be("orderstotal", (k) => k.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in F || "forecasttotalvalue" in F || "forecastoverride" in F || "forecastoverridevalue" in F) && (be("forecasttotal", (k) => k.future == 1 ? k.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), be("forecasttotal", (k) => k.future != 1 ? k.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in F || "backlogvalue" in F) && be("backlog", (k) => k.backlog, "#090808");
      const Oe = w.svg.axis().scale(J).orient("left").tickFormat(w.format("s"));
      if (!fe && q && q.miniAxis)
        ve.append("g").attr("class", "miniaxis").call(q.miniAxis.bind(Oe));
      else {
        ve.append("g").attr("class", "y axis").call(Oe);
        const k = Math.ceil(p.length / pe * Se * 10) || 1, Z = [];
        for (const de in p) de % k === 0 && Z.push(p[de].name);
        const j = w.svg.axis().scale(ke).tickValues(Z).orient("bottom");
        ve.append("g").attr("class", "x axis").attr("transform", "translate(0," + _e + ")").call(j);
        const ce = ve.append("g"), P = [
          [Fe(h("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Fe(h("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Fe(h("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Fe(h("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Fe(h("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Fe(h("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Fe(h("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let qe = 0;
        for (const de of P)
          !(de[2] in F) && !(de[2] + "value" in F) || (ce.append("rect").attr("x", pe + 82).attr("width", 18).attr("height", 18).style("fill", de[1]).attr("transform", "translate(0," + (qe * 20 + 10) + ")"), ce.append("text").attr("x", pe + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(de[0]).attr("transform", "translate(0," + (qe * 20 + 10) + ")"), qe += 1);
      }
    });
  }
  function re(s, x) {
    Jt(c, s, x, U);
  }
  function L(s) {
    Zt(c, s, U);
  }
  function Q(s) {
    er(c, s);
  }
  function ue(s) {
    tr(c, s);
  }
  function K() {
    if (typeof window > "u" || !window.jQuery) return null;
    const s = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 55,
      height: s > 800 || s < 580 ? 280 : s - 520
    };
  }
  return {
    init: I,
    setMode: ue,
    crosses: N,
    mount: re,
    update: L,
    destroy: Q,
    singleSize: K,
    installGlobals() {
      window.assureVisible = R, window.getDirtyData = E, window.onChange = ae, window.saveData = C;
    }
  };
}
function rr({
  prefix: l = "",
  t: h = (a) => a,
  d3: b = null
} = {}) {
  let a = [], v = [], _ = {}, O = {}, p = {}, c = {}, u = 0, g = 0, m = 150, y = null, B = null, I = null, R = null, E = null, ae = null, C = null, N = null, U = { translate: [0, 0], scale: 1 }, re = null, L = null, Q = null, ue = null, K = !1;
  const s = {}, x = {}, $ = {};
  let w = null;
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
  const z = () => {
    var e, n;
    if (w) {
      if ((e = w.matches) != null && e.call(w, "#svggraph,[data-d3-single]")) return w;
      const r = (n = w.querySelector) == null ? void 0 : n.call(w, "#svggraph,[data-d3-path]");
      return r || w;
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
  function fe(e) {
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
      n += t + `<a href="${l}/detail/input/resource/` + window.admin_escape(String(t)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return n;
  }
  function Ae(e) {
    return e.type === "resource" ? "resource" : e.type === "buffer" ? "buffer" : "operation";
  }
  function pe() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function _e(e) {
    if (!e || !e.operation || typeof document > "u") return "";
    const n = document.createElement("div");
    return n.innerHTML = e.operation, (n.textContent || "").trim();
  }
  function F() {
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
  function Se(e) {
    const { jq: n, grid: r, ids: t } = F();
    if (!n || !r) return;
    let i = null;
    for (const ee of t) {
      const M = _e(r.jqGrid("getRowData", ee));
      if (M && e.indexOf(M) >= 0) {
        const te = r.find("#" + n.escapeSelector(String(ee)));
        te.addClass("table-success"), i || (i = te);
      }
    }
    if (!i) return;
    const f = i.closest(".ui-jqgrid-bdiv");
    if (!f.length) return;
    const d = i[0].offsetTop, S = f.scrollTop(), A = f.height(), G = i.outerHeight();
    (d < S || d + G > S + A) && f.stop().animate({ scrollTop: d - A / 2 + G / 2 }, 200);
  }
  function ke(e) {
    const n = pe();
    n && (n.textContent = e.tooltip ? e.tooltip.join(`
`) : e.name, n.style.display = "block"), Se(e.operationNames || [e.name]);
  }
  function ye() {
    const e = pe(), n = typeof window < "u" ? window.jQuery : null, r = b.event;
    if (!e || !n || !r) return;
    const t = n(e).outerWidth(), i = n(e).outerHeight();
    let f = r.clientX + 10, d = r.clientY - 32;
    f + t > window.innerWidth && (f = r.clientX - t - 10), d + i > window.innerHeight && (d = r.clientY - i - 8), d < 0 && (d = r.clientY + 16), e.style.left = f + "px", e.style.top = d + "px";
  }
  function J() {
    const e = pe();
    e && (e.style.display = "none"), Ne();
  }
  function Ue(e) {
    if (!y || !C) return;
    const n = y.attr("viewBox");
    if (!n) return;
    const [r, t, i, f] = n.split(/[\s,]+/).map(Number), d = U.scale || 1, [S, A] = U.translate || [0, 0], G = e.x * d + S, ee = e.y * d + A, M = 60;
    if (G > r + M && G < r + i - M && ee > t + M && ee < t + f - M)
      return;
    const te = r + i / 2 - e.x * d, se = t + f / 2 - e.y * d;
    C.translate([te, se]), U = { translate: [te, se], scale: d };
    const Be = "translate(" + te + "," + se + ") scale(" + d + ")";
    for (const Ie of [B, N])
      Ie && Ie.transition().duration(300).attr("transform", Be);
  }
  function he(e, n) {
    I && I.each(function(r) {
      if (!r || !(r.id === e.id || r.operationNames && r.operationNames.indexOf(n) >= 0)) return;
      const i = b.select(this);
      this.style.setProperty(
        "--node-translate",
        i.attr("transform") || "translate(0,0)"
      ), i.classed("path-node-highlight", !0);
    });
  }
  function we() {
    I && b.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function ve(e) {
    const n = typeof window < "u" ? window.jQuery : null;
    if (!n) return;
    const r = n("#grid").jqGrid("getRowData", n(e).attr("id")), t = _e(r);
    if (!t || !(t in _)) return;
    const i = a[_[t]];
    i && (Ue(i), he(i, t));
  }
  function D(e) {
    const n = e.currentTarget;
    Q && clearTimeout(Q), ue = n, Q = setTimeout(() => {
      Q = null, ue === n && ve(n);
    }, 1e3);
  }
  function Ee() {
    Q && (clearTimeout(Q), Q = null), ue = null, we();
  }
  function Me() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || K || (e(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", D), e(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", Ee), K = !0);
  }
  function ze() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || !K || (e(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), e(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), K = !1);
  }
  function be() {
    const e = z();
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
    if (!y) return;
    const e = be();
    if (!e) return;
    let n = 1 / 0, r = -1 / 0, t = 1 / 0, i = -1 / 0;
    for (const M of a) {
      if (!$[M.id]) continue;
      const [te, se] = Oe(M);
      M.x - te < n && (n = M.x - te), M.x + te > r && (r = M.x + te), M.y - se < t && (t = M.y - se), M.y + se > i && (i = M.y + se);
    }
    if (!isFinite(n) || !isFinite(t)) return;
    t -= 50;
    const f = 40;
    let d = n - f, S = t - f, A = r - n + 2 * f, G = i - t + 2 * f;
    const ee = e.width / e.height;
    if (A / G < ee) {
      const M = G * ee;
      d -= (M - A) / 2, A = M;
    } else {
      const M = A / ee;
      S -= (M - G) / 2, G = M;
    }
    y.attr("width", e.width).attr("height", e.height).attr("viewBox", d + " " + S + " " + A + " " + G), e.el.scrollTop = 0, e.el.scrollLeft = 0;
  }
  function Z() {
    if (!y) return;
    const e = be();
    e && (y.attr("width", e.width), k());
  }
  function j() {
    if (L && (clearTimeout(L), L = null), !!re) {
      try {
        re.disconnect();
      } catch {
      }
      re = null;
    }
  }
  function ce() {
    j();
    const e = z();
    !e || typeof ResizeObserver > "u" || (re = new ResizeObserver(() => {
      L && clearTimeout(L), L = setTimeout(() => {
        L = null, Z();
      }, 120);
    }), re.observe(e));
  }
  function P(e, n) {
    const r = {}, t = [e];
    for (r[e] = !0; t.length; ) {
      const i = t.pop();
      for (const f of v) {
        const d = f.source.id, S = f.target.id;
        let A = -1;
        n ? S === i && (A = d) : d === i && (A = S), A >= 0 && !r[A] && (r[A] = !0, t.push(A));
      }
    }
    return r;
  }
  function qe(e) {
    const n = {};
    for (const r of a) r.level === e && (n[r.id] = !0);
    return n;
  }
  function de(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || t.parent < 0) continue;
        const i = a[t.parent];
        if (!(!i || i.type !== "routing")) {
          e[i.id] || (e[i.id] = !0, r = !0);
          for (const f of a)
            if (f.parent === i.id) {
              e[f.id] || (e[f.id] = !0, r = !0);
              const d = P(f.id, n);
              for (const S in d)
                e[S] || (e[S] = !0, r = !0);
            }
        }
      }
    }
    return e;
  }
  function ht(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || t.parent < 0) continue;
        const i = a[t.parent];
        if (!i || i.type !== "routing") continue;
        const f = P(t.id, !0);
        for (const d in f) {
          const S = a[parseInt(d)];
          S && S.type === "buffer" && !n[d] && !e[d] && (e[d] = !0, r = !0);
        }
      }
    }
    return e;
  }
  function mt(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || !ie(t)) continue;
        const i = P(t.id, !0);
        for (const f in i)
          !n[f] && !e[f] && (e[f] = !0, r = !0);
      }
    }
    return e;
  }
  function Xe(e, n) {
    for (const r of a) {
      if (r.type !== "resource" || n && n[r.id]) continue;
      let t = !0, i = !1;
      for (const f of v)
        if (f.type === "load" && f.target.id === r.id && (i = !0, !e[f.source.id])) {
          t = !1;
          break;
        }
      i && t && (e[r.id] = !0);
    }
    return e;
  }
  function Ke(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (e[t.id] || n && n[t.id] || !ie(t)) continue;
        let i = !1, f = !0;
        for (const d of v) {
          if (d.type !== "flow") continue;
          let S = null;
          if (d.source.id === t.id && d.target.type === "buffer" ? S = d.target : d.target.id === t.id && d.source.type === "buffer" && (S = d.source), !!S && (i = !0, !e[S.id])) {
            f = !1;
            break;
          }
        }
        i && f && (e[t.id] = !0, r = !0);
      }
    }
    return e;
  }
  function Je(e, n) {
    for (const r of a) {
      if (r.type !== "buffer" || n[r.id]) continue;
      let t = !1, i = !0;
      for (const f of v)
        if (f.type === "flow" && f.target.id === r.id && ie(f.source) && (t = !0, !e[f.source.id])) {
          i = !1;
          break;
        }
      t && i && (e[r.id] = !0);
    }
    return e;
  }
  function Ze() {
    for (const t of a) $[t.id] = !0;
    const e = {};
    let n = null, r = null;
    for (const t in s)
      s[t] && (n === null || parseFloat(t) < n) && (n = parseFloat(t));
    for (const t in x)
      x[t] && (r === null || parseFloat(t) > r) && (r = parseFloat(t));
    if (n !== null) {
      let t = {};
      const i = qe(n);
      for (const f in i) e[f] = !0;
      for (const f in i) {
        const d = P(parseInt(f), !0);
        for (const S in d) i[S] || (t[S] = !0);
      }
      t = de(t, !0), t = Je(t, e), t = Ke(t, e), t = Xe(t, e);
      for (const f in t)
        e[f] || ($[f] = !1);
    }
    if (r !== null) {
      let t = {};
      const i = qe(r), f = {};
      for (const d in i) {
        e[d] = !0;
        const S = P(parseInt(d), !0);
        for (const A in S) f[A] = !0;
      }
      for (const d in i) {
        const S = P(parseInt(d), !1);
        for (const A in S) i[A] || (t[A] = !0);
      }
      t = de(t, !1), t = mt(t, f), t = ht(t, f), t = Je(t, e), t = Ke(t, e), t = Xe(t, e);
      for (const d in t)
        e[d] || ($[d] = !1);
    }
    I && I.style("display", (t) => $[t.id] ? null : "none"), R && R.style(
      "display",
      (t) => $[t.source.id] && $[t.target.id] ? null : "none"
    ), E && (E.style("display", (t) => {
      for (const i in s)
        if (s[i] && t.level > parseFloat(i)) return "none";
      for (const i in x)
        if (x[i] && t.level < parseFloat(i)) return "none";
      return null;
    }), E.selectAll("line.level-upstream-vertical").style(
      "display",
      (t) => t.show_upstream && !s[t.level] ? null : "none"
    ), E.selectAll("line.level-downstream-vertical").style(
      "display",
      (t) => t.show_downstream && !x[t.level] ? null : "none"
    )), et();
  }
  function gt(e, n) {
    const r = n === "upstream" ? s : x;
    if (r[e]) delete r[e];
    else {
      for (const t in r) r[t] && delete r[t];
      r[e] = !0;
    }
    Ze();
  }
  function Te(e, n) {
    b.event.stopPropagation(), gt(e.level, n);
  }
  function yt(e) {
    if (e.parent >= 0 && e.suboperindex >= 0) {
      const n = a[e.parent], r = n && n.halfW ? 2 * n.halfW : 105, t = n && n.numsuboperations > 0 ? n.numsuboperations : 1, i = 8, f = 4, d = (r - 2 * i) / t;
      e._subopW = d - 2 * f;
    }
    return "translate(" + e.x + " " + e.y + ")";
  }
  function wt(e) {
    const n = 2 * e.alpha / 10;
    I.attr("transform", (r) => {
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
            const t = a[r.parent], i = t && t.halfW ? 2 * t.halfW : 105, f = i / 2, d = 8;
            r.y = a[r.parent].y, r.x = a[r.parent].x - f + d + (r.suboperindex - 0.5) * (i - 2 * d) / a[r.parent].numsuboperations;
          }
        else
          r.x = m * (0.5 + g - r.level), r.type !== "buffer" && (r.y += (1e3 - r.y) * n);
      else r.parent < 0 && (r.type !== "resource" && (r.x = m * (0.5 + g - r.level)), r.y += (1e3 - r.y) * n);
      return yt(r);
    }), vt();
  }
  function vt() {
    R && R.attr("d", function(e) {
      const n = e.source, r = e.target, t = (n.x + r.x) / 2;
      return `M${n.x},${n.y} C${t},${n.y} ${t},${r.y} ${r.x},${r.y}`;
    });
  }
  function et() {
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
  function tt(e) {
    const n = b, r = z();
    if (!n || !r) return;
    a = [], v = [], _ = {}, O = {}, p = {}, c = {}, u = 0, g = 0;
    for (const o in s) delete s[o];
    for (const o in x) delete x[o];
    const t = e && e.rows || [];
    let i = -1;
    const f = {};
    for (const o of t) {
      const T = o.operation || o.item || o.id;
      if (!T || T in _ && o.type !== "purchase") continue;
      const V = parseInt(o.realdepth) || 0;
      c[V] = !0, V < u && (u = V), V > g && (g = V);
      let Re = -1;
      o.parentoper != null && o.parentoper in _ && (Re = _[o.parentoper]);
      let le = "operation";
      (o.alternate === "true" || o.alternate === !0) && (le = "operation_alternate"), ["alternate", "routing", "split"].includes(o.type) ? le = o.type : o.type === "purchase" ? le = "itemsupplier" : o.type === "distribution" && (le = o.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Qe = o.numsuboperations != null ? Math.abs(parseInt(o.numsuboperations)) : 0;
      let Y = -1;
      if (le === "itemsupplier" && Array.isArray(o.buffers)) {
        const H = o.buffers.map((W) => W[0]).sort().join("|");
        H && H in f && (Y = f[H]);
      }
      if (Y < 0)
        i += 1, Y = a.push({
          id: i,
          level: V,
          name: T,
          operationNames: [T],
          item: o.item || T,
          tooltip: o.type === "purchase" ? [T.replace(" from ", ` from:
`) + " (" + (o.priority || 1) + ")"] : [T],
          weight: 1,
          type: le,
          parent: Re,
          suboperindex: o.suboperation != null ? parseInt(o.suboperation) : 0,
          numsuboperations: Qe,
          halfW: 52,
          halfH: 13,
          y: 1e3 + i,
          charge: Re > -1 ? 0 : -200
        }) - 1;
      else if (le === "itemsupplier") {
        const H = T.split(" from "), W = (H.length > 1 ? H[1] : T) + " (" + (o.priority || 1) + ")", xe = a[Y];
        xe.tooltip.indexOf(W) < 0 && xe.tooltip.push(W), xe.operationNames.indexOf(T) < 0 && xe.operationNames.push(T);
      }
      if (_[T] = a[Y].id, Array.isArray(o.blockedby))
        for (const H of o.blockedby)
          H && H[0] in _ && v.push({ source: a[_[H[0]]], target: a[Y], type: "depends" });
      if (Array.isArray(o.blocking))
        for (const H of o.blocking)
          H && H[0] in _ && v.push({ source: a[Y], target: a[_[H[0]]], type: "depends" });
      if (Array.isArray(o.resources))
        for (const H of o.resources) {
          const W = H && H[0];
          W && (W in O || (i += 1, O[W] = a.push({
            id: i,
            level: V,
            name: W,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + i,
            charge: -200
          }) - 1), v.push({ source: a[Y], target: a[O[W]], type: "load" }));
        }
      if (Array.isArray(o.buffers))
        for (const H of o.buffers) {
          const W = H && H[0];
          if (!W) continue;
          const xe = H[1] > 0, nt = H[2] === "infinite", $e = xe ? V - 0.5 : V + 0.5;
          if ($e < u && (u = $e), $e > g && (g = $e), W in p) {
            const De = a[p[W]];
            De.level < $e && (De.level = $e), nt && (De.infinite = !0), xe ? v.push({ source: a[Y], target: a[p[W]], type: "flow" }) : v.push({ source: a[p[W]], target: a[Y], type: "flow" });
          } else
            i += 1, p[W] = a.push({
              id: i,
              level: $e,
              name: W,
              weight: 1,
              type: "buffer",
              infinite: nt,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, xe ? v.push({ source: a[Y], target: a[p[W]], type: "flow" }) : v.push({ source: a[p[W]], target: a[Y], type: "flow" });
        }
    }
    if (!a.length) return;
    let d = !0, S = 50;
    for (; d && S-- > 0; ) {
      d = !1;
      for (const o of v) {
        if (o.type !== "flow" && o.type !== "depends") continue;
        const T = o.source, V = o.target;
        if (o.type === "depends" && T.parent >= 0 && T.parent === V.parent) continue;
        let Re = T.level;
        T.parent >= 0 && a[T.parent] && (Re = Math.max(Re, a[T.parent].level));
        let le = V.level;
        if (V.parent >= 0 && a[V.parent] && (le = Math.max(le, a[V.parent].level)), Re > le) continue;
        const Qe = T.type === "buffer" || V.type === "buffer" ? 0.5 : 1, Y = le + Qe;
        let H = T;
        T.parent >= 0 && a[T.parent] && (H = a[T.parent]), H.level < Y && (H.level = Y, Y > g && (g = Y), d = !0);
      }
    }
    const A = {};
    for (const o of a) A[o.level] = !0;
    const G = Object.keys(A).map(parseFloat).sort((o, T) => o - T), ee = {};
    for (let o = 0; o < G.length; o++) ee[G[o]] = o * 0.5;
    for (const o of a) o.level = ee[o.level];
    const M = {};
    for (const o in c) {
      const T = parseFloat(o);
      ee[T] !== void 0 && (M[ee[T]] = !0);
    }
    c = M, u = G.length > 0 ? 0 : u, g = G.length > 0 ? (G.length - 1) * 0.5 : g, r.innerHTML = "", q();
    const te = be(), se = te ? te.width : r.clientWidth || 800, Be = 2e3;
    m = se / (g - u + 1), m < 500 && (m = 500);
    for (const o of a) o.x = m * (0.5 + g - o.level);
    ae = n.layout.force().charge((o) => o.charge || -200).linkDistance(70).size([se, Be]).nodes(a).links(v).start(), y = n.select(r).append("svg").attr("width", se).attr("height", Be).attr("preserveAspectRatio", "xMinYMin meet"), B = y.append("g");
    const Ie = y.append("defs"), rt = (o, T) => {
      Ie.append("marker").attr("id", o).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", T);
    };
    rt("path-arrow", "#475569"), rt("path-arrow-load", "#94a3b8"), R = B.selectAll("path.graphlink").data(v).enter().append("path").attr("class", (o) => "graphlink " + o.type).attr("fill", "none").attr(
      "stroke",
      (o) => o.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (o) => o.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (o) => o.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (o) => o.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), I = B.selectAll("g.path-node").data(a).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(o) {
      n.event && n.event.defaultPrevented || (window.location.href = `${l}/detail/input/${Ae(o)}/${window.admin_escape(o.name)}/`);
    }).on("mouseover", function(o) {
      ke(o);
    }).on("mousemove", function() {
      ye();
    }).on("mouseout", function() {
      const o = b.event;
      o && o.relatedTarget && this.contains(o.relatedTarget) || J();
    }).call(ae.drag), I.filter((o) => o.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (o) => fe(o.type)), I.filter((o) => o.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (o) => fe(o.type)), I.filter((o) => o.type !== "resource" && o.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (o) => fe(o.type)), I.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((o) => o.name && o.name.length > 16 ? o.name.slice(0, 15) + "…" : o.name), ae.on("tick", wt), bt(), C = n.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      U = {
        translate: [n.event.translate[0], n.event.translate[1]],
        scale: n.event.scale
      };
      const o = "translate(" + U.translate + ") scale(" + U.scale + ")";
      B.attr("transform", o), N && N.attr("transform", o);
    }), y.call(C).on("dblclick.zoom", null), Ze(), Me(), ce(), k();
  }
  function bt(e) {
    const n = [];
    for (const t in c) n.push(parseFloat(t));
    n.sort((t, i) => t - i);
    const r = [];
    for (let t = 0; t < n.length; t++)
      r.push({
        level: n[t],
        x: m * (0.5 + g - n[t]),
        y: 900,
        show_upstream: t < n.length - 1,
        show_downstream: t > 0
      });
    N = y.append("svg:g"), E = N.selectAll("g.level-control").data(r).enter().append("svg:g").attr("class", "level-control").attr("transform", (t) => "translate(" + t.x + " " + t.y + ")"), E.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Te(t, "upstream")).append("svg:title").text(h("Collapse/expand upstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Te(t, "upstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Te(t, "upstream")), E.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Te(t, "downstream")).append("svg:title").text(h("Collapse/expand downstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Te(t, "downstream")), E.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Te(t, "downstream")), et();
  }
  return {
    id: "path",
    globals: { reslistfmt: ne },
    mount(e, n) {
      if (e && (w = e), n)
        try {
          tt(n);
        } catch (r) {
          console.error("Failed to draw the supply path graph", r);
        }
    },
    update(e) {
      if (e)
        try {
          tt(e);
        } catch (n) {
          console.error("Failed to draw the supply path graph", n);
        }
    },
    resize: Z,
    destroy(e = null) {
      if (ze(), j(), Q && (clearTimeout(Q), Q = null), ue = null, J(), we(), ae && ae.stop(), y)
        try {
          y.remove();
        } catch {
        }
      try {
        pt(e || w);
      } catch {
      }
      I = null, R = null, E = null, N = null, y = null, B = null, U = { translate: [0, 0], scale: 1 }, (!e || e === w) && (w = null);
    }
  };
}
function nr({ prefix: l = "", t: h = (b) => b } = {}) {
  function b(p) {
    let c = parseInt(p.color);
    if (p.inventory_item || p.leadtime) {
      if (!isNaN(c))
        return c >= 100 && c < 999999 ? "#008000" : c === 0 ? "#f00" : c === 999999 ? "white" : (c = Math.round(c / 100 * 255), "rgb(255," + c + ",0)");
    } else {
      const u = Math.round(parseInt(p.delay) / 8640) / 10;
      if (parseInt(p.criticality) === 999) return "#f00";
      if (u < 0 || u === 0) return "#008000";
      if (u > 0)
        return c > 100 || c < 0 ? "#f00" : "rgb(255," + Math.round(c / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function a(p) {
    return typeof p == "string" || p instanceof String ? p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : p;
  }
  function v(p, c, u) {
    const g = window.gantt, m = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, y = window.jQuery("#jqgh_grid_operationplans").width() || 1, B = y / 1e4, I = 1e4 / y * 0.5, R = [], E = (u.operationplans || []).slice().sort((C, N) => {
      const U = Number(C.start_ts ?? C.startdate ?? C.x ?? 0), re = Number(N.start_ts ?? N.startdate ?? N.x ?? 0);
      if (U !== re) return U - re;
      const L = Number(C.end_ts ?? C.enddate ?? (C.x ?? 0) + (C.w ?? 0)), Q = Number(N.end_ts ?? N.enddate ?? (N.x ?? 0) + (N.w ?? 0));
      if (L !== Q) return L - Q;
      const ue = Number(C.x) || 0, K = Number(N.x) || 0;
      if (ue !== K) return ue - K;
      const s = Number(C.w) || 0, x = Number(N.w) || 0;
      return s !== x ? s - x : String(C.reference || "").localeCompare(String(N.reference || ""));
    }), ae = [];
    for (const C of E) {
      const N = Number(C.x) || 0, U = Math.max(Number(C.w) || 0, 1), re = N + U;
      let L = 0;
      for (; L < R.length; ++L)
        if (N >= R[L] - I) {
          R[L] = re;
          break;
        }
      L >= R.length && R.push(re);
      const Q = m[C.type] || "";
      let K = `<a href="${Q ? `${l}/data/input/${Q}/?reference=${encodeURIComponent(String(C.reference || ""))}` : "#"}"><rect class="opplan" x="${N}" y="${-L * g.rowsize}" fill="${b(C)}" width="${U}" height="${g.rowsize - 3}"`;
      C.status === "proposed" && (K += ' fill-opacity="0.5"');
      for (const [s, x] of Object.entries(C))
        x != null && (s === "w" || s === "x" || (K += ` data-${s}="${a(String(x))}"`));
      K += "/></a>", ae.push(K);
    }
    return ae.push(
      `<line x1="${u.due}" y1="${g.rowsize}" x2="${u.due}" y2="-${R.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ae.push(
      `<line x1="${u.current}" y1="${g.rowsize}" x2="${u.current}" y2="-${R.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${g.rowsize * R.length + 3}px"><g class="transformer" transform="scale(${B},1) translate(0, ${(R.length - 1) * g.rowsize + 3})" title="${R.length}">` + ae.join(`
`) + "</g></svg>";
  }
  function _(p) {
    if (p === void 0 || p === "") return "";
    let c = "";
    for (const u in p)
      c += p[u] + `<a href="${l}/detail/input/resource/` + window.admin_escape(p[u]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return c;
  }
  function O() {
    const p = this, c = (R) => window.jQuery(p).attr("data-" + R), u = window.gettext || ((R) => R);
    let g = "", m = Math.round(parseFloat(parseInt(c("delay"))) / 8640) / 10;
    m < 0.1 ? m = "" + -m + " days early" : m > 0.1 ? m = "" + m + " days late" : m = "on time", c("description") && (g += u("description") + ": " + c("description") + "<br>"), c("batch") && (g += u("batch") + ": " + c("batch") + "<br>");
    const y = c("type"), B = (R) => window.grid ? window.grid.formatNumber(R) : R, I = (R) => u(R) + "<br>" + (c("operation") ? c("operation") + "<br>" : "") + u("reference") + ": " + c("reference") + "<br>" + g + u("start") + ": " + c("startdate") + "<br>" + u("end") + ": " + c("enddate") + "<br>" + u("quantity") + ": " + B(parseFloat(c("quantity"))) + "<br>" + (c("required_quantity") != null ? u("required quantity") + ": " + B(parseFloat(c("required_quantity"))) + "<br>" : "") + u("criticality") + ": " + c("criticality") + "<br>" + u("delay") + ": " + m + "<br>" + u("status") + ": " + u(c("status")) + "<br>";
    return y === "MO" ? I("manufacturing order") : y === "WO" ? I("work order") : y === "PO" ? I("purchase order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("supplier") ? u("supplier") + ": " + c("supplier") + "<br>" : "")
    ) : y === "DO" ? I("distribution order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("origin") ? u("origin") + ": " + c("origin") + "<br>" : "")
    ) : y === "STCK" ? u("inventory") + "<br>" + c("item") + " @ " + c("location") + "<br>" + u("quantity") + ": " + B(parseFloat(c("quantity"))) + "<br>" : y === "DLVR" ? u("customer delivery") + "<br>" + g + c("item") + " @ " + c("location") + "<br>" + u("demand") + ": " + c("demand") + "<br>" + u("start") + ": " + c("startdate") + "<br>" + u("end") + ": " + c("enddate") + "<br>" + u("quantity") + ": " + B(parseFloat(c("quantity"))) + "<br>" + u("criticality") + ": " + c("criticality") + "<br>" + u("delay") + ": " + m + "<br>" + u("status") + ": " + u(c("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: v, reslistfmt: _, buildcolor: b, escapeAttribute: a, buildtooltip: O },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(p) {
      if (window.jQuery("#curerror").html(""), p.rows && p.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(h("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: O,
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
const st = Gt(Ht, "forecast"), He = Dt(Ct, "forecast"), or = [
  // The forecast report. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry).
  st("/forecast/", "forecast-overview", "freppledb.forecast.views.OverviewReport", (l) => it(l)),
  st("/forecast/:name(.+)/", "forecast-overview-detail", "freppledb.forecast.views.OverviewReport", (l) => it(l)),
  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: "/forecast/editor/",
    name: "forecast-editor",
    component: at,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: at,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  He("/data/forecast/forecast/", "forecast-list", "freppledb.forecast.views.ForecastList"),
  He("/data/forecast/measure/", "forecast-measure-list", "freppledb.forecast.views.MeasureList"),
  He("/forecast/demand/", "forecast-demand-list", "freppledb.forecast.views.OrderReport"),
  // The forecast constraint report.
  He("/constraintforecast/:name(.+)/", "forecast-constraint", "freppledb.forecast.views.ConstraintReport"),
  // The pegging tree of a forecast.
  He("/demandpegging/forecast/:name(.+)/", "forecast-demandpegging", "freppledb.forecast.views.PeggingReport", null, (l) => nr(l)),
  // The supply path of a forecast.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: It,
    props: { treeFactory: (l) => rr(l) },
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.UpstreamForecastPath" }
  }
], ar = "/spa/api/forecast/context/", cr = { app: "forecast", routes: or, contextPath: ar };
export {
  ar as contextPath,
  cr as default,
  or as routes
};
