import { ref as w, computed as d, onMounted as z, openBlock as y, createElementBlock as S, createElementVNode as B, createBlock as A, unref as C } from "vue";
import { useRoute as R } from "vue-router";
import { t as o, useBootstrapStore as K, apiGet as N, FreppleGrid as P } from "@spa";
const e = {
  reportKey: "freppledb.input.views.capacity.ResourceList",
  title: () => o("resources"),
  editable: !0,
  filterable: !0,
  frozenColumns: 1,
  defaultSort: [0, "asc"],
  columns: [
    { name: "name", label: () => o("name"), formatter: "detail", key: !0 },
    { name: "description", label: () => o("description") },
    { name: "category", label: () => o("category"), initiallyHidden: !0 },
    { name: "type", label: () => o("type") },
    { name: "constrained", label: () => o("constrained") },
    { name: "maximum", label: () => o("maximum") },
    { name: "cost", label: () => o("cost"), initiallyHidden: !0 },
    { name: "lastmodified", label: () => o("last modified") }
  ],
  defaultPreferences: { rows: null, page: 1 }
}, j = {
  key: 0,
  class: "text-center mt-5"
}, E = {
  __name: "ResourceListView",
  setup(T) {
    const f = R(), p = K(), s = w(null), b = d(() => p.prefix + f.path), g = d(() => f.fullPath.slice(f.path.length));
    z(async () => {
      try {
        s.value = await N("/spa/api/input/context/", p);
      } catch {
        s.value = { preferences: {}, reports: {} };
      }
    });
    function v(n, t) {
      const l = t && t.rows;
      let i = n.columns.slice();
      if (l) {
        const r = Object.fromEntries(n.columns.map((a) => [a.name, a])), u = l.map((a) => a[0]);
        i = u.map((a) => r[a]).filter(Boolean);
        for (const a of n.columns)
          u.includes(a.name) || i.push(a);
      }
      const m = n.frozenColumns;
      return i.map((r, u) => {
        const a = l ? l.find((k) => k[0] === r.name) : null, _ = a ? !!a[1] : !!r.initiallyHidden, x = a ? a[2] : r.width || 100, c = {
          name: r.name,
          index: r.name,
          editable: !!r.editable,
          label: typeof r.label == "function" ? r.label() : r.label || r.name,
          width: x,
          counter: u,
          sortable: r.sortable !== !1,
          search: r.search !== !1
        };
        return r.formatter && (c.formatter = r.formatter), r.key && (c.key = !0), _ && (c.hidden = !0), u < m && (c.frozen = !0), JSON.stringify(c);
      }).join(`,
`);
    }
    const h = d(() => {
      var m;
      if (!s.value) return null;
      const n = e.reportKey, t = (s.value.preferences || {})[n] || e.defaultPreferences || {}, l = (s.value.reports || {})[n] || {}, i = e.frozenColumns;
      return {
        reportkey: n,
        report_type: "grid",
        title: typeof e.title == "function" ? e.title() : e.title,
        report: {
          editable: !0,
          filterable: e.filterable !== !1,
          multiselect: e.multiselect !== !1,
          frozenColumns: i,
          variableheight: !0,
          height: null,
          heightmargin: 85,
          isTreeView: !1,
          hasTimeBuckets: !!e.hasTimeBuckets,
          canDuplicate: e.canDuplicate !== !1
        },
        permissions: l.permissions || { hasaddperm: !0, haschangeperm: !0, hasdeleteperm: !0 },
        model: l.model || { app_label: "input", model_name: "resource" },
        colmodel: v(e, t),
        preferences: t,
        favorites: t && t.favorites || {},
        filters: t && t.filter || null,
        sidx: t && t.sidx || (Array.isArray(e.defaultSort) ? (m = e.columns[e.defaultSort[0]]) == null ? void 0 : m.name : "") || "",
        sord: t && t.sord || (Array.isArray(e.defaultSort) ? e.defaultSort[1] : "asc"),
        page: t && t.page || 1,
        pagesize: p.user && p.user.pagesize || 100,
        help_url: e.helpUrl || null,
        actions: e.actions || [],
        default_sort: Array.isArray(e.defaultSort) ? e.defaultSort : []
      };
    });
    return (n, t) => h.value ? (y(), A(C(P), {
      key: 1,
      meta: h.value,
      origin: b.value,
      search: g.value
    }, null, 8, ["meta", "origin", "search"])) : (y(), S("div", j, [...t[0] || (t[0] = [
      B("div", {
        class: "spinner-border",
        role: "status",
        "aria-hidden": "true"
      }, null, -1)
    ])]));
  }
}, H = [
  {
    path: "/data/input/resource/",
    name: "input-resource-list",
    component: E,
    meta: { app: "input", reportKey: "freppledb.input.views.capacity.ResourceList" }
  }
], L = "/spa/api/input/context/", M = { app: "input", routes: H, contextPath: L };
export {
  L as contextPath,
  M as default,
  H as routes
};
