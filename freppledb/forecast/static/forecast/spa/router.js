import { ref as Be, onMounted as lt, onBeforeUnmount as ct, openBlock as ge, createBlock as Ye, unref as ee, withCtx as bt, createElementVNode as ye, normalizeStyle as vt, createElementBlock as He, createTextVNode as ut, toDisplayString as Ee, withModifiers as ft, createCommentVNode as dt, withDirectives as xt, vShow as _t } from "vue";
import { FreppleGrid as kt, useReportScreen as $t, NotFound as Rt, t as Qe, useSpaStore as Ft, apiGet as qt, fetchReportPreferences as Tt, callWidget as ot, publishPreferences as jt, PivotReportView as St, GridReportView as Ht } from "@spa";
import { useRoute as Ct } from "vue-router";
const Mt = { style: { "text-align": "center" } }, Ve = 150, At = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(f) {
    const w = Be(null);
    function x() {
      return typeof window > "u" ? 345 : Math.max(Ve, Math.min(345, window.innerHeight - 340));
    }
    function a() {
      return typeof window > "u" ? 1 / 0 : Math.max(Ve, window.innerHeight - 150);
    }
    const y = Be(x());
    let b = !1, O = 0, p = 0;
    function l(g) {
      b = !0, O = g.clientY, p = y.value;
      try {
        g.target.setPointerCapture(g.pointerId);
      } catch {
      }
      g.preventDefault();
    }
    function c(g) {
      if (!b) return;
      const B = p + (g.clientY - O);
      y.value = Math.max(Ve, Math.min(a(), B));
    }
    function m() {
      b = !1;
    }
    function h() {
      y.value > a() && (y.value = a());
    }
    return lt(() => {
      window.addEventListener("pointermove", c), window.addEventListener("pointerup", m), window.addEventListener("resize", h);
    }), ct(() => {
      window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", m), window.removeEventListener("resize", h);
    }), (g, B) => (ge(), Ye(ee(kt), {
      meta: f.meta,
      origin: f.origin,
      search: f.search,
      "tree-factory": f.treeFactory
    }, {
      "before-table": bt(() => [
        ye("div", {
          ref_key: "graphHost",
          ref: w,
          "data-d3-path": "",
          id: "svggraph",
          style: vt({ clear: "both", height: y.value + "px", overflow: "hidden" })
        }, null, 4),
        ye("div", Mt, [
          ye("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: l
          }, null, 32)
        ]),
        B[0] || (B[0] = ye("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search", "tree-factory"]));
  }
}, Nt = {
  key: 0,
  class: "text-center mt-5"
}, zt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ot = {
  __name: "PathReportView",
  props: {
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning options into the D3 path renderer.
    treeFactory: { type: Function, default: null }
  },
  setup(f) {
    const { meta: w, loading: x, error: a, isNotFound: y, reload: b, origin: O, search: p } = $t(["path"]);
    return (l, c) => (ge(), He("div", null, [
      ee(x) ? (ge(), He("div", Nt, [...c[1] || (c[1] = [
        ye("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : ee(y) ? (ge(), Ye(ee(Rt), { key: 1 })) : ee(a) ? (ge(), He("div", zt, [
        ut(Ee(ee(Qe)("Failed to load this report.")) + " ", 1),
        ye("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: c[0] || (c[0] = ft((...m) => ee(b) && ee(b)(...m), ["prevent"]))
        }, Ee(ee(Qe)("Retry")), 1)
      ])) : ee(w) ? (ge(), Ye(At, {
        key: 3,
        meta: ee(w),
        origin: ee(O),
        search: ee(p),
        "tree-factory": f.treeFactory
      }, null, 8, ["meta", "origin", "search", "tree-factory"])) : dt("", !0)
    ]));
  }
}, Bt = {
  key: 0,
  class: "text-center mt-5"
}, It = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Pt = "freppledb.forecast.planning", Wt = "/static/forecast/main.js", Lt = "/static/forecast/main.css", at = {
  __name: "ForecastEditorView",
  setup(f) {
    const w = Ct(), x = Ft(), a = Be(null), y = Be(!1), b = Be(null);
    let O = !1;
    function p(h) {
      return new Promise((g, B) => {
        if (document.querySelector(`script[data-forecast-editor="${h}"]`)) {
          g();
          return;
        }
        const k = document.createElement("script");
        k.type = "module", k.src = h, k.dataset.forecastEditor = h, k.onload = () => g(), k.onerror = () => B(new Error(`failed to load ${h}`)), document.head.appendChild(k);
      });
    }
    function l(h) {
      if (document.querySelector(`link[data-forecast-editor="${h}"]`)) return;
      const g = document.createElement("link");
      g.rel = "stylesheet", g.href = h, g.dataset.forecastEditor = h, document.head.appendChild(g);
    }
    function c(h, g) {
      window.measures = h.measures || {}, window.bucketsperyear = h.bucketsperyear || [], window.currentbucket = h.currentbucket || "", window.currentdate = h.currentdate || "", window.language = x.language, window.service_token = h.token || "", window.service_url = h.proxied ? `/svc/${x.database}/` : `${location.protocol}//${h.port}/`, jt({ preferences: g, favorites: g.favorites || {} });
    }
    async function m() {
      y.value = !0, b.value = null;
      try {
        l(Lt);
        const [h, g] = await Promise.all([
          qt(`${w.path}?format=json`, x),
          Tt(x, Pt),
          p(Wt)
        ]);
        c(h, g), h.title && x.pushCrumb(h.title, w.fullPath), await ot("forecast:mount-request", "forecast:mounted", {
          target: a.value
        }), O = !0;
      } catch (h) {
        b.value = h, O = !1;
      } finally {
        y.value = !1;
      }
    }
    return lt(m), ct(() => {
      O && (O = !1, ot("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(() => {
      }));
    }), (h, g) => (ge(), He("div", null, [
      y.value ? (ge(), He("div", Bt, [...g[0] || (g[0] = [
        ye("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : b.value ? (ge(), He("div", It, [
        ut(Ee(ee(Qe)("The forecast editor could not be loaded.")) + " ", 1),
        ye("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: ft(m, ["prevent"])
        }, Ee(ee(Qe)("Retry")), 1)
      ])) : dt("", !0),
      xt(ye("div", {
        ref_key: "host",
        ref: a
      }, null, 512), [
        [_t, !b.value]
      ])
    ]));
  }
}, Et = (f, w) => (x, a, y, b, O) => ({
  path: x,
  name: a,
  component: f,
  props: { formatterFactory: b, treeFactory: O },
  meta: { app: w, reportKey: y }
}), Qt = (f, w) => (x, a, y, b) => ({
  path: x,
  name: a,
  component: f,
  props: { rendererFactory: b },
  meta: { app: w, reportKey: y }
});
function Dt(f) {
  if (f)
    try {
      if (typeof f.matches == "function" && f.matches("#graph,[data-d3-single]"))
        return f;
      if (typeof f.querySelector == "function") {
        const w = f.querySelector("#graph,[data-d3-single]");
        if (w) return w;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Xe() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Gt(f, w, x) {
  const a = Xe();
  let y = 0, b = 0;
  if (f && (y = f.clientWidth || 0, b = f.clientHeight || 0), (!y || !b) && a)
    try {
      !y && w && (y = a(w).width() || 0), !b && x && (b = a(x).height() || 0);
    } catch {
    }
  return { width: y, height: b };
}
function Vt(f, w) {
  if (f && typeof f.querySelector == "function") {
    const a = f.querySelector(w);
    if (a && a.clientWidth) return a.clientWidth;
    if (f.clientWidth) return f.clientWidth;
  }
  const x = Xe();
  if (x)
    try {
      const a = x(w).width();
      if (a) return a;
    } catch {
    }
  return 0;
}
function Yt({ hostEl: f, singleEl: w, single: x }) {
  if (x) return w ? [w] : [];
  const a = Xe(), y = f || (typeof document < "u" ? document : null);
  if (a && y)
    try {
      if (y === document) return a("#grid").find(".graph").toArray();
      const b = a(y).find(".graph").toArray();
      if (b.length) return b;
    } catch {
    }
  return y && typeof y.querySelectorAll == "function" ? Array.from(y.querySelectorAll(".graph")) : [];
}
function pt(f) {
  const w = f || (typeof document < "u" ? document : null);
  if (!(!w || typeof w.querySelectorAll != "function"))
    try {
      w.querySelectorAll("svg").forEach((x) => x.remove());
    } catch {
    }
}
function it({ prefix: f = "", t: w = (p) => p, store: x = null, extra: a = {}, mode: y = "table", d3: b = null, graph: O = null } = {}) {
  let p = [], l = null, c = [], m = [], h = ["", ""], g = y;
  const B = a && a.proxied ? `/svc/${x && x.database || "default"}/` : `${location.protocol}//${a.port}/`, I = a.token || "";
  function k(i, $, q) {
    c = i || [], m = $ || [], p = q || [];
    try {
      h = a.currency ? JSON.parse(a.currency) : ["", ""];
    } catch {
      h = ["", ""];
    }
    window.currency = h;
  }
  const P = (i, $) => window.grid.formatNumber(i, $), N = (i) => window.admin_escape(i);
  function M() {
    const i = window.jQuery, $ = window.event;
    if (!$ || !$.target) return;
    const q = i($.target).offset().left, _ = i("#grid_frozen").offset().left + i("#grid_frozen").width(), R = i("#gbox_grid").offset().left + i("#gbox_grid").width();
    if (q < _ || q + i($.target).width() > R) {
      const W = i(".ui-jqgrid-bdiv");
      W.scrollLeft(W.scrollLeft() + q - _ - 3);
    }
  }
  function z() {
    const i = window.jQuery, $ = [];
    return i(".dirty-cell").each(function() {
      const q = window.jQuery.jgrid.getCellIndex(i(this).closest("td,th")), _ = i(this).closest("tr").attr("id"), R = i("#grid").jqGrid("getRowData", _), W = i("#grid").jqGrid("getGridParam", "colModel")[q], fe = i(this).attr("data-measure"), de = i(this).attr("tabindex");
      $.push({
        id: _,
        item: R.item,
        location: R.location,
        customer: R.customer,
        startdate: W.startdate,
        enddate: W.enddate,
        [fe]: i(this).val() ? i(this).val() : c[m[de]].defaultvalue
      });
    }), $;
  }
  function J(i) {
    const $ = window.jQuery;
    $(i.target).addClass("dirty-cell"), window.upload.select();
  }
  function ie(i, $) {
    const q = window.jQuery;
    q.ajax({
      url: B + "forecast/detail/",
      data: JSON.stringify(i),
      type: "POST",
      headers: { Authorization: "Bearer " + I },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), q("#save i").addClass("hidden"), q(".ng-dirty").removeClass("ng-dirty"), typeof $ < "u" && $();
      },
      error: window.ajaxerror
    });
  }
  function E(i, $, q) {
    let _ = "";
    for (const R in m) {
      const W = c[m[R]];
      if (i[0] == 1 && W.mode_past == "edit" || i[1] == 1 && W.mode_future == "edit")
        _ += '<input type="number" class="w-100 smallpadding" data-measure="' + W.key + '" value="' + (i[m[R]] === null ? "" : i[m[R]]) + '" tabindex="' + R + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (i[0] == 1 && W.mode_past == "view" || i[1] == 1 && W.mode_future == "view") {
        const fe = W.key.includes("backlog") && i[m[R]] !== null && i[m[R]] > 0;
        switch (fe && (_ += "<span class='red'>"), W.formatter == "currency" ? _ += h[0] + P(i[m[R]], 2) + h[1] : _ += P(i[m[R]]), fe && (_ += "</span>"), W.key) {
          case "orderstotal":
          case "orderstotalvalue":
            i[m[R]] != 0 && (_ += `<a href="${f}/forecast/demand/?noautofilter&item__name__ico=` + N(q.item) + "&location__name__ico=" + N(q.location) + "&customer__name__ico=" + N(q.customer) + "&o=5a&due__gte=" + $.colModel.startdate + "&due__lt=" + $.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), i[2] && (_ += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + w("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            i[m[R]] != 0 && (_ += `<a href="${f}/forecast/demand/?noautofilter&item__name__ico=` + N(q.item) + "&location__name__ico=" + N(q.location) + "&customer__name__ico=" + N(q.customer) + "&o=5a&due__gte=" + $.colModel.startdate + "&due__lt=" + $.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            i[1] === 1 && i[m[R]] != 0 && (_ += `<a href="${f}/data/input/deliveryorder/?noautofilter&item=` + N(q.item) + "&location=" + N(q.location) + "&cust=" + N(q.customer) + "&o=5a&enddate__gte=" + $.colModel.startdate + "&enddate__lt=" + $.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            i[1] === 1 && i[m[R]] != 0 && q.hasForecastRecord == "True" && (_ += `<a href="${f}/demandpegging/forecast/` + N(q.forecast) + "/?noautofilter&startdate=" + $.colModel.startdate + "&enddate=" + $.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        W.editable && (_ += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), _ += "<br>";
      } else
        W.editable ? _ += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : _ += '<span class="invisible">-</span><br>';
    }
    return _;
  }
  function Q(i, $ = null) {
    $ && (l = $);
    const q = $ || l, _ = b;
    if (!_) return;
    const R = O, W = window.jQuery;
    W("#curerror").html("");
    const fe = Dt(q), de = !!fe, re = de ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Ie = de ? Gt(fe, "#graph", "#graph") : { width: Vt(q, "#grid_graph"), height: 80 }, xe = Ie.width - re.left - re.right, Te = Ie.height - re.top - re.bottom, F = {};
    for (const me of m) F[c[me].key] = 0;
    const Pe = [];
    let je = 0;
    for (const me in p)
      Pe.push(p[me].name), je = Math.max(p[me].name.length, je);
    const _e = _.scale.ordinal().domain(Pe).rangeRoundBands([0, xe], 0), we = _e.rangeBand();
    g === "graph" && R && R.header && R.header(re.left, _e);
    const ne = _.scale.linear().rangeRound([Te, 0]);
    Yt({ hostEl: q, singleEl: fe, single: de }).forEach((me, ke) => {
      W(me).html("");
      const be = _.select(me).append("svg").attr("class", "graphcell").attr("width", xe + re.left + re.right).attr("height", Te + re.top + re.bottom).append("g").attr("transform", "translate(" + re.left + "," + re.top + ")");
      let V = 0;
      const Ce = 0, Me = [];
      for (const v in p) {
        const D = i.rows[ke][p[v].name], j = { forecast: i.rows[ke].forecast, bucket: v };
        for (const se in c) j[c[se].key] = D[se];
        Me.push(j), j.forecastoverride > V && ("forecastoverride" in F || "forecastoverridevalue" in F) && (V = j.forecastoverride), j.forecasttotal > V && ("forecasttotal" in F || "forecasttotalvalue" in F) && (V = j.forecasttotal), j.orderstotal > V && ("orderstotal" in F || "orderstotalvalue" in F) && (V = j.orderstotal), j.ordersplanned + j.forecastplanned > V && ("ordersplanned" in F || "ordersplannedvalue" in F) && ("forecastplanned" in F || "forecastplannedvalue" in F) ? V = j.ordersplanned + j.forecastplanned : j.ordersplanned > V && ("ordersplanned" in F || "ordersplannedvalue" in F) ? V = j.ordersplanned : j.forecastplanned > V && ("forecastplanned" in F || "forecastplannedvalue" in F) && (V = j.forecastplanned), j.backlog > V && ("backlog" in F || "backlogvalue" in F) && (V = j.backlog);
      }
      ne.domain([Ce, V]);
      const Ae = ne(0);
      be.selectAll("g").data(Me).enter().append("g").attr("transform", (v) => "translate(" + _e(p[v.bucket].name) + ",0)").each(function(v) {
        const D = _.select(this);
        v.ordersopen > 0 && ("ordersopen" in F || "ordersopenvalue" in F) && D.append("rect").attr("width", we / 2).attr("height", Ae - ne(v.ordersopen)).attr("x", we / 2).attr("y", ne(v.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), v.ordersplanned > 0 && ("ordersplanned" in F || "ordersplannedvalue" in F) && D.append("rect").attr("width", we / 2).attr("y", ne(v.ordersplanned)).attr("height", Ae - ne(v.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), v.forecastplanned > 0 && ("forecastplanned" in F || "forecastplannedvalue" in F) && D.append("rect").attr("width", we / 2).attr("y", ne(v.forecastplanned + v.ordersplanned)).attr("height", ne(v.ordersplanned) - ne(v.forecastplanned + v.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), D.append("rect").attr("height", Te).attr("width", we).attr("fill-opacity", 0).on("click", function() {
          _.event.defaultPrevented || v.orderstotal === 0 || (_.select("#tooltip").style("display", "none"), window.location = `${f}/forecast/demand/?noautofilter&item__name__ico=` + N(i.rows[ke].item) + "&location__name__ico=" + N(i.rows[ke].location) + "&customer__name__ico=" + N(i.rows[ke].customer) + "&o=5a&due__gte=" + p[v.bucket].startdate + "&o=5a&due__lt=" + p[v.bucket].enddate, _.event.stopPropagation());
        }).on("mouseenter", function() {
          let j = '<div style="text-align:center; font-weight:bold">' + p[v.bucket].name + "</div><table>";
          for (const se of m) {
            const Z = c[se];
            (v.future == 1 && Z.mode_future != "hide" || v.past == 1 && Z.mode_past != "hide") && (Z.formatter == "currency" ? j += "<tr><td>" + Z.name + '</td><td style="text-align:right">' + h[0] + P(v[Z.key], 2) + h[1] + "</td></tr>" : j += "<tr><td>" + Z.name + '</td><td style="text-align:right">' + P(v[Z.key]) + "</td></tr>");
          }
          j += "</table>", R && R.showTooltip(j);
        }).on("mouseleave", () => R && R.hideTooltip()).on("mousemove", () => R && R.moveTooltip());
      });
      const $e = (v, D, j) => {
        const se = _.svg.line().x((Z) => _e(p[Z.bucket].name) + we / 2).y((Z) => ne(D(Z)));
        be.append("svg:path").attr("class", "graphline").attr("stroke", j).attr("d", se(Me));
      };
      ("orderstotal" in F || "orderstotalvalue" in F) && $e("orderstotal", (v) => v.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in F || "forecasttotalvalue" in F || "forecastoverride" in F || "forecastoverridevalue" in F) && ($e("forecasttotal", (v) => v.future == 1 ? v.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), $e("forecasttotal", (v) => v.future != 1 ? v.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in F || "backlogvalue" in F) && $e("backlog", (v) => v.backlog, "#090808");
      const Ne = _.svg.axis().scale(ne).orient("left").tickFormat(_.format("s"));
      if (!de && R && R.miniAxis)
        be.append("g").attr("class", "miniaxis").call(R.miniAxis.bind(Ne));
      else {
        be.append("g").attr("class", "y axis").call(Ne);
        const v = Math.ceil(p.length / xe * je * 10) || 1, D = [];
        for (const pe in p) pe % v === 0 && D.push(p[pe].name);
        const j = _.svg.axis().scale(_e).tickValues(D).orient("bottom");
        be.append("g").attr("class", "x axis").attr("transform", "translate(0," + Te + ")").call(j);
        const se = be.append("g"), Z = [
          [qe(w("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [qe(w("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [qe(w("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [qe(w("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [qe(w("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [qe(w("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [qe(w("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let ze = 0;
        for (const pe of Z)
          !(pe[2] in F) && !(pe[2] + "value" in F) || (se.append("rect").attr("x", xe + 82).attr("width", 18).attr("height", 18).style("fill", pe[1]).attr("transform", "translate(0," + (ze * 20 + 10) + ")"), se.append("text").attr("x", xe + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(pe[0]).attr("transform", "translate(0," + (ze * 20 + 10) + ")"), ze += 1);
      }
    });
  }
  function ue(i, $) {
    l = i || null, $ && Q($, i);
  }
  function te(i) {
    i && Q(i, l);
  }
  function G(i) {
    try {
      pt(i || l);
    } catch {
    }
    l = null;
  }
  function K(i) {
    g = i || "table";
  }
  function he() {
    if (typeof window > "u" || !window.jQuery) return null;
    const i = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 55,
      height: i > 800 || i < 580 ? 280 : i - 520
    };
  }
  return {
    init: k,
    setMode: K,
    crosses: E,
    mount: ue,
    update: te,
    destroy: G,
    singleSize: he,
    installGlobals() {
      window.assureVisible = M, window.getDirtyData = z, window.onChange = J, window.saveData = ie;
    }
  };
}
function qe(f) {
  return f && f.charAt(0).toUpperCase() + f.slice(1);
}
function Xt({
  prefix: f = "",
  t: w = (a) => a,
  d3: x = null
} = {}) {
  let a = [], y = [], b = {}, O = {}, p = {}, l = {}, c = 0, m = 0, h = 150, g = null, B = null, I = null, k = null, P = null, N = null, M = null, z = null, J = { translate: [0, 0], scale: 1 }, ie = null, E = null, Q = null, ue = null, te = !1;
  const G = {}, K = {}, he = {};
  let i = null;
  function $() {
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
  const q = () => {
    var e, n;
    if (i) {
      if ((e = i.matches) != null && e.call(i, "#svggraph,[data-d3-single]")) return i;
      const r = (n = i.querySelector) == null ? void 0 : n.call(i, "#svggraph,[data-d3-path]");
      return r || i;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function _(e) {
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
  function R(e) {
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
  function W(e) {
    if (e === void 0 || e === "") return "";
    let n = "";
    for (const r in e) {
      const t = Array.isArray(e[r]) ? e[r][0] : e[r];
      n += t + `<a href="${f}/detail/input/resource/` + window.admin_escape(String(t)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return n;
  }
  function fe(e) {
    return e.type === "resource" ? "resource" : e.type === "buffer" ? "buffer" : "operation";
  }
  function de() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function re(e) {
    if (!e || !e.operation || typeof document > "u") return "";
    const n = document.createElement("div");
    return n.innerHTML = e.operation, (n.textContent || "").trim();
  }
  function Ie() {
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
  function xe() {
    const e = typeof window < "u" ? window.jQuery : null;
    e && e("#grid").find(".table-success").removeClass("table-success");
  }
  function Te(e) {
    const { jq: n, grid: r, ids: t } = Ie();
    if (!n || !r) return;
    let s = null;
    for (const oe of t) {
      const H = re(r.jqGrid("getRowData", oe));
      if (H && e.indexOf(H) >= 0) {
        const ae = r.find("#" + n.escapeSelector(String(oe)));
        ae.addClass("table-success"), s || (s = ae);
      }
    }
    if (!s) return;
    const u = s.closest(".ui-jqgrid-bdiv");
    if (!u.length) return;
    const d = s[0].offsetTop, S = u.scrollTop(), A = u.height(), Y = s.outerHeight();
    (d < S || d + Y > S + A) && u.stop().animate({ scrollTop: d - A / 2 + Y / 2 }, 200);
  }
  function F(e) {
    const n = de();
    n && (n.textContent = e.tooltip ? e.tooltip.join(`
`) : e.name, n.style.display = "block"), Te(e.operationNames || [e.name]);
  }
  function Pe() {
    const e = de(), n = typeof window < "u" ? window.jQuery : null, r = x.event;
    if (!e || !n || !r) return;
    const t = n(e).outerWidth(), s = n(e).outerHeight();
    let u = r.clientX + 10, d = r.clientY - 32;
    u + t > window.innerWidth && (u = r.clientX - t - 10), d + s > window.innerHeight && (d = r.clientY - s - 8), d < 0 && (d = r.clientY + 16), e.style.left = u + "px", e.style.top = d + "px";
  }
  function je() {
    const e = de();
    e && (e.style.display = "none"), xe();
  }
  function _e(e) {
    if (!g || !M) return;
    const n = g.attr("viewBox");
    if (!n) return;
    const [r, t, s, u] = n.split(/[\s,]+/).map(Number), d = J.scale || 1, [S, A] = J.translate || [0, 0], Y = e.x * d + S, oe = e.y * d + A, H = 60;
    if (Y > r + H && Y < r + s - H && oe > t + H && oe < t + u - H)
      return;
    const ae = r + s / 2 - e.x * d, le = t + u / 2 - e.y * d;
    M.translate([ae, le]), J = { translate: [ae, le], scale: d };
    const We = "translate(" + ae + "," + le + ") scale(" + d + ")";
    for (const Le of [B, z])
      Le && Le.transition().duration(300).attr("transform", We);
  }
  function we(e, n) {
    I && I.each(function(r) {
      if (!r || !(r.id === e.id || r.operationNames && r.operationNames.indexOf(n) >= 0)) return;
      const s = x.select(this);
      this.style.setProperty(
        "--node-translate",
        s.attr("transform") || "translate(0,0)"
      ), s.classed("path-node-highlight", !0);
    });
  }
  function ne() {
    I && x.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function Ue(e) {
    const n = typeof window < "u" ? window.jQuery : null;
    if (!n) return;
    const r = n("#grid").jqGrid("getRowData", n(e).attr("id")), t = re(r);
    if (!t || !(t in b)) return;
    const s = a[b[t]];
    s && (_e(s), we(s, t));
  }
  function me(e) {
    const n = e.currentTarget;
    Q && clearTimeout(Q), ue = n, Q = setTimeout(() => {
      Q = null, ue === n && Ue(n);
    }, 1e3);
  }
  function ke() {
    Q && (clearTimeout(Q), Q = null), ue = null, ne();
  }
  function be() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || te || (e(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", me), e(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", ke), te = !0);
  }
  function V() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || !te || (e(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), e(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), te = !1);
  }
  function Ce() {
    const e = q();
    if (!e) return null;
    const n = typeof getComputedStyle == "function" ? getComputedStyle(e) : null, r = n ? (parseFloat(n.paddingLeft) || 0) + (parseFloat(n.paddingRight) || 0) : 0, t = n ? (parseFloat(n.paddingTop) || 0) + (parseFloat(n.paddingBottom) || 0) : 0;
    return {
      el: e,
      width: Math.max(200, (e.clientWidth || 800) - r),
      height: Math.max(150, (e.clientHeight || 400) - t)
    };
  }
  function Me(e) {
    let n = e.halfW || 52, r = e.halfH || 14;
    return (e.type === "routing" || e.type === "alternate" || e.type === "split") && e.numsuboperations > 0 && (e.type === "alternate" || e.type === "split" ? r = 13 * (2 + e.numsuboperations) : r = 13 * 1.4), [n, r];
  }
  function Ae() {
    if (!g) return;
    const e = Ce();
    if (!e) return;
    let n = 1 / 0, r = -1 / 0, t = 1 / 0, s = -1 / 0;
    for (const H of a) {
      if (!he[H.id]) continue;
      const [ae, le] = Me(H);
      H.x - ae < n && (n = H.x - ae), H.x + ae > r && (r = H.x + ae), H.y - le < t && (t = H.y - le), H.y + le > s && (s = H.y + le);
    }
    if (!isFinite(n) || !isFinite(t)) return;
    t -= 50;
    const u = 40;
    let d = n - u, S = t - u, A = r - n + 2 * u, Y = s - t + 2 * u;
    const oe = e.width / e.height;
    if (A / Y < oe) {
      const H = Y * oe;
      d -= (H - A) / 2, A = H;
    } else {
      const H = A / oe;
      S -= (H - Y) / 2, Y = H;
    }
    g.attr("width", e.width).attr("height", e.height).attr("viewBox", d + " " + S + " " + A + " " + Y), e.el.scrollTop = 0, e.el.scrollLeft = 0;
  }
  function $e() {
    if (!g) return;
    const e = Ce();
    e && (g.attr("width", e.width), Ae());
  }
  function Ne() {
    if (E && (clearTimeout(E), E = null), !!ie) {
      try {
        ie.disconnect();
      } catch {
      }
      ie = null;
    }
  }
  function v() {
    Ne();
    const e = q();
    !e || typeof ResizeObserver > "u" || (ie = new ResizeObserver(() => {
      E && clearTimeout(E), E = setTimeout(() => {
        E = null, $e();
      }, 120);
    }), ie.observe(e));
  }
  function D(e, n) {
    const r = {}, t = [e];
    for (r[e] = !0; t.length; ) {
      const s = t.pop();
      for (const u of y) {
        const d = u.source.id, S = u.target.id;
        let A = -1;
        n ? S === s && (A = d) : d === s && (A = S), A >= 0 && !r[A] && (r[A] = !0, t.push(A));
      }
    }
    return r;
  }
  function j(e) {
    const n = {};
    for (const r of a) r.level === e && (n[r.id] = !0);
    return n;
  }
  function se(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || t.parent < 0) continue;
        const s = a[t.parent];
        if (!(!s || s.type !== "routing")) {
          e[s.id] || (e[s.id] = !0, r = !0);
          for (const u of a)
            if (u.parent === s.id) {
              e[u.id] || (e[u.id] = !0, r = !0);
              const d = D(u.id, n);
              for (const S in d)
                e[S] || (e[S] = !0, r = !0);
            }
        }
      }
    }
    return e;
  }
  function Z(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || t.parent < 0) continue;
        const s = a[t.parent];
        if (!s || s.type !== "routing") continue;
        const u = D(t.id, !0);
        for (const d in u) {
          const S = a[parseInt(d)];
          S && S.type === "buffer" && !n[d] && !e[d] && (e[d] = !0, r = !0);
        }
      }
    }
    return e;
  }
  function ze(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (!e[t.id] || !_(t)) continue;
        const s = D(t.id, !0);
        for (const u in s)
          !n[u] && !e[u] && (e[u] = !0, r = !0);
      }
    }
    return e;
  }
  function pe(e, n) {
    for (const r of a) {
      if (r.type !== "resource" || n && n[r.id]) continue;
      let t = !0, s = !1;
      for (const u of y)
        if (u.type === "load" && u.target.id === r.id && (s = !0, !e[u.source.id])) {
          t = !1;
          break;
        }
      s && t && (e[r.id] = !0);
    }
    return e;
  }
  function Ke(e, n) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of a) {
        if (e[t.id] || n && n[t.id] || !_(t)) continue;
        let s = !1, u = !0;
        for (const d of y) {
          if (d.type !== "flow") continue;
          let S = null;
          if (d.source.id === t.id && d.target.type === "buffer" ? S = d.target : d.target.id === t.id && d.source.type === "buffer" && (S = d.source), !!S && (s = !0, !e[S.id])) {
            u = !1;
            break;
          }
        }
        s && u && (e[t.id] = !0, r = !0);
      }
    }
    return e;
  }
  function Je(e, n) {
    for (const r of a) {
      if (r.type !== "buffer" || n[r.id]) continue;
      let t = !1, s = !0;
      for (const u of y)
        if (u.type === "flow" && u.target.id === r.id && _(u.source) && (t = !0, !e[u.source.id])) {
          s = !1;
          break;
        }
      t && s && (e[r.id] = !0);
    }
    return e;
  }
  function Ze() {
    for (const t of a) he[t.id] = !0;
    const e = {};
    let n = null, r = null;
    for (const t in G)
      G[t] && (n === null || parseFloat(t) < n) && (n = parseFloat(t));
    for (const t in K)
      K[t] && (r === null || parseFloat(t) > r) && (r = parseFloat(t));
    if (n !== null) {
      let t = {};
      const s = j(n);
      for (const u in s) e[u] = !0;
      for (const u in s) {
        const d = D(parseInt(u), !0);
        for (const S in d) s[S] || (t[S] = !0);
      }
      t = se(t, !0), t = Je(t, e), t = Ke(t, e), t = pe(t, e);
      for (const u in t)
        e[u] || (he[u] = !1);
    }
    if (r !== null) {
      let t = {};
      const s = j(r), u = {};
      for (const d in s) {
        e[d] = !0;
        const S = D(parseInt(d), !0);
        for (const A in S) u[A] = !0;
      }
      for (const d in s) {
        const S = D(parseInt(d), !1);
        for (const A in S) s[A] || (t[A] = !0);
      }
      t = se(t, !1), t = ze(t, u), t = Z(t, u), t = Je(t, e), t = Ke(t, e), t = pe(t, e);
      for (const d in t)
        e[d] || (he[d] = !1);
    }
    I && I.style("display", (t) => he[t.id] ? null : "none"), k && k.style(
      "display",
      (t) => he[t.source.id] && he[t.target.id] ? null : "none"
    ), P && (P.style("display", (t) => {
      for (const s in G)
        if (G[s] && t.level > parseFloat(s)) return "none";
      for (const s in K)
        if (K[s] && t.level < parseFloat(s)) return "none";
      return null;
    }), P.selectAll("line.level-upstream-vertical").style(
      "display",
      (t) => t.show_upstream && !G[t.level] ? null : "none"
    ), P.selectAll("line.level-downstream-vertical").style(
      "display",
      (t) => t.show_downstream && !K[t.level] ? null : "none"
    )), et();
  }
  function ht(e, n) {
    const r = n === "upstream" ? G : K;
    if (r[e]) delete r[e];
    else {
      for (const t in r) r[t] && delete r[t];
      r[e] = !0;
    }
    Ze();
  }
  function Se(e, n) {
    x.event.stopPropagation(), ht(e.level, n);
  }
  function mt(e) {
    if (e.parent >= 0 && e.suboperindex >= 0) {
      const n = a[e.parent], r = n && n.halfW ? 2 * n.halfW : 105, t = n && n.numsuboperations > 0 ? n.numsuboperations : 1, s = 8, u = 4, d = (r - 2 * s) / t;
      e._subopW = d - 2 * u;
    }
    return "translate(" + e.x + " " + e.y + ")";
  }
  function gt(e) {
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
            const t = a[r.parent], s = t && t.halfW ? 2 * t.halfW : 105, u = s / 2, d = 8;
            r.y = a[r.parent].y, r.x = a[r.parent].x - u + d + (r.suboperindex - 0.5) * (s - 2 * d) / a[r.parent].numsuboperations;
          }
        else
          r.x = h * (0.5 + m - r.level), r.type !== "buffer" && (r.y += (1e3 - r.y) * n);
      else r.parent < 0 && (r.type !== "resource" && (r.x = h * (0.5 + m - r.level)), r.y += (1e3 - r.y) * n);
      return mt(r);
    }), yt();
  }
  function yt() {
    k && k.attr("d", function(e) {
      const n = e.source, r = e.target, t = (n.x + r.x) / 2;
      return `M${n.x},${n.y} C${t},${n.y} ${t},${r.y} ${r.x},${r.y}`;
    });
  }
  function et() {
    if (!P) return;
    let e = 1 / 0;
    for (const r of a) {
      let t = r.y;
      r.type === "resource" ? t = r.y - (r.halfH || 14) : (r.type === "routing" || r.type === "alternate" || r.type === "split") && r.numsuboperations && (t = r.type === "routing" ? r.y - 40 : r.y - 13), t < e && (e = t);
    }
    isFinite(e) || (e = 60);
    const n = e - 40;
    P.attr("transform", (r) => "translate(" + r.x + " " + n + ")");
  }
  function tt(e) {
    const n = x, r = q();
    if (!n || !r) return;
    a = [], y = [], b = {}, O = {}, p = {}, l = {}, c = 0, m = 0;
    for (const o in G) delete G[o];
    for (const o in K) delete K[o];
    const t = e && e.rows || [];
    let s = -1;
    const u = {};
    for (const o of t) {
      const T = o.operation || o.item || o.id;
      if (!T || T in b && o.type !== "purchase") continue;
      const X = parseInt(o.realdepth) || 0;
      l[X] = !0, X < c && (c = X), X > m && (m = X);
      let Re = -1;
      o.parentoper != null && o.parentoper in b && (Re = b[o.parentoper]);
      let ce = "operation";
      (o.alternate === "true" || o.alternate === !0) && (ce = "operation_alternate"), ["alternate", "routing", "split"].includes(o.type) ? ce = o.type : o.type === "purchase" ? ce = "itemsupplier" : o.type === "distribution" && (ce = o.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const De = o.numsuboperations != null ? Math.abs(parseInt(o.numsuboperations)) : 0;
      let U = -1;
      if (ce === "itemsupplier" && Array.isArray(o.buffers)) {
        const C = o.buffers.map((L) => L[0]).sort().join("|");
        C && C in u && (U = u[C]);
      }
      if (U < 0)
        s += 1, U = a.push({
          id: s,
          level: X,
          name: T,
          operationNames: [T],
          item: o.item || T,
          tooltip: o.type === "purchase" ? [T.replace(" from ", ` from:
`) + " (" + (o.priority || 1) + ")"] : [T],
          weight: 1,
          type: ce,
          parent: Re,
          suboperindex: o.suboperation != null ? parseInt(o.suboperation) : 0,
          numsuboperations: De,
          halfW: 52,
          halfH: 13,
          y: 1e3 + s,
          charge: Re > -1 ? 0 : -200
        }) - 1;
      else if (ce === "itemsupplier") {
        const C = T.split(" from "), L = (C.length > 1 ? C[1] : T) + " (" + (o.priority || 1) + ")", ve = a[U];
        ve.tooltip.indexOf(L) < 0 && ve.tooltip.push(L), ve.operationNames.indexOf(T) < 0 && ve.operationNames.push(T);
      }
      if (b[T] = a[U].id, Array.isArray(o.blockedby))
        for (const C of o.blockedby)
          C && C[0] in b && y.push({ source: a[b[C[0]]], target: a[U], type: "depends" });
      if (Array.isArray(o.blocking))
        for (const C of o.blocking)
          C && C[0] in b && y.push({ source: a[U], target: a[b[C[0]]], type: "depends" });
      if (Array.isArray(o.resources))
        for (const C of o.resources) {
          const L = C && C[0];
          L && (L in O || (s += 1, O[L] = a.push({
            id: s,
            level: X,
            name: L,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + s,
            charge: -200
          }) - 1), y.push({ source: a[U], target: a[O[L]], type: "load" }));
        }
      if (Array.isArray(o.buffers))
        for (const C of o.buffers) {
          const L = C && C[0];
          if (!L) continue;
          const ve = C[1] > 0, nt = C[2] === "infinite", Fe = ve ? X - 0.5 : X + 0.5;
          if (Fe < c && (c = Fe), Fe > m && (m = Fe), L in p) {
            const Ge = a[p[L]];
            Ge.level < Fe && (Ge.level = Fe), nt && (Ge.infinite = !0), ve ? y.push({ source: a[U], target: a[p[L]], type: "flow" }) : y.push({ source: a[p[L]], target: a[U], type: "flow" });
          } else
            s += 1, p[L] = a.push({
              id: s,
              level: Fe,
              name: L,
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
            }) - 1, ve ? y.push({ source: a[U], target: a[p[L]], type: "flow" }) : y.push({ source: a[p[L]], target: a[U], type: "flow" });
        }
    }
    if (!a.length) return;
    let d = !0, S = 50;
    for (; d && S-- > 0; ) {
      d = !1;
      for (const o of y) {
        if (o.type !== "flow" && o.type !== "depends") continue;
        const T = o.source, X = o.target;
        if (o.type === "depends" && T.parent >= 0 && T.parent === X.parent) continue;
        let Re = T.level;
        T.parent >= 0 && a[T.parent] && (Re = Math.max(Re, a[T.parent].level));
        let ce = X.level;
        if (X.parent >= 0 && a[X.parent] && (ce = Math.max(ce, a[X.parent].level)), Re > ce) continue;
        const De = T.type === "buffer" || X.type === "buffer" ? 0.5 : 1, U = ce + De;
        let C = T;
        T.parent >= 0 && a[T.parent] && (C = a[T.parent]), C.level < U && (C.level = U, U > m && (m = U), d = !0);
      }
    }
    const A = {};
    for (const o of a) A[o.level] = !0;
    const Y = Object.keys(A).map(parseFloat).sort((o, T) => o - T), oe = {};
    for (let o = 0; o < Y.length; o++) oe[Y[o]] = o * 0.5;
    for (const o of a) o.level = oe[o.level];
    const H = {};
    for (const o in l) {
      const T = parseFloat(o);
      oe[T] !== void 0 && (H[oe[T]] = !0);
    }
    l = H, c = Y.length > 0 ? 0 : c, m = Y.length > 0 ? (Y.length - 1) * 0.5 : m, r.innerHTML = "", $();
    const ae = Ce(), le = ae ? ae.width : r.clientWidth || 800, We = 2e3;
    h = le / (m - c + 1), h < 500 && (h = 500);
    for (const o of a) o.x = h * (0.5 + m - o.level);
    N = n.layout.force().charge((o) => o.charge || -200).linkDistance(70).size([le, We]).nodes(a).links(y).start(), g = n.select(r).append("svg").attr("width", le).attr("height", We).attr("preserveAspectRatio", "xMinYMin meet"), B = g.append("g");
    const Le = g.append("defs"), rt = (o, T) => {
      Le.append("marker").attr("id", o).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", T);
    };
    rt("path-arrow", "#475569"), rt("path-arrow-load", "#94a3b8"), k = B.selectAll("path.graphlink").data(y).enter().append("path").attr("class", (o) => "graphlink " + o.type).attr("fill", "none").attr(
      "stroke",
      (o) => o.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (o) => o.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (o) => o.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (o) => o.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), I = B.selectAll("g.path-node").data(a).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(o) {
      n.event && n.event.defaultPrevented || (window.location.href = `${f}/detail/input/${fe(o)}/${window.admin_escape(o.name)}/`);
    }).on("mouseover", function(o) {
      F(o);
    }).on("mousemove", function() {
      Pe();
    }).on("mouseout", function() {
      const o = x.event;
      o && o.relatedTarget && this.contains(o.relatedTarget) || je();
    }).call(N.drag), I.filter((o) => o.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (o) => R(o.type)), I.filter((o) => o.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (o) => R(o.type)), I.filter((o) => o.type !== "resource" && o.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (o) => R(o.type)), I.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((o) => o.name && o.name.length > 16 ? o.name.slice(0, 15) + "…" : o.name), N.on("tick", gt), wt(), M = n.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      J = {
        translate: [n.event.translate[0], n.event.translate[1]],
        scale: n.event.scale
      };
      const o = "translate(" + J.translate + ") scale(" + J.scale + ")";
      B.attr("transform", o), z && z.attr("transform", o);
    }), g.call(M).on("dblclick.zoom", null), Ze(), be(), v(), Ae();
  }
  function wt(e) {
    const n = [];
    for (const t in l) n.push(parseFloat(t));
    n.sort((t, s) => t - s);
    const r = [];
    for (let t = 0; t < n.length; t++)
      r.push({
        level: n[t],
        x: h * (0.5 + m - n[t]),
        y: 900,
        show_upstream: t < n.length - 1,
        show_downstream: t > 0
      });
    z = g.append("svg:g"), P = z.selectAll("g.level-control").data(r).enter().append("svg:g").attr("class", "level-control").attr("transform", (t) => "translate(" + t.x + " " + t.y + ")"), P.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Se(t, "upstream")).append("svg:title").text(w("Collapse/expand upstream")), P.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Se(t, "upstream")), P.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Se(t, "upstream")), P.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Se(t, "downstream")).append("svg:title").text(w("Collapse/expand downstream")), P.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Se(t, "downstream")), P.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Se(t, "downstream")), et();
  }
  return {
    id: "path",
    globals: { reslistfmt: W },
    mount(e, n) {
      if (e && (i = e), n)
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
    resize: $e,
    destroy(e = null) {
      if (V(), Ne(), Q && (clearTimeout(Q), Q = null), ue = null, je(), ne(), N && N.stop(), g)
        try {
          g.remove();
        } catch {
        }
      try {
        pt(e || i);
      } catch {
      }
      I = null, k = null, P = null, z = null, g = null, B = null, J = { translate: [0, 0], scale: 1 }, (!e || e === i) && (i = null);
    }
  };
}
function Ut({ prefix: f = "", t: w = (x) => x } = {}) {
  function x(p) {
    let l = parseInt(p.color);
    if (p.inventory_item || p.leadtime) {
      if (!isNaN(l))
        return l >= 100 && l < 999999 ? "#008000" : l === 0 ? "#f00" : l === 999999 ? "white" : (l = Math.round(l / 100 * 255), "rgb(255," + l + ",0)");
    } else {
      const c = Math.round(parseInt(p.delay) / 8640) / 10;
      if (parseInt(p.criticality) === 999) return "#f00";
      if (c < 0 || c === 0) return "#008000";
      if (c > 0)
        return l > 100 || l < 0 ? "#f00" : "rgb(255," + Math.round(l / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function a(p) {
    return typeof p == "string" || p instanceof String ? p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : p;
  }
  function y(p, l, c) {
    const m = window.gantt, h = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, g = window.jQuery("#jqgh_grid_operationplans").width() || 1, B = g / 1e4, I = 1e4 / g * 0.5, k = [], P = (c.operationplans || []).slice().sort((M, z) => {
      const J = Number(M.start_ts ?? M.startdate ?? M.x ?? 0), ie = Number(z.start_ts ?? z.startdate ?? z.x ?? 0);
      if (J !== ie) return J - ie;
      const E = Number(M.end_ts ?? M.enddate ?? (M.x ?? 0) + (M.w ?? 0)), Q = Number(z.end_ts ?? z.enddate ?? (z.x ?? 0) + (z.w ?? 0));
      if (E !== Q) return E - Q;
      const ue = Number(M.x) || 0, te = Number(z.x) || 0;
      if (ue !== te) return ue - te;
      const G = Number(M.w) || 0, K = Number(z.w) || 0;
      return G !== K ? G - K : String(M.reference || "").localeCompare(String(z.reference || ""));
    }), N = [];
    for (const M of P) {
      const z = Number(M.x) || 0, J = Math.max(Number(M.w) || 0, 1), ie = z + J;
      let E = 0;
      for (; E < k.length; ++E)
        if (z >= k[E] - I) {
          k[E] = ie;
          break;
        }
      E >= k.length && k.push(ie);
      const Q = h[M.type] || "";
      let te = `<a href="${Q ? `${f}/data/input/${Q}/?reference=${encodeURIComponent(String(M.reference || ""))}` : "#"}"><rect class="opplan" x="${z}" y="${-E * m.rowsize}" fill="${x(M)}" width="${J}" height="${m.rowsize - 3}"`;
      M.status === "proposed" && (te += ' fill-opacity="0.5"');
      for (const [G, K] of Object.entries(M))
        K != null && (G === "w" || G === "x" || (te += ` data-${G}="${a(String(K))}"`));
      te += "/></a>", N.push(te);
    }
    return N.push(
      `<line x1="${c.due}" y1="${m.rowsize}" x2="${c.due}" y2="-${k.length * m.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), N.push(
      `<line x1="${c.current}" y1="${m.rowsize}" x2="${c.current}" y2="-${k.length * m.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${m.rowsize * k.length + 3}px"><g class="transformer" transform="scale(${B},1) translate(0, ${(k.length - 1) * m.rowsize + 3})" title="${k.length}">` + N.join(`
`) + "</g></svg>";
  }
  function b(p) {
    if (p === void 0 || p === "") return "";
    let l = "";
    for (const c in p)
      l += p[c] + `<a href="${f}/detail/input/resource/` + window.admin_escape(p[c]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return l;
  }
  function O() {
    const p = this, l = (k) => window.jQuery(p).attr("data-" + k), c = window.gettext || ((k) => k);
    let m = "", h = Math.round(parseFloat(parseInt(l("delay"))) / 8640) / 10;
    h < 0.1 ? h = "" + -h + " days early" : h > 0.1 ? h = "" + h + " days late" : h = "on time", l("description") && (m += c("description") + ": " + l("description") + "<br>"), l("batch") && (m += c("batch") + ": " + l("batch") + "<br>");
    const g = l("type"), B = (k) => window.grid ? window.grid.formatNumber(k) : k, I = (k) => c(k) + "<br>" + (l("operation") ? l("operation") + "<br>" : "") + c("reference") + ": " + l("reference") + "<br>" + m + c("start") + ": " + l("startdate") + "<br>" + c("end") + ": " + l("enddate") + "<br>" + c("quantity") + ": " + B(parseFloat(l("quantity"))) + "<br>" + (l("required_quantity") != null ? c("required quantity") + ": " + B(parseFloat(l("required_quantity"))) + "<br>" : "") + c("criticality") + ": " + l("criticality") + "<br>" + c("delay") + ": " + h + "<br>" + c("status") + ": " + c(l("status")) + "<br>";
    return g === "MO" ? I("manufacturing order") : g === "WO" ? I("work order") : g === "PO" ? I("purchase order").replace(
      "<br>",
      " " + l("item") + " @ " + l("location") + "<br>" + (l("supplier") ? c("supplier") + ": " + l("supplier") + "<br>" : "")
    ) : g === "DO" ? I("distribution order").replace(
      "<br>",
      " " + l("item") + " @ " + l("location") + "<br>" + (l("origin") ? c("origin") + ": " + l("origin") + "<br>" : "")
    ) : g === "STCK" ? c("inventory") + "<br>" + l("item") + " @ " + l("location") + "<br>" + c("quantity") + ": " + B(parseFloat(l("quantity"))) + "<br>" : g === "DLVR" ? c("customer delivery") + "<br>" + m + l("item") + " @ " + l("location") + "<br>" + c("demand") + ": " + l("demand") + "<br>" + c("start") + ": " + l("startdate") + "<br>" + c("end") + ": " + l("enddate") + "<br>" + c("quantity") + ": " + B(parseFloat(l("quantity"))) + "<br>" + c("criticality") + ": " + l("criticality") + "<br>" + c("delay") + ": " + h + "<br>" + c("status") + ": " + c(l("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: y, reslistfmt: b, buildcolor: x, escapeAttribute: a, buildtooltip: O },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(p) {
      if (window.jQuery("#curerror").html(""), p.rows && p.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(w("This demand has not been planned"))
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
const st = Qt(St, "forecast"), Oe = Et(Ht, "forecast"), Kt = [
  // The forecast report. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry).
  st("/forecast/", "forecast-overview", "freppledb.forecast.views.OverviewReport", (f) => it(f)),
  st("/forecast/:name(.+)/", "forecast-overview-detail", "freppledb.forecast.views.OverviewReport", (f) => it(f)),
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
  Oe("/data/forecast/forecast/", "forecast-list", "freppledb.forecast.views.ForecastList"),
  Oe("/data/forecast/measure/", "forecast-measure-list", "freppledb.forecast.views.MeasureList"),
  Oe("/forecast/demand/", "forecast-demand-list", "freppledb.forecast.views.OrderReport"),
  // The forecast constraint report.
  Oe("/constraintforecast/:name(.+)/", "forecast-constraint", "freppledb.forecast.views.ConstraintReport"),
  // The pegging tree of a forecast.
  Oe("/demandpegging/forecast/:name(.+)/", "forecast-demandpegging", "freppledb.forecast.views.PeggingReport", null, (f) => Ut(f)),
  // The supply path of a forecast.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: Ot,
    props: { treeFactory: (f) => Xt(f) },
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.UpstreamForecastPath" }
  }
], Jt = "/spa/api/forecast/context/", rr = { app: "forecast", routes: Kt, contextPath: Jt };
export {
  Jt as contextPath,
  rr as default,
  Kt as routes
};
