import { ref as d, computed as I, watch as oe, onMounted as ae, openBlock as y, createElementBlock as S, Fragment as re, createVNode as j, unref as o, createElementVNode as e, normalizeClass as se, toDisplayString as p, createCommentVNode as R, withDirectives as q, vModelText as $, vModelCheckbox as ne, nextTick as le, provide as ie, createBlock as ce, withCtx as T, renderSlot as L, normalizeProps as M, guardReactiveProps as P } from "vue";
import { useRoute as de, useRouter as pe } from "vue-router";
import { useSpaStore as J, TitleRow as ue, t as n, capfirst as l, FreppleGrid as me, apiGet as U, apiFetch as N, fetchReportPreferences as fe, FormatterCreatorKey as ve, GridReportView as he } from "@spa";
const _e = { class: "row form-group mb-0" }, ge = { class: "col-md-5" }, ye = {
  key: 0,
  class: "row"
}, we = { class: "col mt-2" }, be = { class: "alert alert-danger" }, xe = { id: "editreport" }, ke = { class: "row pt-2 pb-2" }, Se = { class: "col-form-label col-md-2 text-end" }, Ce = {
  class: "fw-bold",
  for: "id_name"
}, Re = { class: "controls col-md-10" }, qe = ["placeholder"], Te = { class: "row pt-2 pb-2" }, Le = { class: "col-form-label col-md-2 text-end" }, Me = { for: "id_description" }, Pe = { class: "controls col-md-10" }, Ve = ["placeholder"], De = { class: "row pt-2 pb-2" }, Fe = { class: "form-check-label col-md-2 text-end" }, Oe = { for: "id_public" }, $e = { class: "controls col-md-10" }, Ue = { key: 0 }, Ne = { class: "row text-center" }, ze = { class: "col-md-12" }, Be = { style: { "table-layout": "fixed", width: "100%" } }, Ee = { style: { "padding-right": "5px" } }, Ge = { class: "text-start" }, He = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, Ie = ["innerHTML"], je = {
  key: 1,
  class: "mt-3"
}, Je = {
  __name: "ReportManagerView",
  setup(V) {
    const C = de(), g = pe(), u = J(), m = d(null), i = d(""), h = d(""), s = d(!1), c = d(""), D = d(""), _ = d(""), w = d(!1), b = d(null), B = d(null), K = d(null);
    let F = !1;
    const f = I(() => C.params.id || ""), Q = I(
      () => u.prefix + "/reportmanager/" + f.value + "/"
    );
    function O(a) {
      return new URLSearchParams(a).toString();
    }
    async function E() {
      _.value = "", w.value = !1, F = !0;
      try {
        const a = f.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(f.value)}` : "/spa/api/reportmanager/", t = await U(a, u);
        m.value = t.report, i.value = t.report && t.report.name || "", h.value = t.report && t.report.description || "", s.value = !!(t.report && t.report.public), c.value = t.report && t.report.sql || "";
      } catch {
        m.value = null;
      }
      F = !1, w.value = !1, await Promise.all([A(), W()]);
    }
    async function A() {
      try {
        D.value = await U("/reportmanager/schema/", u);
      } catch {
        D.value = "";
      }
    }
    async function W() {
      if (b.value = null, !!f.value)
        try {
          const a = await U(
            `/reportmanager/${f.value}/?format=meta`,
            u
          );
          if (a && typeof a == "object") {
            const t = await fe(u, a.reportkey);
            b.value = {
              ...a,
              preferences: t,
              favorites: t.favorites || {}
            };
          }
        } catch {
          b.value = null;
        }
    }
    async function X(a) {
      const t = a.target.closest(".schema-header");
      if (t) {
        const r = t.nextElementSibling;
        if (!(r != null && r.classList.contains("collapse"))) return;
        a.preventDefault();
        const x = r.classList.contains("show");
        window.bootstrap.Collapse.getOrCreateInstance(r, { toggle: !1 }).toggle();
        const v = t.querySelector("span.fa");
        v && (v.classList.toggle("fa-plus", x), v.classList.toggle("fa-minus", !x));
      } else {
        const r = a.target.closest("a.schemafield");
        if (!r) return;
        a.preventDefault();
        const x = r.querySelector("code"), v = x ? x.textContent : "";
        if (!v) return;
        const k = B.value;
        if (!k) {
          c.value += v + ", ";
          return;
        }
        const G = k.selectionStart || 0, te = k.selectionEnd || 0;
        c.value = c.value.substring(0, G) + v + ", " + c.value.substring(te);
        const H = G + v.length + 2;
        await le(), k.focus(), k.setSelectionRange(H, H);
      }
    }
    async function Y() {
      const a = {
        sql: c.value,
        save: "true",
        name: i.value,
        public: s.value ? "true" : "false",
        description: h.value
      };
      f.value && (a.id = f.value);
      try {
        const t = await N(
          "/reportmanager/",
          {
            method: "POST",
            body: O(a),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), r = typeof t == "string" ? JSON.parse(t) : t;
        r.status === "ok" ? (w.value = !1, g.push("/reportmanager/" + r.id + "/"), await E()) : _.value = l(n("Saving the report failed")) + " : " + r.status;
      } catch {
        _.value = l(n("Saving the report failed"));
      }
    }
    async function Z() {
      try {
        const a = await N(
          "/reportmanager/",
          {
            method: "POST",
            body: O({ sql: c.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), t = typeof a == "string" ? JSON.parse(a) : a;
        t.formatted !== void 0 && (c.value = t.formatted);
      } catch {
      }
    }
    async function ee() {
      try {
        const a = await N(
          "/reportmanager/",
          {
            method: "POST",
            body: O({ id: f.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        );
        a === "ok" || a === '"ok"' ? g.push("/data/reportmanager/sqlreport/") : _.value = l(n("Deleting the report failed"));
      } catch {
        _.value = l(n("Deleting the report failed"));
      }
    }
    return oe([c, i, h, s], () => {
      F || (w.value = !0);
    }), ae(E), (a, t) => (y(), S(re, null, [
      j(o(ue), {
        title: o(n)("Add custom report"),
        "help-url": "user-interface/report-manager.html"
      }, null, 8, ["title"]),
      e("div", null, [
        e("div", _e, [
          e("div", ge, [
            e("button", {
              class: se(["btn me-1", w.value ? "btn-danger" : "btn-primary"]),
              onClick: Y
            }, p(o(l)(o(n)("save"))), 3),
            e("button", {
              class: "btn btn-primary",
              onClick: Z
            }, p(o(l)(o(n)("format SQL query"))), 1),
            m.value && m.value.id ? (y(), S("button", {
              key: 0,
              class: "btn btn-primary",
              onClick: ee
            }, p(o(l)(o(n)("Delete"))), 1)) : R("", !0)
          ])
        ]),
        _.value ? (y(), S("div", ye, [
          e("div", we, [
            e("div", be, p(_.value), 1)
          ])
        ])) : R("", !0),
        e("div", xe, [
          e("div", ke, [
            e("div", Se, [
              e("label", Ce, p(o(l)(o(n)("name"))) + ":", 1)
            ]),
            e("div", Re, [
              q(e("input", {
                id: "id_name",
                "onUpdate:modelValue": t[0] || (t[0] = (r) => i.value = r),
                type: "text",
                class: "form-control vTextField",
                maxlength: "300",
                placeholder: o(l)(o(n)("name"))
              }, null, 8, qe), [
                [$, i.value]
              ])
            ])
          ]),
          e("div", Te, [
            e("div", Le, [
              e("label", Me, p(o(l)(o(n)("description"))) + ":", 1)
            ]),
            e("div", Pe, [
              q(e("input", {
                id: "id_description",
                "onUpdate:modelValue": t[1] || (t[1] = (r) => h.value = r),
                type: "text",
                class: "form-control vTextField",
                maxlength: "500",
                placeholder: o(l)(o(n)("description"))
              }, null, 8, Ve), [
                [$, h.value]
              ])
            ])
          ]),
          e("div", De, [
            e("div", Fe, [
              e("label", Oe, p(o(l)(o(n)("public"))) + ":", 1)
            ]),
            e("div", $e, [
              q(e("input", {
                id: "id_public",
                "onUpdate:modelValue": t[2] || (t[2] = (r) => s.value = r),
                class: "form-check-input",
                type: "checkbox",
                style: { transform: "scale(1.5)" }
              }, null, 512), [
                [ne, s.value]
              ]),
              s.value && m.value && m.value.user ? (y(), S("span", Ue, "    " + p(o(n)("owned by")) + " " + p(m.value.user.username), 1)) : R("", !0)
            ])
          ]),
          e("div", Ne, [
            e("div", ze, [
              e("table", Be, [
                e("tr", null, [
                  e("td", Ee, [
                    e("h5", Ge, p(o(l)(o(n)("SQL query"))), 1),
                    q(e("textarea", {
                      ref_key: "statements",
                      ref: B,
                      "onUpdate:modelValue": t[3] || (t[3] = (r) => c.value = r),
                      rows: "10",
                      class: "form-control w-100 font-monospace",
                      style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                    }, null, 512), [
                      [$, c.value]
                    ])
                  ]),
                  e("td", He, [
                    e("h5", null, p(o(l)(o(n)("schema"))), 1),
                    e("div", {
                      ref_key: "schema",
                      ref: K,
                      style: { "overflow-y": "scroll", height: "200px" },
                      innerHTML: D.value,
                      onClick: X
                    }, null, 8, Ie)
                  ])
                ])
              ])
            ])
          ])
        ]),
        b.value ? (y(), S("div", je, [
          j(o(me), {
            meta: b.value,
            origin: Q.value
          }, null, 8, ["meta", "origin"])
        ])) : R("", !0)
      ])
    ], 64));
  }
}, Ke = {
  __name: "ReportListView",
  setup(V) {
    const g = J().prefix || "";
    function u(i, h, s) {
      return '<a href="' + g + "/reportmanager/" + s.id + '/">' + i + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
    }
    function m() {
      return {
        globals: { reportlink: u, dont_show_related_objects_for_deletion: !0 }
      };
    }
    return ie(ve, m), (i, h) => (y(), ce(o(he), null, {
      save_undo_buttons: T((s) => [
        L(i.$slots, "save_undo_buttons", M(P(s)))
      ]),
      toolicons: T((s) => [
        L(i.$slots, "toolicons", M(P(s)))
      ]),
      "toolicons-extra": T((s) => [
        L(i.$slots, "toolicons-extra", M(P(s)))
      ]),
      after_table: T((s) => [
        L(i.$slots, "after_table", M(P(s)))
      ]),
      _: 3
    }));
  }
}, z = (V, C, g) => ({
  path: V,
  name: C,
  component: Je,
  meta: { app: "reportmanager", reportKey: g }
}), Qe = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  z(
    "/reportmanager/",
    "reportmanager",
    "freppledb.reportmanager.views.ReportManager"
  ),
  z(
    "/reportmanager/:id(.+)/",
    "reportmanager-detail",
    "freppledb.reportmanager.views.ReportManager"
  ),
  z(
    "/data/reportmanager/sqlreport/add/",
    "reportmanager-add",
    "freppledb.reportmanager.views.ReportManager"
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: "/data/reportmanager/sqlreport/",
    name: "reportmanager-sqlreport-list",
    component: Ke,
    meta: {
      app: "reportmanager",
      reportKey: "freppledb.reportmanager.views.ReportList"
    }
  }
], Ae = "reportmanager", We = 600, et = { app: Ae, order: We, routes: Qe };
export {
  Ae as app,
  et as default,
  We as order,
  Qe as routes
};
