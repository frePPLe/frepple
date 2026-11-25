import { ref as i, computed as N, watch as K, onMounted as A, openBlock as g, createElementBlock as k, createElementVNode as t, normalizeClass as W, toDisplayString as c, unref as a, createCommentVNode as S, withDirectives as R, vModelText as P, vModelCheckbox as X, createVNode as Y, createBlock as Z, createSlots as ee, renderList as te, withCtx as re, renderSlot as ae, normalizeProps as oe, guardReactiveProps as ne } from "vue";
import { useRoute as se, useRouter as le } from "vue-router";
import { useSpaStore as ie, capfirst as s, t as o, FreppleGrid as ce, apiGet as V, apiFetch as L, fetchReportPreferences as de, GridReportView as pe } from "@spa";
const ue = { class: "row form-group mb-0" }, me = { class: "col-md-5" }, fe = {
  key: 0,
  class: "row"
}, ve = { class: "col mt-2" }, he = { class: "alert alert-danger" }, _e = { id: "editreport" }, ye = { class: "row pt-2 pb-2" }, ge = { class: "col-form-label col-md-2 text-end" }, we = {
  class: "fw-bold",
  for: "id_name"
}, be = { class: "controls col-md-10" }, xe = ["placeholder"], ke = { class: "row pt-2 pb-2" }, Se = { class: "col-form-label col-md-2 text-end" }, Re = { for: "id_description" }, Ce = { class: "controls col-md-10" }, Fe = ["placeholder"], qe = { class: "row pt-2 pb-2" }, Te = { class: "form-check-label col-md-2 text-end" }, Me = { for: "id_public" }, Pe = { class: "controls col-md-10" }, Ve = { key: 0 }, Le = { class: "row text-center" }, Oe = { class: "col-md-12" }, Ue = { style: { "table-layout": "fixed", width: "100%" } }, De = { style: { "padding-right": "5px" } }, Ne = { class: "text-start" }, $e = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, ze = ["innerHTML"], Be = {
  key: 1,
  class: "mt-3"
}, Ee = {
  __name: "ReportManagerView",
  setup(m) {
    const f = se(), v = le(), p = ie(), d = i(null), h = i(""), w = i(""), y = i(!1), l = i(""), C = i(""), _ = i(""), b = i(!1), x = i(null), U = i(null), $ = i(null);
    let F = !1;
    const u = N(() => f.params.id || ""), z = N(() => p.prefix + "/reportmanager/" + u.value + "/");
    function q(r) {
      return new URLSearchParams(r).toString();
    }
    async function D() {
      _.value = "", b.value = !1, F = !0;
      try {
        const r = u.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(u.value)}` : "/spa/api/reportmanager/", e = await V(r, p);
        d.value = e.report, h.value = e.report && e.report.name || "", w.value = e.report && e.report.description || "", y.value = !!(e.report && e.report.public), l.value = e.report && e.report.sql || "";
      } catch {
        d.value = null;
      }
      F = !1, b.value = !1, await B(), await E();
    }
    async function B() {
      try {
        C.value = await V("/reportmanager/schema/", p);
      } catch {
        C.value = "";
      }
    }
    async function E() {
      if (x.value = null, !!u.value)
        try {
          const r = await V(`/reportmanager/${u.value}/?format=meta`, p);
          if (r && typeof r == "object") {
            const e = await de(p, r.reportkey);
            x.value = {
              ...r,
              preferences: e,
              favorites: e.favorites || {}
            };
          }
        } catch {
          x.value = null;
        }
    }
    function G(r) {
      const e = r.target.closest("a.schemafield");
      if (!e) return;
      const n = e.querySelector("code"), T = n ? n.textContent : "";
      if (!T) return;
      const M = U.value;
      if (!M) {
        l.value += T + ", ";
        return;
      }
      const J = M.selectionStart || 0, Q = M.selectionEnd || 0;
      l.value = l.value.substring(0, J) + T + ", " + l.value.substring(Q);
    }
    async function H() {
      const r = {
        sql: l.value,
        save: "true",
        name: h.value,
        public: y.value ? "true" : "false",
        description: w.value
      };
      u.value && (r.id = u.value);
      try {
        const e = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: q(r),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          p
        ), n = typeof e == "string" ? JSON.parse(e) : e;
        n.status === "ok" ? (b.value = !1, v.push("/reportmanager/" + n.id + "/"), await D()) : _.value = s(o("Saving the report failed")) + " : " + n.status;
      } catch {
        _.value = s(o("Saving the report failed"));
      }
    }
    async function j() {
      try {
        const r = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: q({ sql: l.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          p
        ), e = typeof r == "string" ? JSON.parse(r) : r;
        e.formatted !== void 0 && (l.value = e.formatted);
      } catch {
      }
    }
    async function I() {
      try {
        const r = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: q({ id: u.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          p
        );
        r === "ok" || r === '"ok"' ? v.push("/data/reportmanager/sqlreport/") : _.value = s(o("Deleting the report failed"));
      } catch {
        _.value = s(o("Deleting the report failed"));
      }
    }
    return K([l, h, w, y], () => {
      F || (b.value = !0);
    }), A(D), (r, e) => (g(), k("div", null, [
      t("div", ue, [
        t("div", me, [
          t("button", {
            class: W(["btn", b.value ? "btn-danger" : "btn-primary"]),
            onClick: H
          }, c(a(s)(a(o)("save"))), 3),
          t("button", {
            class: "btn btn-primary",
            onClick: j
          }, c(a(s)(a(o)("format SQL query"))), 1),
          d.value && d.value.id ? (g(), k("button", {
            key: 0,
            class: "btn btn-primary",
            onClick: I
          }, c(a(s)(a(o)("Delete"))), 1)) : S("", !0)
        ])
      ]),
      _.value ? (g(), k("div", fe, [
        t("div", ve, [
          t("div", he, c(_.value), 1)
        ])
      ])) : S("", !0),
      t("div", _e, [
        t("div", ye, [
          t("div", ge, [
            t("label", we, c(a(s)(a(o)("name"))) + ":", 1)
          ]),
          t("div", be, [
            R(t("input", {
              id: "id_name",
              "onUpdate:modelValue": e[0] || (e[0] = (n) => h.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "300",
              placeholder: a(s)(a(o)("name"))
            }, null, 8, xe), [
              [P, h.value]
            ])
          ])
        ]),
        t("div", ke, [
          t("div", Se, [
            t("label", Re, c(a(s)(a(o)("description"))) + ":", 1)
          ]),
          t("div", Ce, [
            R(t("input", {
              id: "id_description",
              "onUpdate:modelValue": e[1] || (e[1] = (n) => w.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "500",
              placeholder: a(s)(a(o)("description"))
            }, null, 8, Fe), [
              [P, w.value]
            ])
          ])
        ]),
        t("div", qe, [
          t("div", Te, [
            t("label", Me, c(a(s)(a(o)("public"))) + ":", 1)
          ]),
          t("div", Pe, [
            R(t("input", {
              id: "id_public",
              "onUpdate:modelValue": e[2] || (e[2] = (n) => y.value = n),
              class: "form-check-input",
              type: "checkbox",
              style: { transform: "scale(1.5)" }
            }, null, 512), [
              [X, y.value]
            ]),
            y.value && d.value && d.value.user ? (g(), k("span", Ve, "    " + c(a(o)("owned by")) + " " + c(d.value.user.username), 1)) : S("", !0)
          ])
        ]),
        t("div", Le, [
          t("div", Oe, [
            t("table", Ue, [
              t("tr", null, [
                t("td", De, [
                  t("h5", Ne, c(a(s)(a(o)("SQL query"))), 1),
                  R(t("textarea", {
                    ref_key: "statements",
                    ref: U,
                    "onUpdate:modelValue": e[3] || (e[3] = (n) => l.value = n),
                    rows: "10",
                    class: "form-control w-100 font-monospace",
                    style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                  }, null, 512), [
                    [P, l.value]
                  ])
                ]),
                t("td", $e, [
                  t("h5", null, c(a(s)(a(o)("schema"))), 1),
                  t("div", {
                    ref_key: "schema",
                    ref: $,
                    style: { "overflow-y": "scroll", height: "200px" },
                    innerHTML: C.value,
                    onClick: G
                  }, null, 8, ze)
                ])
              ])
            ])
          ])
        ])
      ]),
      x.value ? (g(), k("div", Be, [
        Y(a(ce), {
          meta: x.value,
          origin: z.value
        }, null, 8, ["meta", "origin"])
      ])) : S("", !0)
    ]));
  }
}, Ge = {
  __name: "ReportListView",
  props: {
    // Forwarded to the generic grid screen; owned by the reportmanager routes.
    formatterFactory: { type: Function, default: null },
    treeFactory: { type: Function, default: null }
  },
  setup(m) {
    return (f, v) => (g(), Z(a(pe), {
      "formatter-factory": m.formatterFactory,
      "tree-factory": m.treeFactory
    }, ee({ _: 2 }, [
      te(f.$slots, (p, d) => ({
        name: d,
        fn: re((h) => [
          ae(f.$slots, d, oe(ne(h)))
        ])
      }))
    ]), 1032, ["formatter-factory", "tree-factory"]));
  }
};
function He(m, f, v) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + v.id + '/">' + m + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
function je() {
  return { globals: { reportlink: He, dont_show_related_objects_for_deletion: !0 } };
}
const O = (m, f, v) => ({
  path: m,
  name: f,
  component: Ee,
  meta: { app: "reportmanager", reportKey: v }
}), Ie = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  O("/reportmanager/", "reportmanager", "freppledb.reportmanager.views.ReportManager"),
  O("/reportmanager/:id(.+)/", "reportmanager-detail", "freppledb.reportmanager.views.ReportManager"),
  O("/data/reportmanager/sqlreport/add/", "reportmanager-add", "freppledb.reportmanager.views.ReportManager"),
  // The list of saved SQL reports.
  { path: "/data/reportmanager/sqlreport/", name: "reportmanager-sqlreport-list", component: Ge, props: { formatterFactory: () => je() }, meta: { app: "reportmanager", reportKey: "freppledb.reportmanager.views.ReportList" } }
], Je = "/spa/api/reportmanager/context/", We = { app: "reportmanager", routes: Ie, contextPath: Je };
export {
  Je as contextPath,
  We as default,
  Ie as routes
};
