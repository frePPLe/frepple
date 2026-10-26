import { ref as y, onMounted as C, onBeforeUnmount as $, openBlock as d, createBlock as R, unref as r, withCtx as V, createElementVNode as u, normalizeStyle as F, createElementBlock as w, createTextVNode as z, toDisplayString as b, withModifiers as H, createCommentVNode as M, withDirectives as L, vShow as q } from "vue";
import { FreppleGrid as I, useReportScreen as N, NotFound as T, t as E, useSpaStore as O, apiGet as D, fetchReportPreferences as G, requestWidget as S, publishPreferences as B, PivotReportView as Y, GridReportView as j } from "@spa";
import { useRoute as K } from "vue-router";
const U = { style: { "text-align": "center" } }, k = 150, W = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(s) {
    const a = y(null);
    function o() {
      return typeof window > "u" ? 345 : Math.max(k, Math.min(345, window.innerHeight - 340));
    }
    function p() {
      return typeof window > "u" ? 1 / 0 : Math.max(k, window.innerHeight - 150);
    }
    const n = y(o());
    let i = !1, c = 0, m = 0;
    function _(t) {
      i = !0, c = t.clientY, m = n.value;
      try {
        t.target.setPointerCapture(t.pointerId);
      } catch {
      }
      t.preventDefault();
    }
    function l(t) {
      if (!i) return;
      const h = m + (t.clientY - c);
      n.value = Math.max(k, Math.min(p(), h));
    }
    function f() {
      i = !1;
    }
    function e() {
      n.value > p() && (n.value = p());
    }
    return C(() => {
      window.addEventListener("pointermove", l), window.addEventListener("pointerup", f), window.addEventListener("resize", e);
    }), $(() => {
      window.removeEventListener("pointermove", l), window.removeEventListener("pointerup", f), window.removeEventListener("resize", e);
    }), (t, h) => (d(), R(r(I), {
      meta: s.meta,
      origin: s.origin,
      search: s.search
    }, {
      "before-table": V(() => [
        u("div", {
          ref_key: "graphHost",
          ref: a,
          "data-d3-path": "",
          id: "svggraph",
          style: F({ clear: "both", height: n.value + "px", overflow: "hidden" })
        }, null, 4),
        u("div", U, [
          u("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: _
          }, null, 32)
        ]),
        h[0] || (h[0] = u("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, A = {
  key: 0,
  class: "text-center mt-5"
}, J = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Q = {
  __name: "PathReportView",
  setup(s) {
    const { meta: a, loading: o, error: p, isNotFound: n, reload: i, origin: c, search: m } = N(["path"]);
    return (_, l) => (d(), w("div", null, [
      r(o) ? (d(), w("div", A, [...l[1] || (l[1] = [
        u("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : r(n) ? (d(), R(r(T), { key: 1 })) : r(p) ? (d(), w("div", J, [
        z(b(r(E)("Failed to load this report.")) + " ", 1),
        u("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: l[0] || (l[0] = H((...f) => r(i) && r(i)(...f), ["prevent"]))
        }, b(r(E)("Retry")), 1)
      ])) : r(a) ? (d(), R(W, {
        key: 3,
        meta: r(a),
        origin: r(c),
        search: r(m)
      }, null, 8, ["meta", "origin", "search"])) : M("", !0)
    ]));
  }
}, X = {
  key: 0,
  class: "text-center mt-5"
}, Z = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, ee = "freppledb.forecast.planning", te = "/static/forecast/main.js", re = "/static/forecast/main.css", x = {
  __name: "ForecastEditorView",
  setup(s) {
    const a = K(), o = O(), p = y(null), n = y(!1), i = y(null);
    let c = !1;
    function m(e) {
      return new Promise((t, h) => {
        if (document.querySelector(`script[data-forecast-editor="${e}"]`)) {
          t();
          return;
        }
        const v = document.createElement("script");
        v.type = "module", v.src = e, v.dataset.forecastEditor = e, v.onload = () => t(), v.onerror = () => h(new Error(`failed to load ${e}`)), document.head.appendChild(v);
      });
    }
    function _(e) {
      if (document.querySelector(`link[data-forecast-editor="${e}"]`)) return;
      const t = document.createElement("link");
      t.rel = "stylesheet", t.href = e, t.dataset.forecastEditor = e, document.head.appendChild(t);
    }
    function l(e, t) {
      window.measures = e.measures || {}, window.bucketsperyear = e.bucketsperyear || [], window.currentbucket = e.currentbucket || "", window.currentdate = e.currentdate || "", window.language = o.language, window.service_token = e.token || "", window.service_url = e.proxied ? `/svc/${o.database}/` : `${location.protocol}//${e.port}/`, B({ preferences: t, favorites: t.favorites || {} });
    }
    async function f() {
      n.value = !0, i.value = null;
      try {
        _(re);
        const [e, t] = await Promise.all([
          D(`${a.path}?format=json`, o),
          G(o, ee),
          m(te)
        ]);
        l(e, t), e.title && o.pushCrumb(e.title, a.fullPath), await S("forecast:mount-request", "forecast:mounted", {
          target: p.value
        }), c = !0;
      } catch (e) {
        i.value = e, c = !1;
      } finally {
        n.value = !1;
      }
    }
    return C(f), $(() => {
      c && (c = !1, S("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(() => {
      }));
    }), (e, t) => (d(), w("div", null, [
      n.value ? (d(), w("div", X, [...t[0] || (t[0] = [
        u("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : i.value ? (d(), w("div", Z, [
        z(b(r(E)("The forecast editor could not be loaded.")) + " ", 1),
        u("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: H(f, ["prevent"])
        }, b(r(E)("Retry")), 1)
      ])) : M("", !0),
      L(u("div", {
        ref_key: "host",
        ref: p
      }, null, 512), [
        [q, !i.value]
      ])
    ]));
  }
}, P = (s, a, o) => ({
  path: s,
  name: a,
  component: Y,
  meta: { app: "forecast", reportKey: o }
}), g = (s, a, o) => ({
  path: s,
  name: a,
  component: j,
  meta: { app: "forecast", reportKey: o }
}), oe = [
  // The forecast report.
  P("/forecast/", "forecast-overview", "freppledb.forecast.views.OverviewReport"),
  P("/forecast/:name(.+)/", "forecast-overview-detail", "freppledb.forecast.views.OverviewReport"),
  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: "/forecast/editor/",
    name: "forecast-editor",
    component: x,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: x,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  g("/data/forecast/forecast/", "forecast-list", "freppledb.forecast.views.ForecastList"),
  g("/data/forecast/measure/", "forecast-measure-list", "freppledb.forecast.views.MeasureList"),
  g("/forecast/demand/", "forecast-demand-list", "freppledb.forecast.views.OrderReport"),
  // The forecast constraint report.
  g("/constraintforecast/:name(.+)/", "forecast-constraint", "freppledb.forecast.views.ConstraintReport"),
  // The pegging tree of a forecast.
  g("/demandpegging/forecast/:name(.+)/", "forecast-demandpegging", "freppledb.forecast.views.PeggingReport"),
  // The supply path of a forecast.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: Q,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.UpstreamForecastPath" }
  }
], ae = "/spa/api/forecast/context/", le = { app: "forecast", routes: oe, contextPath: ae };
export {
  ae as contextPath,
  le as default,
  oe as routes
};
