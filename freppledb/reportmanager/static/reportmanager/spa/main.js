import { ref as p, computed as P, watch as X, onMounted as pe, onBeforeUnmount as me, openBlock as h, createElementBlock as _, Fragment as Z, createVNode as Q, unref as r, createElementVNode as e, toDisplayString as i, normalizeClass as ve, createCommentVNode as S, withDirectives as V, vModelText as I, vModelCheckbox as fe, vShow as he, nextTick as ge, provide as _e, resolveComponent as ye, createBlock as be, withCtx as R, createTextVNode as M, renderSlot as U, normalizeProps as E, guardReactiveProps as $ } from "vue";
import { useRoute as we, useRouter as xe } from "vue-router";
import { useSpaStore as ee, t as l, TitleRow as ke, capfirst as u, FreppleGrid as Se, apiGet as Y, apiPost as G, fetchReportPreferences as Ce, FormatterCreatorKey as Re, GridReportView as qe } from "@spa";
function j(b, w = "") {
  const y = w || "";
  return b ? y + (b.startsWith("/") ? b : "/" + b) || "/" : y || "/";
}
const Le = {
  key: 0,
  class: "row"
}, Te = { class: "col mt-2" }, Ve = { class: "alert alert-danger" }, Me = { class: "row form-group mb-0" }, De = { class: "col-md-5" }, Pe = ["title"], Ue = {
  key: 0,
  class: "row"
}, Ee = { class: "col mt-2" }, $e = { class: "alert alert-danger" }, Fe = { id: "editreport" }, Be = { class: "row pt-2 pb-2" }, Ne = { class: "col-form-label col-md-2 text-end" }, Oe = {
  class: "fw-bold",
  for: "id_name"
}, ze = { class: "controls col-md-10" }, Ie = ["placeholder", "readonly"], Ye = { class: "row pt-2 pb-2" }, Ge = { class: "col-form-label col-md-2 text-end" }, He = { for: "id_description" }, Qe = { class: "controls col-md-10" }, je = ["placeholder", "readonly"], Ae = { class: "row pt-2 pb-2" }, Je = { class: "form-check-label col-md-2 text-end" }, Ke = { for: "id_public" }, We = { class: "controls col-md-10" }, Xe = ["disabled"], Ze = { key: 0 }, et = { class: "row text-center" }, tt = { class: "col-md-12" }, rt = { style: { "table-layout": "fixed", width: "100%" } }, ot = { style: { "padding-right": "5px" } }, at = { class: "text-start" }, lt = ["readonly"], nt = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, st = ["innerHTML"], it = {
  key: 1,
  class: "mt-3"
}, ut = {
  __name: "ReportManagerView",
  setup(b) {
    const w = we(), y = xe(), d = ee(), m = p(null), v = p(""), a = p(""), g = p(!1), s = p(""), c = p(!1), F = p(!1), B = p(""), k = p(""), C = p(!1), q = p(null), A = p(null), te = p(null), D = p(!0), re = P(
      () => m.value && m.value.name ? m.value.name : l("Add custom report")
    ), oe = P(() => {
      if (!g.value || !m.value || !m.value.user) return !1;
      const o = m.value.user.username, t = d.user && d.user.username;
      return !!o && o !== t;
    });
    let N = !1;
    const f = P(() => w.params.id || ""), ae = P(
      () => d.prefix + "/reportmanager/" + f.value + "/"
    );
    function O(o) {
      return new URLSearchParams(o).toString();
    }
    async function z() {
      k.value = "", C.value = !1, F.value = !1, N = !0;
      try {
        const o = f.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(f.value)}` : "/spa/api/reportmanager/", t = await Y(o, d);
        m.value = t.report, c.value = !!t.can_edit, v.value = t.report && t.report.name || "", a.value = t.report && t.report.description || "", g.value = !!(t.report && t.report.public), s.value = t.report && t.report.sql || "";
      } catch {
        m.value = null, c.value = !1, F.value = !0;
      }
      D.value = !f.value, N = !1, C.value = !1, await Promise.all([le(), ne()]);
    }
    async function le() {
      try {
        B.value = await Y("/reportmanager/schema/", d);
      } catch {
        B.value = "";
      }
    }
    async function ne() {
      if (q.value = null, !!f.value)
        try {
          const o = await Y(
            `/reportmanager/${f.value}/?format=meta`,
            d
          );
          if (o && typeof o == "object") {
            const t = await Ce(d, o.reportkey);
            q.value = {
              ...o,
              preferences: t,
              favorites: t.favorites || {}
            };
          }
        } catch {
          q.value = null;
        }
    }
    async function se(o) {
      if (!c.value) return;
      const t = o.target.closest(".schema-header");
      if (t) {
        const n = t.nextElementSibling;
        if (!(n != null && n.classList.contains("collapse"))) return;
        o.preventDefault();
        const L = n.classList.contains("show");
        window.bootstrap.Collapse.getOrCreateInstance(n, {
          toggle: !1
        }).toggle();
        const x = t.querySelector("span.fa");
        x && (x.classList.toggle("fa-plus", L), x.classList.toggle("fa-minus", !L));
      } else {
        const n = o.target.closest("a.schemafield");
        if (!n) return;
        o.preventDefault();
        const L = n.querySelector("code"), x = L ? L.textContent : "";
        if (!x) return;
        const T = A.value;
        if (!T) {
          s.value += x + ", ";
          return;
        }
        const K = T.selectionStart || 0, ce = T.selectionEnd || 0;
        s.value = s.value.substring(0, K) + x + ", " + s.value.substring(ce);
        const W = K + x.length + 2;
        await ge(), T.focus(), T.setSelectionRange(W, W);
      }
    }
    async function ie() {
      if (!c.value) return;
      const o = {
        sql: s.value,
        save: "true",
        name: v.value,
        public: g.value ? "true" : "false",
        description: a.value
      };
      f.value && (o.id = f.value);
      try {
        const t = await G(
          "/reportmanager/",
          {
            body: O(o),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        ), n = typeof t == "string" ? JSON.parse(t) : t;
        n.status === "ok" ? (C.value = !1, y.push(j("/reportmanager/" + n.id + "/", d.prefix)), await z()) : k.value = u(l("Saving the report failed")) + " : " + n.status;
      } catch {
        k.value = u(l("Saving the report failed"));
      }
    }
    async function ue() {
      if (c.value)
        try {
          const o = await G(
            "/reportmanager/",
            {
              body: O({ sql: s.value, format: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            d
          ), t = typeof o == "string" ? JSON.parse(o) : o;
          t.formatted !== void 0 && (s.value = t.formatted);
        } catch {
        }
    }
    async function de() {
      if (c.value)
        try {
          const o = await G(
            "/reportmanager/",
            {
              body: O({ id: f.value, delete: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            d
          );
          o === "ok" || o === '"ok"' ? y.push(j("/data/reportmanager/sqlreport/", d.prefix)) : k.value = u(l("Deleting the report failed"));
        } catch {
          k.value = u(l("Deleting the report failed"));
        }
    }
    X([s, v, a, g], () => {
      !N && c.value && (C.value = !0);
    });
    function J(o) {
      C.value && o.preventDefault();
    }
    return X(f, z), pe(() => {
      window.addEventListener("beforeunload", J), z();
    }), me(() => {
      window.removeEventListener("beforeunload", J);
    }), (o, t) => (h(), _(Z, null, [
      Q(r(ke), {
        title: re.value,
        "help-url": "user-interface/report-manager.html"
      }, null, 8, ["title"]),
      e("div", null, [
        F.value ? (h(), _("div", Le, [
          e("div", Te, [
            e("div", Ve, i(r(u)(r(l)("Permission denied"))), 1)
          ])
        ])) : (h(), _(Z, { key: 1 }, [
          e("div", Me, [
            e("div", De, [
              c.value ? (h(), _("button", {
                key: 0,
                class: ve(["btn me-1", C.value ? "btn-danger" : "btn-primary"]),
                onClick: ie
              }, i(r(u)(r(l)("save"))), 3)) : S("", !0),
              c.value ? (h(), _("button", {
                key: 1,
                class: "btn btn-primary",
                onClick: ue
              }, i(r(u)(r(l)("format SQL query"))), 1)) : S("", !0),
              c.value && m.value && m.value.id ? (h(), _("button", {
                key: 2,
                class: "btn btn-primary",
                onClick: de
              }, i(r(u)(r(l)("Delete"))), 1)) : S("", !0),
              f.value ? (h(), _("button", {
                key: 3,
                class: "btn btn-primary",
                onClick: t[0] || (t[0] = (n) => D.value = !D.value),
                title: r(u)(r(l)("edit"))
              }, [...t[5] || (t[5] = [
                e("span", { class: "fa fa-pencil" }, null, -1)
              ])], 8, Pe)) : S("", !0)
            ])
          ]),
          k.value ? (h(), _("div", Ue, [
            e("div", Ee, [
              e("div", $e, i(k.value), 1)
            ])
          ])) : S("", !0),
          V(e("div", Fe, [
            e("div", Be, [
              e("div", Ne, [
                e("label", Oe, i(r(u)(r(l)("name"))) + ":", 1)
              ]),
              e("div", ze, [
                V(e("input", {
                  id: "id_name",
                  "onUpdate:modelValue": t[1] || (t[1] = (n) => v.value = n),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "300",
                  placeholder: r(u)(r(l)("name")),
                  readonly: !c.value
                }, null, 8, Ie), [
                  [I, v.value]
                ])
              ])
            ]),
            e("div", Ye, [
              e("div", Ge, [
                e("label", He, i(r(u)(r(l)("description"))) + ":", 1)
              ]),
              e("div", Qe, [
                V(e("input", {
                  id: "id_description",
                  "onUpdate:modelValue": t[2] || (t[2] = (n) => a.value = n),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "500",
                  placeholder: r(u)(r(l)("description")),
                  readonly: !c.value
                }, null, 8, je), [
                  [I, a.value]
                ])
              ])
            ]),
            e("div", Ae, [
              e("div", Je, [
                e("label", Ke, i(r(u)(r(l)("public"))) + ":", 1)
              ]),
              e("div", We, [
                V(e("input", {
                  id: "id_public",
                  "onUpdate:modelValue": t[3] || (t[3] = (n) => g.value = n),
                  class: "form-check-input",
                  type: "checkbox",
                  style: { transform: "scale(1.5)" },
                  disabled: !c.value
                }, null, 8, Xe), [
                  [fe, g.value]
                ]),
                oe.value ? (h(), _("span", Ze, "    " + i(r(l)("owned by")) + " " + i(m.value.user.username), 1)) : S("", !0)
              ])
            ]),
            e("div", et, [
              e("div", tt, [
                e("table", rt, [
                  e("tr", null, [
                    e("td", ot, [
                      e("h5", at, i(r(u)(r(l)("SQL query"))), 1),
                      V(e("textarea", {
                        ref_key: "statements",
                        ref: A,
                        "onUpdate:modelValue": t[4] || (t[4] = (n) => s.value = n),
                        rows: "10",
                        class: "form-control w-100 font-monospace",
                        style: { height: "200px", resize: "vertical", "font-size": "1.25em", "font-family": "courier" },
                        readonly: !c.value
                      }, null, 8, lt), [
                        [I, s.value]
                      ])
                    ]),
                    e("td", nt, [
                      e("h5", null, i(r(u)(r(l)("schema"))), 1),
                      e("div", {
                        ref_key: "schema",
                        ref: te,
                        style: { "overflow-y": "scroll", height: "200px" },
                        innerHTML: B.value,
                        onClick: se
                      }, null, 8, st)
                    ])
                  ])
                ])
              ])
            ])
          ], 512), [
            [he, D.value]
          ]),
          q.value ? (h(), _("div", it, [
            Q(r(Se), {
              meta: q.value,
              origin: ae.value
            }, null, 8, ["meta", "origin"])
          ])) : S("", !0)
        ], 64))
      ])
    ], 64));
  }
}, dt = {
  __name: "ReportListView",
  setup(b) {
    const w = ee(), y = w.prefix || "";
    function d(v, a, g) {
      return '<a href="' + y + "/reportmanager/" + g.id + '/">' + v + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
    }
    function m() {
      return {
        globals: { reportlink: d, dont_show_related_objects_for_deletion: !0 }
      };
    }
    return _e(Re, m), (v, a) => {
      const g = ye("router-link");
      return h(), be(r(qe), {
        title: r(l)("my reports"),
        "help-url": "user-interface/report-manager.html"
      }, {
        save_undo_buttons: R((s) => [
          U(v.$slots, "save_undo_buttons", E($(s)))
        ]),
        toolicons: R((s) => [
          U(v.$slots, "toolicons", E($(s)))
        ]),
        "toolicons-extra": R((s) => [
          U(v.$slots, "toolicons-extra", E($(s)))
        ]),
        after_table: R((s) => [
          U(v.$slots, "after_table", E($(s)))
        ]),
        "empty-message": R(() => [
          e("h3", null, i(r(l)("You didn't find the exact report you need? Do not despair!")), 1),
          a[0] || (a[0] = e("br", null, null, -1)),
          M(" " + i(r(l)("You can add custom reports by writing a SQL query.")), 1),
          a[1] || (a[1] = e("br", null, null, -1)),
          a[2] || (a[2] = e("br", null, null, -1)),
          M(" " + i(r(l)("Your custom report will show up in the navigation menu.")), 1),
          a[3] || (a[3] = e("br", null, null, -1)),
          M(" " + i(r(l)(
            "It will have the same filter, sort and export functionalities as all other reports."
          )), 1),
          a[4] || (a[4] = e("br", null, null, -1)),
          M(" " + i(r(l)(
            "You can choose to keep the report private or share it with other users."
          )), 1),
          a[5] || (a[5] = e("br", null, null, -1)),
          a[6] || (a[6] = e("br", null, null, -1)),
          a[7] || (a[7] = e("br", null, null, -1)),
          Q(g, {
            class: "btn btn-primary",
            to: r(j)("/data/reportmanager/sqlreport/add/", r(w).prefix)
          }, {
            default: R(() => [
              M(i(r(l)("Add custom report")), 1)
            ]),
            _: 1
          }, 8, ["to"]),
          a[8] || (a[8] = e("br", null, null, -1))
        ]),
        _: 3
      }, 8, ["title"]);
    };
  }
}, H = (b, w, y) => ({
  path: b,
  name: w,
  component: ut,
  meta: { app: "reportmanager", reportKey: y }
}), ct = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  H(
    "/reportmanager/",
    "reportmanager",
    "freppledb.reportmanager.views.ReportManager"
  ),
  H(
    "/reportmanager/:id(.+)/",
    "reportmanager-detail",
    "freppledb.reportmanager.views.ReportManager"
  ),
  H(
    "/data/reportmanager/sqlreport/add/",
    "reportmanager-add",
    "freppledb.reportmanager.views.ReportManager"
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: "/data/reportmanager/sqlreport/",
    name: "reportmanager-sqlreport-list",
    component: dt,
    meta: {
      app: "reportmanager",
      reportKey: "freppledb.reportmanager.views.ReportList"
    }
  }
], pt = "reportmanager", mt = 600, gt = { app: pt, order: mt, routes: ct };
export {
  pt as app,
  gt as default,
  mt as order,
  ct as routes
};
