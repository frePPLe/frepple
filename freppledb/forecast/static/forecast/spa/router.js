import { openBlock as n, createBlock as _, unref as r, withCtx as F, createElementVNode as p, createElementBlock as u, createTextVNode as P, toDisplayString as w, withModifiers as x, createCommentVNode as C, ref as b, onMounted as V, onBeforeUnmount as q, withDirectives as N, vShow as O } from "vue";
import { FreppleGrid as T, useReportScreen as B, NotFound as D, t as g, useSpaStore as G, apiGet as j, fetchReportPreferences as I, requestWidget as R, publishPreferences as M, PivotReportView as K, GridReportView as L } from "@spa";
import { useRoute as U } from "vue-router";
const W = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(s) {
    return (a, o) => (n(), _(r(T), {
      meta: s.meta,
      origin: s.origin,
      search: s.search
    }, {
      "before-table": F(() => [...o[0] || (o[0] = [
        p("div", {
          id: "svggraph",
          style: { clear: "both", height: "400px", padding: "10px", overflow: "auto" }
        }, null, -1)
      ])]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, Y = {
  key: 0,
  class: "text-center mt-5"
}, z = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, A = {
  __name: "PathReportView",
  setup(s) {
    const { meta: a, loading: o, error: v, isNotFound: f, reload: i, origin: c, search: y } = B(["path"]);
    return (k, l) => (n(), u("div", null, [
      r(o) ? (n(), u("div", Y, [...l[1] || (l[1] = [
        p("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : r(f) ? (n(), _(r(D), { key: 1 })) : r(v) ? (n(), u("div", z, [
        P(w(r(g)("Failed to load this report.")) + " ", 1),
        p("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: l[0] || (l[0] = x((...h) => r(i) && r(i)(...h), ["prevent"]))
        }, w(r(g)("Retry")), 1)
      ])) : r(a) ? (n(), _(W, {
        key: 3,
        meta: r(a),
        origin: r(c),
        search: r(y)
      }, null, 8, ["meta", "origin", "search"])) : C("", !0)
    ]));
  }
}, H = {
  key: 0,
  class: "text-center mt-5"
}, J = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Q = "freppledb.forecast.planning", X = "/static/forecast/main.js", Z = "/static/forecast/main.css", E = {
  __name: "ForecastEditorView",
  setup(s) {
    const a = U(), o = G(), v = b(null), f = b(!1), i = b(null);
    let c = !1;
    function y(e) {
      return new Promise((t, $) => {
        if (document.querySelector(`script[data-forecast-editor="${e}"]`)) {
          t();
          return;
        }
        const d = document.createElement("script");
        d.type = "module", d.src = e, d.dataset.forecastEditor = e, d.onload = () => t(), d.onerror = () => $(new Error(`failed to load ${e}`)), document.head.appendChild(d);
      });
    }
    function k(e) {
      if (document.querySelector(`link[data-forecast-editor="${e}"]`)) return;
      const t = document.createElement("link");
      t.rel = "stylesheet", t.href = e, t.dataset.forecastEditor = e, document.head.appendChild(t);
    }
    function l(e, t) {
      window.measures = e.measures || {}, window.bucketsperyear = e.bucketsperyear || [], window.currentbucket = e.currentbucket || "", window.currentdate = e.currentdate || "", window.language = o.language, window.service_token = e.token || "", window.service_url = e.proxied ? `/svc/${o.database}/` : `${location.protocol}//${e.port}/`, M({ preferences: t, favorites: t.favorites || {} });
    }
    async function h() {
      f.value = !0, i.value = null;
      try {
        k(Z);
        const [e, t] = await Promise.all([
          j(`${a.path}?format=json`, o),
          I(o, Q),
          y(X)
        ]);
        l(e, t), e.title && o.pushCrumb(e.title, a.fullPath), await R("forecast:mount-request", "forecast:mounted", {
          target: v.value
        }), c = !0;
      } catch (e) {
        i.value = e, c = !1;
      } finally {
        f.value = !1;
      }
    }
    return V(h), q(() => {
      c && (c = !1, R("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(() => {
      }));
    }), (e, t) => (n(), u("div", null, [
      f.value ? (n(), u("div", H, [...t[0] || (t[0] = [
        p("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : i.value ? (n(), u("div", J, [
        P(w(r(g)("The forecast editor could not be loaded.")) + " ", 1),
        p("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: x(h, ["prevent"])
        }, w(r(g)("Retry")), 1)
      ])) : C("", !0),
      N(p("div", {
        ref_key: "host",
        ref: v
      }, null, 512), [
        [O, !i.value]
      ])
    ]));
  }
}, S = (s, a, o) => ({
  path: s,
  name: a,
  component: K,
  meta: { app: "forecast", reportKey: o }
}), m = (s, a, o) => ({
  path: s,
  name: a,
  component: L,
  meta: { app: "forecast", reportKey: o }
}), ee = [
  // The forecast report.
  S("/forecast/", "forecast-overview", "freppledb.forecast.views.OverviewReport"),
  S("/forecast/:name(.+)/", "forecast-overview-detail", "freppledb.forecast.views.OverviewReport"),
  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: "/forecast/editor/",
    name: "forecast-editor",
    component: E,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: E,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  m("/data/forecast/forecast/", "forecast-list", "freppledb.forecast.views.ForecastList"),
  m("/data/forecast/measure/", "forecast-measure-list", "freppledb.forecast.views.MeasureList"),
  m("/forecast/demand/", "forecast-demand-list", "freppledb.forecast.views.OrderReport"),
  // The forecast constraint report.
  m("/constraintforecast/:name(.+)/", "forecast-constraint", "freppledb.forecast.views.ConstraintReport"),
  // The pegging tree of a forecast.
  m("/demandpegging/forecast/:name(.+)/", "forecast-demandpegging", "freppledb.forecast.views.PeggingReport"),
  // The supply path of a forecast.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: A,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.UpstreamForecastPath" }
  }
], te = "/spa/api/forecast/context/", ne = { app: "forecast", routes: ee, contextPath: te };
export {
  te as contextPath,
  ne as default,
  ee as routes
};
