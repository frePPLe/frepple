import { ref as j, computed as K, onMounted as q, openBlock as J, createElementBlock as L, createElementVNode as X, createBlock as Y, unref as Z } from "vue";
import { useRoute as ee } from "vue-router";
import { t as m, useBootstrapStore as te, apiGet as ae, FrepplePivotGrid as re } from "@spa";
const h = {
  reportKey: "freppledb.output.views.resource.OverviewReport",
  title: () => m("Resource report"),
  type: "pivot",
  renderer: "resource",
  editable: !1,
  hasTimeBuckets: !0,
  columns: [
    { name: "resource", label: () => m("resource"), key: !0 },
    { name: "description", label: () => m("description"), initiallyHidden: !0 },
    { name: "category", label: () => m("category"), initiallyHidden: !0 },
    { name: "type", label: () => m("type"), initiallyHidden: !0 },
    { name: "constrained", label: () => m("constrained"), initiallyHidden: !0 },
    { name: "maximum", label: () => m("maximum"), initiallyHidden: !0 },
    { name: "cost", label: () => m("cost"), initiallyHidden: !0 },
    { name: "location__name", label: () => m("location") },
    { name: "avgutil", label: () => m("utilization %") }
  ],
  crosses: [
    { key: "available", title: () => m("available") },
    { key: "unavailable", title: () => m("unavailable"), initiallyHidden: !0 },
    { key: "setuptime", title: () => m("setup"), initiallyHidden: !0 },
    { key: "load", title: () => m("load") },
    { key: "utilization", title: () => m("utilization %") },
    { key: "load_confirmed", title: () => m("load confirmed") }
  ],
  defaultPreferences: { mode: "table", page: 1 }
};
function ne() {
  return typeof window > "u" ? null : window.d3 || null;
}
function oe(l) {
  return !l || !l.scale ? !1 : typeof l.scale.ordinal == "function" && typeof l.scale.linear == "function" && typeof l.select == "function" && typeof (l.svg && l.svg.axis) == "function";
}
function ie() {
  const l = ne();
  return oe(l) ? l : null;
}
function U({ prefix: l = "", t: g = (r) => r, dateStyleWithHours: F = !1 } = {}) {
  let r = [], b = [], y = {};
  function O(c, i, v) {
    b = i || [], r = v || [], y = {};
    for (const d of b) y[d] = 0;
  }
  const w = (c) => window.grid.formatNumber(c), x = (c) => window.admin_escape(c), o = () => F;
  function M(c, i, v) {
    let d = "";
    for (const f in b)
      switch (b[f]) {
        case 3:
          if (c[3] != 0) {
            const e = v.type, T = typeof e < "u" && String(e).includes("bucket") ? "&operationplan__startdate__gte=" : o() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            d += w(c[3]) + `<a href="${l}/data/input/operationplanresource/resource/${x(v.resource)}/?noautofilter&operationplan__startdate__lt=` + i.colModel.enddate + T + i.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else d += "0<br>";
          break;
        case 4:
          c[4] > 95 ? d += '<span class="highutil">' + c[4] + "%</span><br>" : d += c[4] + "%<br>";
          break;
        default:
          d += w(c[b[f]]) + "<br>";
      }
    return d;
  }
  function R(c) {
    const i = ie();
    if (!i) return;
    const v = window.jQuery;
    v("#curerror").html("");
    const d = !!document.getElementById("graph"), f = d ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, A = Math.max(v(d ? "#graph" : "#grid_graph").width() - f.left - f.right, 0), e = (d ? v("#graph").height() : 80) - f.top - f.bottom, z = [];
    let T = 0;
    for (const C in r)
      z.push(r[C].name), T = Math.max(r[C].name.length, T);
    const D = i.scale.ordinal().domain(z).rangeRoundBands([0, A], 0), E = D.rangeBand();
    !d && window.graph && window.graph.header && window.graph.header(f.left, D);
    const s = i.scale.linear().rangeRound([e, 0]);
    (d ? [document.getElementById("graph")] : v("#grid").find(".graph").toArray()).forEach((C, $) => {
      v(C).html("");
      const P = i.select(C).append("svg").attr("class", "graphcell").attr("width", A + f.left + f.right).attr("height", e + f.top + f.bottom).append("g").attr("transform", "translate(" + f.left + "," + f.top + ")");
      let B = 0;
      const N = [], I = [];
      for (const a in r) {
        const t = c.rows[$][r[a].name];
        N.push({
          resource: c.rows[$].resource,
          type: c.rows[$].type,
          bucket: a,
          available: t[0],
          unavailable: t[1],
          setup: t[2],
          load: t[3],
          perc: t[4],
          load_confirmed: t[5]
        }), 1 in y ? (t[0] + t[1] > B && (B = t[0] + t[1]), t[1] + t[2] + t[3] > B && (B = t[1] + t[2] + t[3])) : (t[0] > B && (B = t[0]), t[2] + t[3] > B && (B = t[2] + t[3]));
      }
      if (s.domain([0, B]), P.selectAll("g").data(N).enter().append("g").attr("transform", (a) => "translate(" + D(r[a.bucket].name) + ",0)").each(function(a) {
        const t = i.select(this);
        let n = 0, p = 0, S = a.load, H = a.available - a.setup - S, _ = 0;
        if (H < 0 && (_ = -H, H = 0, S = a.available - a.setup), a.unavailable > 0 && 1 in y && (n = p + a.unavailable, t.append("rect").attr("width", E).attr("y", s(n)).attr("height", s(p) - s(n)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), p = n), a.setup > 0 && 2 in y && (n = p + a.setup, t.append("rect").attr("width", E).attr("y", s(n)).attr("height", s(p) - s(n)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), p = n), a.load_confirmed > 0 && 5 in y && (n = p + a.load_confirmed, t.append("rect").attr("width", E).attr("y", s(n)).attr("height", s(p) - s(n)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), p = n), S > 0 && 3 in y && (n = p + S, 5 in y && (n -= a.load_confirmed), t.append("rect").attr("width", E).attr("y", s(n)).attr("height", s(p) - s(n)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), p = n), _ > 0 && (n = p + _, t.append("rect").attr("width", E).attr("y", s(n)).attr("height", s(p) - s(n)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in y) {
          const u = 1 in y ? a.available + a.unavailable : a.available;
          I.push([D(r[a.bucket].name), s(u)]), I.push([D(r[a.bucket].name) + E, s(u)]);
        }
        t.append("rect").attr("height", e).attr("width", E).attr("fill-opacity", 0).on("click", function(u) {
          if (i.event.defaultPrevented || u.load + u.setup == 0) return;
          i.select("#tooltip").style("display", "none");
          const G = u.type, W = typeof G < "u" && String(G).includes("bucket");
          window.location = `${l}/data/input/operationplanresource/resource/${x(u.resource)}/?noautofilter&operationplan__startdate__lt=${r[u.bucket].enddate}` + (W ? "&operationplan__startdate__gte=" : o() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + r[u.bucket].startdate, i.event.stopPropagation();
        }).on("mouseenter", function(u) {
          window.graph.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + r[u.bucket].name + "&nbsp;" + u.perc + "%</div><table><tr><td>" + k(g("available")) + '</td><td style="text-align:center">' + w(u.available) + "</td></tr><tr><td>" + k(g("unavailable")) + '</td><td style="text-align:center">' + w(u.unavailable) + "</td></tr><tr><td>" + k(g("setup")) + '</td><td style="text-align:center">' + w(u.setup) + "</td></tr><tr><td>" + k(g("load")) + '</td><td style="text-align:center">' + w(u.load) + "</td></tr><tr><td>" + k(g("load confirmed")) + '</td><td style="text-align:center">' + w(u.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
      }), 0 in y) {
        const a = i.svg.line().x((t) => t[0]).y((t) => t[1]);
        P.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", a(I));
      }
      const V = i.svg.axis().scale(s).orient("left").tickFormat(i.format("s"));
      if (!d)
        P.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(V));
      else {
        P.append("g").attr("class", "y axis").call(V);
        const a = Math.ceil(r.length / A * T * 10) || 1, t = [];
        for (const _ in r) _ % a === 0 && t.push(r[_].name);
        const n = i.svg.axis().scale(D).tickValues(t).orient("bottom");
        P.append("g").attr("class", "x axis").attr("transform", "translate(0," + e + ")").call(n);
        const p = P.append("g"), S = [
          [k(g("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [k(g("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [k(g("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [k(g("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [k(g("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let H = 0;
        for (const _ of S)
          _[2] >= 0 && !(_[2] in y) || (p.append("rect").attr("x", A + 82).attr("width", 18).attr("height", 18).style("fill", _[1]).attr("transform", "translate(0," + (H * 20 + 10) + ")"), p.append("text").attr("x", A + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(_[0]).attr("transform", "translate(0," + (H * 20 + 10) + ")"), H += 1);
      }
    });
  }
  return { init: O, crosses: M, drawGraphs: R };
}
function k(l) {
  return l && l.charAt(0).toUpperCase() + l.slice(1);
}
const le = {
  key: 0,
  class: "text-center mt-5"
}, Q = {
  __name: "ResourceView",
  setup(l) {
    const g = (x) => U(x), F = ee(), r = te(), b = j(null), y = K(() => r.prefix + F.path), O = K(() => F.fullPath.slice(F.path.length));
    q(async () => {
      try {
        b.value = await ae("/spa/api/output/context/", r);
      } catch {
        b.value = { preferences: {}, reports: {}, horizon: {} };
      }
    });
    const w = K(() => {
      if (!b.value) return null;
      const x = h.reportKey, o = (b.value.preferences || {})[x] || h.defaultPreferences || {}, M = (b.value.reports || {})[x] || {}, R = b.value.horizon || {}, c = R.timebuckets || [], i = F.params && F.params.name ? [F.params.name] : [], v = i.length > 0;
      U({
        prefix: r.prefix,
        t: (e) => e,
        dateStyleWithHours: !!R.date_style_with_hours
      }).init(
        (h.crosses || []).map((e) => e.key),
        o.crosses || (h.crosses || []).map((e) => e.key),
        c
      );
      const f = h.columns.map((e) => ({
        name: e.name,
        index: e.name,
        editable: !!e.editable,
        label: typeof e.label == "function" ? e.label() : e.label || e.name,
        width: e.width || 100,
        sortable: !1,
        title: !1
      })), A = (o.crosses || (h.crosses || []).map((e) => e.key)).map((e) => (h.crosses || []).findIndex((z) => z.key === e)).filter((e) => e >= 0);
      return {
        reportkey: x,
        report_type: "pivot",
        title: typeof h.title == "function" ? h.title() : h.title,
        post_title: v && h.postTitle || "",
        renderer: h.renderer,
        report: {
          editable: !1,
          filterable: !0,
          multiselect: !1,
          hasTimeBuckets: !0,
          height: null,
          heightmargin: 85,
          isTreeView: !1,
          canDuplicate: !1,
          variableheight: !0
        },
        permissions: M.permissions || { hasaddperm: !1, haschangeperm: !1, hasdeleteperm: !1 },
        model: M.model || { app_label: "output", model_name: "resource" },
        colmodel: JSON.stringify(f).slice(1, -1),
        preferences: o,
        favorites: o && o.favorites || {},
        filters: o && o.filter || null,
        sidx: o && o.sidx || "",
        sord: o && o.sord || "asc",
        page: o && o.page || 1,
        pagesize: r.user && r.user.pagesize || 100,
        help_url: h.helpUrl || null,
        actions: h.actions || [],
        mode: o && o.mode || "table",
        args: i,
        timebuckets: c,
        cross_idx: JSON.stringify(A),
        cross_list: (h.crosses || []).map((e, z) => ({ key: e.key, name: typeof e.title == "function" ? e.title() : e.title || e.key })).map((e) => JSON.stringify(e)).join(`,
`),
        date_style_with_hours: !!R.date_style_with_hours,
        report_startdate: R.report_startdate || null,
        report_enddate: R.report_enddate || null,
        current_date: R.current_date || null,
        scenario_permissions: [],
        extra: {}
      };
    });
    return (x, o) => w.value ? (J(), Y(Z(re), {
      key: 1,
      meta: w.value,
      origin: y.value,
      search: O.value,
      "renderer-factory": g
    }, null, 8, ["meta", "origin", "search"])) : (J(), L("div", le, [...o[0] || (o[0] = [
      X("div", {
        class: "spinner-border",
        role: "status",
        "aria-hidden": "true"
      }, null, -1)
    ])]));
  }
}, se = [
  {
    path: "/resource/",
    name: "output-resource",
    component: Q,
    meta: { app: "output", reportKey: "freppledb.output.views.resource.OverviewReport" }
  },
  {
    path: "/resource/:name/",
    name: "output-resource-detail",
    component: Q,
    meta: { app: "output", reportKey: "freppledb.output.views.resource.OverviewReport" }
  }
], ce = "/spa/api/output/context/", me = { app: "output", routes: se, contextPath: ce };
export {
  ce as contextPath,
  me as default,
  se as routes
};
