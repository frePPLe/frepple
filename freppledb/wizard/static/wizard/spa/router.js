import { ref as q, watch as et, onMounted as H, openBlock as i, createElementBlock as r, createElementVNode as t, createTextVNode as o, toDisplayString as x, unref as l, withModifiers as S, Fragment as V, renderList as T, mergeProps as st, normalizeClass as D, createCommentVNode as U, nextTick as nt, reactive as G, withDirectives as _, vModelText as z, vModelDynamic as ot, vShow as Q, createStaticVNode as at } from "vue";
import { useRoute as lt } from "vue-router";
import { useSpaStore as O, t as C, apiFetch as j, capfirst as I } from "@spa";
const it = `{% load i18n %}
<svg height="100%" width="100%" viewBox="0 0 500 150"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg">

<style>
rect.border {
   rx: 2;
   ry: 2;
   stroke: gray;
   fill: white;
}

text {
   font-size: 1em;
   fill: var(--bs-card-cap-color) !important;
}

text.border {
   fill: gray;
   font-size: 0.75em;
}

.gold {
   fill: gold;
}

tspan.gold {
   text-shadow: 0 0 3px #000;
}

path.notrophy {
  fill: lightgray;
}

rect.ok, rect.nok {
  rx: 2;
  ry: 2;
  cursor: pointer;
}
</style>

<!-- Path -->
<path stroke="grey" fill="transparent" stroke-width="4"
 d="M 66,65 C 210,65 353,100 393,100"
 />

<!-- Master data -->
<g transform="translate(0 10)">
<rect width="155" height="110" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'master data'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/item/">
<rect width="145" height="25" x="0" y="0" class="{% if noItem %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'items'|capfirst %}&nbsp;&nbsp;{% if noItem %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/location/">
<rect width="145" height="25" x="0" y="0" class="{% if noLocation %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'locations'|capfirst %}&nbsp;&nbsp;{% if noLocation %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 80)">
<a href="{{prefix}}data/input/customer/">
<rect width="145" height="25" x="0" y="0" class="{% if noCustomer %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'customers'|capfirst %}&nbsp;&nbsp;{% if noCustomer %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Historical sales data -->
<g transform="translate(185 60)">
<rect width="155" height="50" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'sales history'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/demand/">
<rect width="145" height="25" x="0" y="0" class="{% if noDemand %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'sales orders'|capfirst %}&nbsp;&nbsp;{% if noDemand %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- trophy -->
<g transform="translate(370 80) scale(0.5 0.5)">
<path class="{% if noForecastPlan %}notrophy{% else %}gold{% endif %}" d="M80.944,16C81.908,6.669,82,0,82,0H18.001c0,0,0.091,6.669,1.056,16C12.352,16,0,16,0,16v3
  c0,36.992,26.842,46.346,35.799,48.435c3.146,3.326,6.846,5.603,11.201,6.321V81c0,7-15,13-21,13c-1.656,0-3,1.344-3,3s1.344,3,3,3
  h24h24c1.656,0,3-1.344,3-3s-1.344-3-3-3c-6,0-21-6-21-13v-7.244c4.355-0.719,8.057-2.994,11.203-6.321
  C73.162,65.344,100,55.99,100,19v-3C100,16,86.229,16,80.944,16z M6.066,22h13.697c1.598,12.098,4.637,26.756,10.402,37.428
  C20.676,55.47,7.123,45.693,6.066,22z M55.729,26.102L59.271,37L50,30.265L40.729,37l3.541-10.898L35,19.367h11.459L50,8.469
  l3.541,10.898H65L55.729,26.102z M69.836,59.428c5.766-10.672,8.805-25.331,10.4-37.428h13.697
  C92.877,45.693,79.324,55.471,69.836,59.428z"/>
</g>
</svg>`, rt = `{% load i18n %}
<svg height="100%" width="100%" viewBox="0 0 500 370"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg">

<style>
rect.border {
   rx: 2;
   ry: 2;
   stroke: gray;
   fill: white;
}

text {
   font-size: 1em;
   fill: var(--bs-card-cap-color) !important;
}

text.border {
   fill: gray;
   font-size: 0.75em;
}

.gold {
   fill: gold;
}

tspan.gold {
   text-shadow: 0 0 3px #000;
}

path.notrophy {
  fill: lightgray;
}

rect.ok, rect.nok {
  rx: 2;
  ry: 2;
  cursor: pointer;
}
</style>

<!-- path -->
<path stroke="grey" fill="transparent" stroke-width="4"
 d="m 75,68 c 60,0 346,10 346,71 0,61 -335,36 -335,102 0,65 313,83 313,83"
 />

<!-- Master data -->
<g transform="translate(0 10)">
<rect width="155" height="110" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'master data'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/item/">
<rect width="145" height="25" x="0" y="0" class="{% if noItem %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'items'|capfirst %}&nbsp;&nbsp;{% if noItem %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/location/">
<rect width="145" height="25" x="0" y="0" class="{% if noLocation %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'locations'|capfirst %}&nbsp;&nbsp;{% if noLocation %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 80)">
<a href="{{prefix}}data/input/customer/">
<rect width="145" height="25" x="0" y="0" class="{% if noCustomer %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'customers'|capfirst %}&nbsp;&nbsp;{% if noCustomer %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Sales order data -->
<g transform="translate(170 55)">
<rect width="155" height="50" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'sales orders'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/demand/">
<rect width="145" height="25" x="0" y="0" class="{% if noDemand %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'sales orders'|capfirst %}&nbsp;&nbsp;{% if noDemand %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Bill of material -->
<g transform="translate(340 90)">
<rect width="155" height="80" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'bill of material'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/operation/">
<rect width="145" height="25" x="0" y="0" class="{% if noOperation %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'operations'|capfirst %}&nbsp;&nbsp;{% if noOperation %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/operationmaterial/">
<rect width="145" height="25" x="0" y="0" class="{% if noOperationMaterial %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'operation materials'|capfirst %}&nbsp;&nbsp;{% if noOperationMaterial %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Supplier data -->
<g transform="translate(170 160)">
<rect width="155" height="80" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'supplier data'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/supplier/">
<rect width="145" height="25" x="0" y="0" class="{% if noSupplier %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'suppliers'|capfirst %}&nbsp;&nbsp;{% if noSupplier %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/itemsupplier/">
<rect width="145" height="25" x="0" y="0" class="{% if noItemSupplier %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17" class="fa-1x">{% trans 'item suppliers'|capfirst %}&nbsp;&nbsp;{% if noItemSupplier %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Inventory and work in progress data -->
<g transform="translate(0 190)">
<rect width="155" height="110" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'inventory and work in progres'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/buffer/">
<rect width="145" height="25" x="0" y="0" class="{% if noBuffer %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'buffers'|capfirst %}&nbsp;&nbsp;{% if noBuffer %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/manufacturingorder/">
<rect width="145" height="25" x="0" y="0" class="{% if noMO %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'manufacturing orders'|capfirst %}&nbsp;&nbsp;{% if noMO %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 80)">
<a href="{{prefix}}data/input/purchaseorder/">
<rect width="145" height="25" x="0" y="0" class="{% if noPO %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'purchase orders'|capfirst %}&nbsp;&nbsp;{% if noPO %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- Capacity -->
<g transform="translate(170 270)">
<rect width="155" height="80" x="0" y="0" class="border"></rect>
<text x="5" y="14" class="border">{% trans 'capacity'|capfirst %}</text>

<g transform="translate(5 20)">
<a href="{{prefix}}data/input/resource/">
<rect width="145" height="25" x="0" y="0" class="{% if noResource %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'resources'|capfirst %}&nbsp;&nbsp;{% if noResource %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

<g transform="translate(5 50)">
<a href="{{prefix}}data/input/operationresource/">
<rect width="145" height="25" x="0" y="0" class="{% if noOperationResource %}nok fill-primary-light{% else %}ok fill-primary{% endif %}"></rect>
<text x="5" y="17">{% trans 'operation resources'|capfirst %}&nbsp;&nbsp;{% if noOperationResource %}&#xf006;{% else %}<tspan class="gold">&#xf005;</tspan>{% endif %}</text>
</a>
</g>

</g>

<!-- trophy -->
<g transform="translate(370 305) scale(0.5 0.5)">
<path class="{% if noMOproposed %}notrophy{% else %}gold{% endif %}" d="M80.944,16C81.908,6.669,82,0,82,0H18.001c0,0,0.091,6.669,1.056,16C12.352,16,0,16,0,16v3
  c0,36.992,26.842,46.346,35.799,48.435c3.146,3.326,6.846,5.603,11.201,6.321V81c0,7-15,13-21,13c-1.656,0-3,1.344-3,3s1.344,3,3,3
  h24h24c1.656,0,3-1.344,3-3s-1.344-3-3-3c-6,0-21-6-21-13v-7.244c4.355-0.719,8.057-2.994,11.203-6.321
  C73.162,65.344,100,55.99,100,19v-3C100,16,86.229,16,80.944,16z M6.066,22h13.697c1.598,12.098,4.637,26.756,10.402,37.428
  C20.676,55.47,7.123,45.693,6.066,22z M55.729,26.102L59.271,37L50,30.265L40.729,37l3.541-10.898L35,19.367h11.459L50,8.469
  l3.541,10.898H65L55.729,26.102z M69.836,59.428c5.766-10.672,8.805-25.331,10.4-37.428h13.697
  C92.877,45.693,79.324,55.471,69.836,59.428z"/>
</g>

</svg>`, dt = { class: "container-fluid pt-3" }, ct = {
  key: 0,
  class: "text-center mt-5"
}, pt = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, ut = {
  key: 2,
  class: "row"
}, mt = {
  id: "tasks",
  class: "col-lg-7 order-lg-1 col-sm-12 order-sm-2 mb-3",
  role: "tablist",
  "aria-multiselectable": "true"
}, ft = ["id"], ht = ["id", "data-bs-target"], yt = { class: "card-title" }, bt = ["id", "aria-labelledby"], gt = ["innerHTML"], xt = {
  key: 0,
  class: "col-lg-5 order-lg-2 col-sm-12 order-sm-1 mb-3"
}, vt = { class: "card" }, wt = { class: "card-header" }, _t = { class: "card-title" }, kt = { class: "card-body" }, $t = ["innerHTML"], zt = ["innerHTML"], Y = {
  __name: "WizardLoadView",
  setup(P) {
    const L = lt(), d = O(), k = q(!0), p = q(!1), h = q(null);
    function s() {
      window.showModalImage || (window.showModalImage = function($, y) {
        var R, E;
        $.preventDefault();
        const n = (R = $.currentTarget) == null ? void 0 : R.querySelector("img"), f = n == null ? void 0 : n.getAttribute("src");
        if (!f) return;
        let b = document.getElementById("wizardImageModal");
        b || (b = document.createElement("div"), b.id = "wizardImageModal", b.className = "modal fade", b.tabIndex = -1, b.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title"></h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body text-center"><img style="max-width:100%" /></div>
          </div>
        </div>`, document.body.appendChild(b)), b.querySelector(".modal-title").textContent = y || "", b.querySelector(".modal-body img").setAttribute("src", f), (E = window.bootstrap) != null && E.Modal ? window.bootstrap.Modal.getOrCreateInstance(b).show() : (b.style.display = "block", b.classList.add("show"));
      });
    }
    async function v() {
      k.value = !0, p.value = !1;
      try {
        s();
        const $ = L.params.mode, y = $ ? `/spa/api/wizard/load/${encodeURIComponent($)}/` : "/spa/api/wizard/load/";
        h.value = await j(y, {}, d), await nt(), w();
      } catch {
        p.value = !0;
      } finally {
        k.value = !1;
      }
    }
    function w() {
      var y, n;
      const $ = (n = (y = h.value) == null ? void 0 : y.wizard) == null ? void 0 : n.script;
      if ($)
        try {
          new Function($)();
        } catch (f) {
          console.error("Wizard script failed", f);
        }
    }
    return et(() => L.fullPath, v), H(v), ($, y) => (i(), r("div", dt, [
      k.value ? (i(), r("div", ct, [...y[0] || (y[0] = [
        t("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : p.value ? (i(), r("div", pt, [
        o(x(l(C)("Failed to load wizard.")) + " ", 1),
        t("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: S(v, ["prevent"])
        }, x(l(C)("Retry")), 1)
      ])) : h.value && h.value.wizard ? (i(), r("div", ut, [
        t("div", mt, [
          (i(!0), r(V, null, T(h.value.wizard.steps || [], (n) => (i(), r("div", {
            key: n.index,
            class: "card mb-2",
            id: "wizard-" + n.index
          }, [
            t("div", st(
              {
                id: "wizardhead-" + n.index,
                "data-bs-target": "#wizardcontent-" + n.index,
                class: "card-header",
                role: "tab"
              },
              { ref_for: !0 },
              n.locked ? {
                "data-bs-toggle": "tooltip",
                "data-bs-placement": "top",
                title: l(C)("Complete the previous step to earn access!")
              } : { "data-bs-toggle": "collapse" }
            ), [
              n.icon ? (i(), r("span", {
                key: 0,
                style: { "font-size": "1.5em" },
                class: D(["fa", n.icon, "float-end"])
              }, null, 2)) : U("", !0),
              t("h5", yt, [
                o(x(n.title) + "  ", 1),
                y[1] || (y[1] = t("small", null, [
                  t("span", { class: "fa fa-plus fa-xs" })
                ], -1))
              ])
            ], 16, ht),
            n.content && !n.locked ? (i(), r("div", {
              key: 0,
              id: "wizardcontent-" + n.index,
              "aria-labelledby": "wizardhead-" + n.index,
              class: D({ collapse: n.index !== h.value.currentstep }),
              role: "tabpanel"
            }, [
              t("div", {
                class: "card-body",
                innerHTML: n.content
              }, null, 8, gt)
            ], 10, bt)) : U("", !0)
          ], 8, ft))), 128))
        ]),
        h.value.mode ? (i(), r("div", xt, [
          t("div", vt, [
            t("div", wt, [
              t("h5", _t, x(l(C)("Your progress")), 1)
            ]),
            t("div", kt, [
              h.value.wizard.mode === "forecast" ? (i(), r("div", {
                key: 0,
                innerHTML: l(it)
              }, null, 8, $t)) : (i(), r("div", {
                key: 1,
                innerHTML: l(rt)
              }, null, 8, zt))
            ])
          ])
        ])) : U("", !0)
      ])) : U("", !0)
    ]));
  }
}, Ct = {
  key: 0,
  class: "row mb-3"
}, St = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist"
}, qt = { class: "card" }, Lt = {
  class: "panel-collapse",
  role: "tabpanel"
}, It = { class: "card-body" }, Mt = { class: "row mb-3" }, Rt = {
  class: "col-sm-3 form-label text-end",
  for: "wizarditem"
}, Vt = { class: "col-sm-9" }, Ut = ["placeholder"], Tt = { class: "row mb-3" }, Et = {
  class: "col-sm-3 col-form-label text-end",
  for: "wizardlocation"
}, Ot = { class: "col-sm-9" }, Pt = ["placeholder"], Ft = { class: "row mb-3" }, Dt = {
  class: "col-sm-3 col-form-label text-end",
  for: "wizardcustomer"
}, Ht = { class: "col-sm-9" }, jt = ["placeholder"], At = { class: "row mb-3" }, Bt = {
  class: "col-sm-3 col-form-label text-end",
  style: { "white-space": "nowrap" },
  for: "wizardhistory"
}, Nt = { class: "col-sm-9" }, Xt = ["placeholder"], Wt = { class: "row mt-3 justify-content-center" }, Qt = { class: "col-auto" }, Yt = ["disabled"], Gt = {
  key: 0,
  class: "fa fa-spinner fa-spin me-1"
}, Jt = {
  key: 1,
  class: "row"
}, Kt = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist"
}, Zt = {
  class: "card",
  id: "wizard-2"
}, te = {
  class: "card-header wizard-2-of-2",
  role: "tab"
}, ee = { class: "card-title" }, se = { style: { width: "100%" } }, ne = { style: { width: "50%" } }, oe = ["href"], ae = {
  class: "panel-collapse",
  role: "tabpanel"
}, le = { class: "card-body" }, ie = { class: "row justify-content-evenly" }, re = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, de = ["href"], ce = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, pe = ["href"], ue = ["innerHTML"], me = { class: "disc" }, fe = ["href"], he = { class: "disc" }, ye = ["href"], be = {
  __name: "QuickStartForecastView",
  setup(P) {
    const L = O(), d = L.prefix || "", k = q(!1), p = q(null), h = q(""), s = G({ item: "", location: "", customer: "", history: "" });
    async function v() {
      const y = await j("/wizard/quickstart/forecast/", {}, L);
      h.value = y.buckets || "", p.value = y.post || null;
    }
    async function w() {
      var y;
      k.value = !0;
      try {
        const n = new URLSearchParams(s), f = await fetch(d + "/wizard/quickstart/forecast/", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            "X-CSRFToken": window.csrftoken || ((y = document.querySelector("[name=csrfmiddlewaretoken]")) == null ? void 0 : y.value) || ""
          },
          body: n.toString()
        });
        if (f.redirected) {
          window.location.href = f.url;
          return;
        }
        const b = await f.text();
        try {
          const R = JSON.parse(b);
          p.value = R.post || R;
        } catch {
          await v(), p.value || window.location.reload();
        }
      } finally {
        k.value = !1;
      }
    }
    function $() {
      p.value = null, s.item = "", s.location = "", s.customer = "", s.history = "";
    }
    return H(v), (y, n) => (i(), r(V, null, [
      n[17] || (n[17] = t("div", { class: "row" }, [
        t("div", {
          class: "col-12 mb-3",
          style: { "max-width": "900px" },
          role: "tablist"
        }, [
          t("div", { class: "card" }, [
            t("div", { class: "card-body" }, [
              t("div", { class: "pull-right" }, [
                t("img", {
                  src: "/static/img/forecast-editor-thumbnail.png",
                  style: { width: "150px" },
                  alt: "Forecast Editor"
                })
              ]),
              t("p", null, [
                o(" The forecasting module analyzes the sales history (the "),
                t("span", { style: { color: "rgb(139, 186, 0)" } }, "green line"),
                o(" in the graph) and computes the estimated sales for the future periods (the "),
                t("span", { style: { color: "rgb(255, 0, 0)" } }, "red line"),
                o(" in the graph). ")
              ]),
              t("p", null, " You can review the forecast results, collaborate with your team members, adjust the forecast manually and upload your own forecast values. "),
              t("p", null, " Let's start simple by giving us the sales history for a single item + location + customer combination. ")
            ])
          ])
        ])
      ], -1)),
      p.value ? (i(), r("div", Jt, [
        t("div", Kt, [
          t("div", Zt, [
            t("div", te, [
              t("h5", ee, [
                t("table", se, [
                  t("tr", null, [
                    t("td", ne, [
                      t("a", {
                        class: "text-decoration-underline",
                        href: l(d) + "/wizard/quickstart/forecast/",
                        onClick: S($, ["prevent"])
                      }, "Step 1: Enter sales history", 8, oe)
                    ]),
                    n[10] || (n[10] = t("td", { style: { width: "50%" } }, "Step 2: Results", -1))
                  ])
                ])
              ])
            ]),
            t("div", ae, [
              t("div", le, [
                t("div", null, [
                  t("p", null, " Here are the forecasts for " + x(p.value.item) + " - " + x(p.value.location) + " - " + x(p.value.customer) + ": ", 1)
                ]),
                t("div", ie, [
                  t("div", re, [
                    t("p", null, [
                      t("a", {
                        target: "_blank",
                        rel: "noopener",
                        href: l(d) + "/forecast/editor/" + encodeURIComponent(p.value.item) + "/"
                      }, [...n[11] || (n[11] = [
                        t("img", {
                          src: "/static/wizard/img/forecast_editor_thumbnail.png",
                          style: { width: "100%" },
                          alt: "Forecast Editor"
                        }, null, -1),
                        t("br", null, null, -1),
                        t("b", null, "Forecast Editor", -1)
                      ])], 8, de)
                    ])
                  ]),
                  t("div", ce, [
                    t("p", null, [
                      t("a", {
                        target: "_blank",
                        rel: "noopener",
                        href: l(d) + "/forecast/?noautofilter&item=" + encodeURIComponent(p.value.item) + "&location=" + encodeURIComponent(p.value.location) + "&customer=" + encodeURIComponent(p.value.customer)
                      }, [...n[12] || (n[12] = [
                        t("img", {
                          src: "/static/wizard/img/forecast_report_thumbnail.png",
                          style: { width: "100%" },
                          alt: "Forecast report"
                        }, null, -1),
                        t("br", null, null, -1),
                        t("b", null, "Forecast Report", -1)
                      ])], 8, pe)
                    ])
                  ])
                ]),
                t("div", null, [
                  n[13] || (n[13] = t("p", null, "Check out what we did with your input data:", -1)),
                  t("ul", null, [
                    (i(!0), r(V, null, T(p.value.messages || [], (f, b) => (i(), r("li", {
                      key: b,
                      class: "disc"
                    }, [
                      t("p", { innerHTML: f }, null, 8, ue)
                    ]))), 128))
                  ])
                ]),
                t("div", null, [
                  n[16] || (n[16] = t("p", null, "Next actions:", -1)),
                  t("ul", null, [
                    t("li", me, [
                      t("p", null, [
                        t("a", {
                          class: "text-decoration-underline",
                          href: l(d) + "/wizard/quickstart/forecast/",
                          onClick: S($, ["prevent"])
                        }, "Repeat these steps", 8, fe),
                        n[14] || (n[14] = o(" for another item + location + customer. ", -1))
                      ])
                    ]),
                    t("li", he, [
                      t("p", null, [
                        t("a", {
                          class: "text-decoration-underline",
                          href: l(d) + "/wizard/load/forecast/",
                          target: "_blank",
                          rel: "noopener"
                        }, "Learn how to load Excel spreadsheets", 8, ye),
                        n[15] || (n[15] = o(" to repeat this calculation for many items, locations and customers. ", -1))
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ])) : (i(), r("div", Ct, [
        t("div", St, [
          t("div", qt, [
            n[9] || (n[9] = t("div", {
              class: "card-header wizard-1-of-2",
              role: "tab"
            }, [
              t("table", { style: { width: "100%" } }, [
                t("tr", null, [
                  t("td", { style: { width: "50%" } }, "Step 1: Enter sales history"),
                  t("td", { style: { width: "50%" } }, "Step 2: Results")
                ])
              ])
            ], -1)),
            t("div", Lt, [
              t("div", It, [
                n[8] || (n[8] = t("h2", { style: { "margin-top": "0", "margin-bottom": "10px" } }, " Enter the sales history of a item + location + customer combination ", -1)),
                t("form", {
                  onSubmit: S(w, ["prevent"])
                }, [
                  t("div", Mt, [
                    t("label", Rt, [
                      o(x(l(I)(l(C)("item"))) + " ", 1),
                      n[4] || (n[4] = t("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    t("div", Vt, [
                      _(t("input", {
                        type: "text",
                        class: "form-control",
                        id: "wizarditem",
                        "onUpdate:modelValue": n[0] || (n[0] = (f) => s.item = f),
                        required: "",
                        maxlength: "300",
                        placeholder: l(I)(l(C)("item name"))
                      }, null, 8, Ut), [
                        [z, s.item]
                      ])
                    ])
                  ]),
                  t("div", Tt, [
                    t("label", Et, [
                      o(x(l(I)(l(C)("location"))) + " ", 1),
                      n[5] || (n[5] = t("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    t("div", Ot, [
                      _(t("input", {
                        type: "text",
                        class: "form-control",
                        id: "wizardlocation",
                        "onUpdate:modelValue": n[1] || (n[1] = (f) => s.location = f),
                        required: "",
                        maxlength: "300",
                        placeholder: l(I)(l(C)("location name"))
                      }, null, 8, Pt), [
                        [z, s.location]
                      ])
                    ])
                  ]),
                  t("div", Ft, [
                    t("label", Dt, [
                      o(x(l(I)(l(C)("customer"))) + " ", 1),
                      n[6] || (n[6] = t("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    t("div", Ht, [
                      _(t("input", {
                        type: "text",
                        class: "form-control",
                        id: "wizardcustomer",
                        "onUpdate:modelValue": n[2] || (n[2] = (f) => s.customer = f),
                        required: "",
                        maxlength: "300",
                        placeholder: l(I)(l(C)("customer name"))
                      }, null, 8, jt), [
                        [z, s.customer]
                      ])
                    ])
                  ]),
                  t("div", At, [
                    t("label", Bt, [
                      o(x(l(I)(l(C)("sales history"))) + " (" + x(h.value) + ") ", 1),
                      n[7] || (n[7] = t("i", { class: "fa fa-question-circle" }, null, -1))
                    ]),
                    t("div", Nt, [
                      _(t("input", {
                        type: "text",
                        required: "",
                        class: "form-control",
                        id: "wizardhistory",
                        "onUpdate:modelValue": n[3] || (n[3] = (f) => s.history = f),
                        pattern: "[0-9 \\t]*",
                        placeholder: l(I)(l(C)("a list of integers:eg 10  20  30"))
                      }, null, 8, Xt), [
                        [z, s.history]
                      ])
                    ])
                  ]),
                  t("div", Wt, [
                    t("div", Qt, [
                      t("button", {
                        id: "submitbutton",
                        type: "submit",
                        class: "btn btn-primary d-block",
                        disabled: k.value
                      }, [
                        k.value ? (i(), r("i", Gt)) : U("", !0),
                        o(" " + x(l(I)(l(C)("generate forecast"))), 1)
                      ], 8, Yt)
                    ])
                  ])
                ], 32)
              ])
            ])
          ])
        ])
      ]))
    ], 64));
  }
}, ge = { class: "container-fluid pt-3" }, xe = { key: 0 }, ve = { class: "row mb-3" }, we = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist",
  "aria-multiselectable": "true"
}, _e = { class: "card" }, ke = { class: "card-body" }, $e = ["for"], ze = { class: "col-sm-9" }, Ce = ["id", "onUpdate:modelValue", "type", "placeholder", "min"], Se = { class: "row" }, qe = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist",
  "aria-multiselectable": "true"
}, Le = { class: "card" }, Ie = {
  class: "card-header wizard-2-of-3",
  role: "tab"
}, Me = { style: { width: "100%" } }, Re = { style: { width: "33%" } }, Ve = { class: "card-body" }, Ue = {
  key: 0,
  id: "supply_path_known"
}, Te = { class: "mx-auto" }, Ee = ["disabled"], Oe = { key: 1 }, Pe = {
  class: "row mt-3 justify-content-evenly",
  id: "supply"
}, Fe = { class: "item" }, De = { class: "location" }, He = ["id"], je = { class: "accordion-item" }, Ae = { class: "accordion-header" }, Be = ["data-bs-target"], Ne = ["id", "data-bs-parent"], Xe = { class: "accordion-body" }, We = { class: "row mb-3" }, Qe = { class: "col-sm-9" }, Ye = ["onUpdate:modelValue"], Ge = { class: "row mb-3" }, Je = { class: "col-sm-9" }, Ke = ["onUpdate:modelValue"], Ze = { class: "accordion-item" }, ts = { class: "accordion-header" }, es = ["data-bs-target"], ss = ["id", "data-bs-parent"], ns = { class: "accordion-body" }, os = { class: "row mb-3" }, as = { class: "col-sm-9" }, ls = ["onUpdate:modelValue"], is = { class: "row mb-3" }, rs = { class: "col-sm-9" }, ds = ["onUpdate:modelValue"], cs = { class: "row mb-3" }, ps = { class: "col-sm-9" }, us = ["onUpdate:modelValue"], ms = { class: "row mb-3" }, fs = { class: "col-sm-9" }, hs = ["onUpdate:modelValue"], ys = {
  key: 0,
  class: "col-sm-3 col-form-label text-end"
}, bs = ["onUpdate:modelValue", "onChange"], gs = { class: "col-sm-3" }, xs = ["onUpdate:modelValue"], vs = { class: "ms-auto col-sm-1 text-center" }, ws = ["onClick"], _s = { class: "accordion-item" }, ks = { class: "accordion-header" }, $s = ["data-bs-target"], zs = ["id", "data-bs-parent"], Cs = { class: "accordion-body" }, Ss = { class: "row mb-3" }, qs = { class: "col-sm-9" }, Ls = ["onUpdate:modelValue", "onChange"], Is = { class: "row mb-3" }, Ms = { class: "col-sm-9" }, Rs = ["onUpdate:modelValue"], Vs = { class: "row mt-3 justify-content-evenly" }, Us = { class: "col-auto" }, Ts = ["disabled"], Es = {
  key: 0,
  class: "fa fa-spinner fa-spin me-1"
}, Os = {
  key: 1,
  class: "row mb-3"
}, Ps = {
  class: "col-12",
  style: { "max-width": "900px" },
  role: "tablist",
  "aria-multiselectable": "true"
}, Fs = {
  class: "card",
  id: "wizard-2"
}, Ds = {
  class: "card-header wizard-3-of-3",
  role: "tab"
}, Hs = { class: "card-title" }, js = { style: { width: "100%" } }, As = { style: { width: "33%" } }, Bs = ["href"], Ns = { class: "card-body" }, Xs = { class: "row justify-content-evenly" }, Ws = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Qs = ["href"], Ys = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Gs = ["href"], Js = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, Ks = ["href"], Zs = {
  class: "col-auto mb-3",
  style: { "max-width": "130px" }
}, tn = ["href"], en = ["innerHTML"], sn = { class: "disc" }, nn = ["href"], on = { class: "disc" }, an = ["href"], ln = {
  __name: "QuickStartProductionView",
  setup(P) {
    const L = O(), d = L.prefix || "", k = q(1), p = q(null), h = q(!1), s = q(!1), v = q([]), w = G({
      name: "",
      item: "",
      location: "",
      customer: "",
      quantity: 1,
      due: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    }), $ = [
      { name: "name", label: "Name", placeholder: "unique sales order name" },
      { name: "item", label: "Item", placeholder: "item name" },
      { name: "location", label: "Location", placeholder: "location name" },
      { name: "customer", label: "Customer", placeholder: "customer name" },
      {
        name: "quantity",
        label: "Quantity",
        placeholder: "quantity",
        type: "number",
        min: 1
      },
      { name: "due", label: "Due date", placeholder: "due date", type: "date" }
    ];
    let y = 0;
    function n(c, e) {
      return {
        id: ++y,
        item: c,
        location: e,
        buy: { supplier: "", leadtime: "" },
        make: {
          operation: `make ${c} @ ${e}`,
          duration: "",
          durationper: "",
          resource: "",
          consumed: [{ item: "", quantity: "" }]
        },
        ship: { origin: "", leadtime: "" }
      };
    }
    function f(c) {
      const e = document.cookie.match("(^|;)\\s*" + c + "\\s*=\\s*([^;]+)");
      return e ? decodeURIComponent(e.pop()) : "";
    }
    async function b(c, e) {
      try {
        return await (await fetch(
          `${d}/wizard/supplypath/?item=${encodeURIComponent(c)}&location=${encodeURIComponent(e)}`,
          {
            credentials: "same-origin",
            headers: { "X-Requested-With": "XMLHttpRequest" }
          }
        )).json();
      } catch {
        return [];
      }
    }
    async function R() {
      if (k.value = 2, v.value.length === 0) {
        const c = await b(w.item, w.location);
        Array.isArray(c) && c.length ? s.value = !0 : v.value.push(n(w.item, w.location));
      }
    }
    async function E(c, e) {
      if (e.item && c.location) {
        const a = await b(e.item, c.location);
        Array.isArray(a) && !a.length && !v.value.some(
          (u) => u.item === e.item && u.location === c.location
        ) && v.value.push(n(e.item, c.location));
      }
    }
    async function J(c) {
      if (c.ship.origin && c.item) {
        const e = await b(c.item, c.ship.origin);
        Array.isArray(e) && !e.length && !v.value.some(
          (a) => a.item === c.item && a.location === c.ship.origin
        ) && v.value.push(n(c.item, c.ship.origin));
      }
    }
    async function A() {
      var c, e, a;
      h.value = !0;
      try {
        const u = { ...w };
        if (u.supply = [], !s.value)
          for (const g of v.value) {
            const M = v.value.indexOf(g), K = (c = document.getElementById(`collapse${M}-buy`)) == null ? void 0 : c.classList.contains("show"), Z = (e = document.getElementById(`collapse${M}-produce`)) == null ? void 0 : e.classList.contains("show"), tt = (a = document.getElementById(`collapse${M}-ship`)) == null ? void 0 : a.classList.contains("show");
            if (K)
              u.supply.push({
                type: "PO",
                item: g.item,
                location: g.location,
                supplier: g.buy.supplier,
                leadtime: g.buy.leadtime
              });
            else if (Z) {
              const F = {
                type: "MO",
                item: g.item,
                location: g.location,
                operation: g.make.operation,
                duration: g.make.duration,
                durationper: g.make.durationper,
                resource: g.make.resource
              };
              g.make.consumed.forEach((X, W) => {
                F[`consumeditem-${W}`] = X.item, F[`consumedquantity-${W}`] = X.quantity;
              }), u.supply.push(F);
            } else if (tt)
              u.supply.push({
                type: "DO",
                item: g.item,
                location: g.location,
                origin: g.ship.origin,
                leadtime: g.ship.leadtime
              });
            else
              throw new Error("Select a supply option for each item");
          }
        const m = await fetch(d + "/wizard/quickstart/production/", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            "Content-Type": "application/json",
            "X-CSRFToken": f("csrftoken")
          },
          body: JSON.stringify(u)
        });
        if (!m.ok) throw new Error(await m.text());
        await B();
      } catch (u) {
        window.alert(u.message || "Error");
      } finally {
        h.value = !1;
      }
    }
    async function B() {
      const c = await j("/wizard/quickstart/production/", {}, L);
      p.value = c.post || null;
    }
    function N() {
      p.value = null, k.value = 1, s.value = !1, v.value = [], w.name = "", w.item = "", w.location = "", w.customer = "", w.quantity = 1, w.due = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    }
    return H(B), (c, e) => (i(), r("div", ge, [
      e[40] || (e[40] = t("div", { class: "row" }, [
        t("div", {
          class: "col-12 mb-3",
          style: { "max-width": "900px" },
          role: "tablist"
        }, [
          t("div", { class: "card" }, [
            t("div", { class: "card-body" }, [
              t("div", { class: "float-end" }, [
                t("img", {
                  src: "/static/wizard/img/plan_editor_thumbnail.png",
                  style: { width: "150px" },
                  alt: "Plan editor"
                })
              ]),
              t("p", null, " The production planning module plans sales orders and forecast. It generates manufacturing orders, distribution orders and purchase orders for all steps in the bill of material. "),
              t("p", null, " You can review the resource loading, identify bottlenecks causing late deliveries and manually adjust the plan. You can monitor the progress of the manufacturing orders, distribution orders and purchase orders, or export them to your ERP for execution. "),
              t("p", null, " Let's start simple by inputting a single sales order and its bill of material. ")
            ])
          ])
        ])
      ], -1)),
      p.value ? (i(), r("div", Os, [
        t("div", Ps, [
          t("div", Fs, [
            t("div", Ds, [
              t("h5", Hs, [
                t("table", js, [
                  t("tr", null, [
                    t("td", As, [
                      t("a", {
                        class: "text-decoration-underline",
                        href: l(d) + "/wizard/quickstart/production/",
                        onClick: S(N, ["prevent"])
                      }, "Step 1: Create a sales order", 8, Bs)
                    ]),
                    e[30] || (e[30] = t("td", { style: { width: "33%" } }, "Step 2: Define supply path", -1)),
                    e[31] || (e[31] = t("td", { style: { width: "33%" } }, "Step 3: Results", -1))
                  ])
                ])
              ])
            ]),
            t("div", Ns, [
              t("p", null, " Here is the production plan for your sales order " + x(p.value.salesorder) + ": ", 1),
              t("div", Xs, [
                t("div", Ws, [
                  t("p", null, [
                    t("a", {
                      target: "_blank",
                      rel: "noopener",
                      href: l(d) + "/demandpegging/" + encodeURIComponent(p.value.salesorder) + "/?noautofilter"
                    }, [...e[32] || (e[32] = [
                      t("img", {
                        src: "/static/wizard/img/delivery_plan_thumbnail.png",
                        style: { width: "100%" },
                        alt: "Sales order delivery plan"
                      }, null, -1),
                      t("br", null, null, -1),
                      t("b", null, "Sales order delivery plan", -1)
                    ])], 8, Qs)
                  ])
                ]),
                t("div", Ys, [
                  t("p", null, [
                    t("a", {
                      target: "_blank",
                      rel: "noopener",
                      href: l(d) + "/supplypath/demand/" + encodeURIComponent(p.value.salesorder) + "/?noautofilter"
                    }, [...e[33] || (e[33] = [
                      t("img", {
                        src: "/static/wizard/img/supply_path_thumbnail.png",
                        style: { width: "100%" },
                        alt: "Sales order supply path"
                      }, null, -1),
                      t("br", null, null, -1),
                      t("b", null, "Sales order supply path", -1)
                    ])], 8, Gs)
                  ])
                ]),
                t("div", Js, [
                  t("a", {
                    target: "_blank",
                    rel: "noopener",
                    href: l(d) + "/buffer/?noautofilter"
                  }, [...e[34] || (e[34] = [
                    t("img", {
                      src: "/static/wizard/img/inventory_report_thumbnail.png",
                      style: { width: "100%" },
                      alt: "Inventory report"
                    }, null, -1),
                    t("br", null, null, -1),
                    t("b", null, "Inventory report", -1)
                  ])], 8, Ks)
                ]),
                t("div", Zs, [
                  t("p", null, [
                    t("a", {
                      target: "_blank",
                      rel: "noopener",
                      href: l(d) + "/resource/?noautofilter"
                    }, [...e[35] || (e[35] = [
                      t("img", {
                        src: "/static/wizard/img/resource_report_thumbnail.png",
                        style: { width: "100%" },
                        alt: "Resource report"
                      }, null, -1),
                      t("br", null, null, -1),
                      t("b", null, "Resource report", -1)
                    ])], 8, tn)
                  ])
                ])
              ]),
              t("div", null, [
                e[36] || (e[36] = t("p", null, "Check out what we did with your input data:", -1)),
                t("ul", null, [
                  (i(!0), r(V, null, T(p.value.messages || [], (a, u) => (i(), r("li", {
                    key: u,
                    style: { "list-style-type": "square" }
                  }, [
                    t("p", { innerHTML: a }, null, 8, en)
                  ]))), 128))
                ])
              ]),
              t("div", null, [
                e[39] || (e[39] = t("p", null, "Next actions:", -1)),
                t("ul", null, [
                  t("li", sn, [
                    t("p", null, [
                      t("a", {
                        class: "text-decoration-underline",
                        href: l(d) + "/wizard/quickstart/production/",
                        onClick: S(N, ["prevent"])
                      }, "Repeat these steps", 8, nn),
                      e[37] || (e[37] = o(" for another sales order. ", -1))
                    ])
                  ]),
                  t("li", on, [
                    t("p", null, [
                      t("a", {
                        rel: "noopener",
                        class: "text-decoration-underline",
                        href: l(d) + "/wizard/load/production/",
                        target: "_blank"
                      }, "Learn how to load Excel spreadsheets", 8, an),
                      e[38] || (e[38] = o(" to repeat this calculation for many sales orders. ", -1))
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ])) : (i(), r("div", xe, [
        _(t("div", ve, [
          t("div", we, [
            t("div", _e, [
              e[7] || (e[7] = t("div", {
                class: "card-header wizard-1-of-3",
                role: "tab"
              }, [
                t("table", { style: { width: "100%" } }, [
                  t("tr", null, [
                    t("td", { style: { width: "33%" } }, "Step 1: Create a sales order"),
                    t("td", { style: { width: "33%" } }, "Step 2: Define supply path"),
                    t("td", { style: { width: "33%" } }, "Step 3: Results")
                  ])
                ])
              ], -1)),
              t("div", ke, [
                e[6] || (e[6] = t("h2", { style: { "margin-top": "0", "margin-bottom": "10px" } }, " Create a sales order ", -1)),
                t("form", {
                  onSubmit: S(R, ["prevent"])
                }, [
                  (i(), r(V, null, T($, (a) => t("div", {
                    class: "row mb-3",
                    key: a.name
                  }, [
                    t("label", {
                      class: "col-sm-3 col-form-label text-end",
                      for: "wiz" + a.name
                    }, [
                      o(x(a.label) + " ", 1),
                      e[4] || (e[4] = t("i", { class: "fa fa-question-circle" }, null, -1))
                    ], 8, $e),
                    t("div", ze, [
                      _(t("input", {
                        id: "wiz" + a.name,
                        class: "form-control",
                        "onUpdate:modelValue": (u) => w[a.name] = u,
                        type: a.type || "text",
                        required: !0,
                        placeholder: a.placeholder,
                        min: a.min
                      }, null, 8, Ce), [
                        [ot, w[a.name]]
                      ])
                    ])
                  ])), 64)),
                  e[5] || (e[5] = t("div", { class: "row justify-content-center" }, [
                    t("div", { class: "col-auto" }, [
                      t("input", {
                        type: "submit",
                        class: "btn btn-primary mx-auto",
                        value: "Create sales order"
                      })
                    ])
                  ], -1))
                ], 32)
              ])
            ])
          ])
        ], 512), [
          [Q, k.value === 1]
        ]),
        _(t("div", Se, [
          t("div", qe, [
            t("div", Le, [
              t("div", Ie, [
                t("table", Me, [
                  t("tr", null, [
                    t("td", Re, [
                      t("a", {
                        href: "#",
                        class: "text-decoration-underline",
                        onClick: e[0] || (e[0] = S((a) => k.value = 1, ["prevent"]))
                      }, "Step 1: Create a sales order")
                    ]),
                    e[8] || (e[8] = t("td", { style: { width: "33%" } }, "Step 2: Define supply path", -1)),
                    e[9] || (e[9] = t("td", { style: { width: "33%" } }, "Step 3: Results", -1))
                  ])
                ])
              ]),
              t("div", Ve, [
                s.value ? (i(), r("div", Ue, [
                  e[10] || (e[10] = t("h2", null, " The supply path for this sales order is already defined. ", -1)),
                  e[11] || (e[11] = t("p", null, "You can skip this step and move on to the results.", -1)),
                  t("div", Te, [
                    t("button", {
                      type: "button",
                      class: "btn btn-primary mx-auto",
                      onClick: A,
                      disabled: h.value
                    }, " Go to results ", 8, Ee)
                  ])
                ])) : (i(), r("div", Oe, [
                  e[28] || (e[28] = t("h2", null, " The supply path defines all activities to deliver this sales order. ", -1)),
                  e[29] || (e[29] = t("p", null, " It can contain multiple levels in the bill of material and bill of distribution. ", -1)),
                  t("div", Pe, [
                    (i(!0), r(V, null, T(v.value, (a, u) => (i(), r("div", {
                      key: a.id,
                      class: "supply mb-3"
                    }, [
                      t("h2", null, [
                        o(" Question " + x(u + 1) + ': How do you replenish item "', 1),
                        t("span", Fe, x(a.item), 1),
                        e[12] || (e[12] = o('" in location "', -1)),
                        t("span", De, x(a.location), 1),
                        e[13] || (e[13] = o('"? ', -1))
                      ]),
                      t("div", {
                        class: "accordion",
                        id: "accordion" + u
                      }, [
                        t("div", je, [
                          t("h2", Ae, [
                            t("button", {
                              class: "accordion-button",
                              type: "button",
                              "data-bs-toggle": "collapse",
                              "data-bs-target": "#collapse" + u + "-buy"
                            }, " Choice 1: I buy this item ", 8, Be)
                          ]),
                          t("div", {
                            id: "collapse" + u + "-buy",
                            class: "accordion-collapse collapse",
                            "data-bs-parent": "#accordion" + u
                          }, [
                            t("div", Xe, [
                              e[16] || (e[16] = t("p", null, " Define the supplier and lead time for purchasing this item. ", -1)),
                              t("form", {
                                onSubmit: e[1] || (e[1] = S(() => {
                                }, ["prevent"]))
                              }, [
                                t("div", We, [
                                  e[14] || (e[14] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Supplier "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", Qe, [
                                    _(t("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.buy.supplier = m,
                                      required: "",
                                      placeholder: "supplier name"
                                    }, null, 8, Ye), [
                                      [z, a.buy.supplier]
                                    ])
                                  ])
                                ]),
                                t("div", Ge, [
                                  e[15] || (e[15] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Lead time "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", Je, [
                                    _(t("input", {
                                      type: "number",
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.buy.leadtime = m,
                                      required: "",
                                      min: "0",
                                      placeholder: "lead time (in days)"
                                    }, null, 8, Ke), [
                                      [z, a.buy.leadtime]
                                    ])
                                  ])
                                ])
                              ], 32)
                            ])
                          ], 8, Ne)
                        ]),
                        t("div", Ze, [
                          t("h2", ts, [
                            t("button", {
                              class: "accordion-button collapsed",
                              type: "button",
                              "data-bs-toggle": "collapse",
                              "data-bs-target": "#collapse" + u + "-produce"
                            }, " Choice 2: I produce this item ", 8, es)
                          ]),
                          t("div", {
                            id: "collapse" + u + "-produce",
                            class: "accordion-collapse collapse",
                            "data-bs-parent": "#accordion" + u
                          }, [
                            t("div", ns, [
                              e[23] || (e[23] = t("p", null, " Define the time, resource and materials to produce this item. ", -1)),
                              t("form", {
                                onSubmit: e[2] || (e[2] = S(() => {
                                }, ["prevent"]))
                              }, [
                                t("div", os, [
                                  e[17] || (e[17] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Operation name "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", as, [
                                    _(t("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.make.operation = m,
                                      required: "",
                                      placeholder: "operation name"
                                    }, null, 8, ls), [
                                      [z, a.make.operation]
                                    ])
                                  ])
                                ]),
                                t("div", is, [
                                  e[18] || (e[18] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Fixed time "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", rs, [
                                    _(t("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.make.duration = m,
                                      required: "",
                                      placeholder: "operation fixed time, formatted as dd hh:mm:ss"
                                    }, null, 8, ds), [
                                      [z, a.make.duration]
                                    ])
                                  ])
                                ]),
                                t("div", cs, [
                                  e[19] || (e[19] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Time per piece "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", ps, [
                                    _(t("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.make.durationper = m,
                                      required: "",
                                      placeholder: "operation time per piece, formatted as dd hh:mm:ss"
                                    }, null, 8, us), [
                                      [z, a.make.durationper]
                                    ])
                                  ])
                                ]),
                                t("div", ms, [
                                  e[20] || (e[20] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Resource "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", fs, [
                                    _(t("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.make.resource = m,
                                      placeholder: "resource name"
                                    }, null, 8, hs), [
                                      [z, a.make.resource]
                                    ])
                                  ])
                                ]),
                                (i(!0), r(V, null, T(a.make.consumed, (m, g) => (i(), r("div", {
                                  key: g,
                                  class: "row mb-3"
                                }, [
                                  g === 0 ? (i(), r("label", ys, [...e[21] || (e[21] = [
                                    o("Consumed items ", -1),
                                    t("i", { class: "fa fa-question-circle" }, null, -1)
                                  ])])) : U("", !0),
                                  t("div", {
                                    class: D(
                                      g === 0 ? "col-sm-6" : "offset-3 col-sm-6"
                                    )
                                  }, [
                                    _(t("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (M) => m.item = M,
                                      placeholder: "component or subassembly item name",
                                      onChange: (M) => E(a, m)
                                    }, null, 40, bs), [
                                      [z, m.item]
                                    ])
                                  ], 2),
                                  t("div", gs, [
                                    _(t("input", {
                                      type: "number",
                                      class: "form-control",
                                      "onUpdate:modelValue": (M) => m.quantity = M,
                                      min: "0",
                                      placeholder: "consumed quantity"
                                    }, null, 8, xs), [
                                      [z, m.quantity]
                                    ])
                                  ])
                                ]))), 128)),
                                t("div", vs, [
                                  t("button", {
                                    class: "btn btn-sm btn-primary",
                                    type: "button",
                                    onClick: (m) => a.make.consumed.push({
                                      item: "",
                                      quantity: ""
                                    })
                                  }, [...e[22] || (e[22] = [
                                    t("i", { class: "fa fa-plus" }, null, -1)
                                  ])], 8, ws)
                                ])
                              ], 32)
                            ])
                          ], 8, ss)
                        ]),
                        t("div", _s, [
                          t("h2", ks, [
                            t("button", {
                              class: "accordion-button collapsed",
                              type: "button",
                              "data-bs-toggle": "collapse",
                              "data-bs-target": "#collapse" + u + "-ship"
                            }, " Choice 3: I ship this item from another location ", 8, $s)
                          ]),
                          t("div", {
                            id: "collapse" + u + "-ship",
                            class: "accordion-collapse collapse",
                            "data-bs-parent": "#accordion" + u
                          }, [
                            t("div", Cs, [
                              e[26] || (e[26] = t("p", null, " Define the origin location that can ship material to this location. ", -1)),
                              t("form", {
                                onSubmit: e[3] || (e[3] = S(() => {
                                }, ["prevent"]))
                              }, [
                                t("div", Ss, [
                                  e[24] || (e[24] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Source location "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", qs, [
                                    _(t("input", {
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.ship.origin = m,
                                      required: "",
                                      placeholder: "source location name",
                                      onChange: (m) => J(a)
                                    }, null, 40, Ls), [
                                      [z, a.ship.origin]
                                    ])
                                  ])
                                ]),
                                t("div", Is, [
                                  e[25] || (e[25] = t("label", { class: "col-sm-3 col-form-label text-end" }, [
                                    o("Transport time "),
                                    t("i", { class: "fa fa-question-circle" })
                                  ], -1)),
                                  t("div", Ms, [
                                    _(t("input", {
                                      type: "number",
                                      class: "form-control",
                                      "onUpdate:modelValue": (m) => a.ship.leadtime = m,
                                      required: "",
                                      min: "0",
                                      placeholder: "transport time (in days)"
                                    }, null, 8, Rs), [
                                      [z, a.ship.leadtime]
                                    ])
                                  ])
                                ])
                              ], 32)
                            ])
                          ], 8, zs)
                        ])
                      ], 8, He)
                    ]))), 128))
                  ]),
                  t("div", Vs, [
                    t("div", Us, [
                      t("button", {
                        type: "button",
                        class: "btn btn-primary w-auto createsupplypath",
                        onClick: A,
                        disabled: h.value
                      }, [
                        h.value ? (i(), r("i", Es)) : U("", !0),
                        e[27] || (e[27] = o("Create supply path ", -1))
                      ], 8, Ts)
                    ])
                  ])
                ]))
              ])
            ])
          ])
        ], 512), [
          [Q, k.value === 2]
        ])
      ]))
    ]));
  }
}, rn = { class: "container-fluid pt-3" }, dn = { class: "row mb-3 gy-3" }, cn = { class: "col-md-4 col-sm-12" }, pn = {
  class: "card h-100",
  id: "explore-4"
}, un = { class: "card-body" }, mn = { class: "disc" }, fn = ["href"], hn = { class: "disc" }, yn = ["href"], bn = { class: "col-md-4 col-sm-12" }, gn = { class: "card h-100" }, xn = { class: "card-body" }, vn = { class: "float-end" }, wn = ["href"], _n = { class: "disc" }, kn = ["href"], $n = { class: "disc" }, zn = ["href"], Cn = { class: "row mb-3 gy-3" }, Sn = { class: "col-md-4 col-sm-12" }, qn = { class: "card h-100" }, Ln = { class: "card-body" }, In = { class: "disc" }, Mn = ["href"], Rn = { class: "disc" }, Vn = ["href"], Un = { class: "disc" }, Tn = ["href"], En = { class: "col-md-4 col-sm-12" }, On = { class: "card h-100" }, Pn = { class: "card-body" }, Fn = { class: "disc" }, Dn = ["href"], Hn = {
  __name: "FeaturesView",
  setup(P) {
    const d = O().prefix || "";
    async function k() {
      try {
        await fetch(d + "/api/preferences/", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": p("csrftoken")
          },
          body: JSON.stringify({ "freppledb.wizard": { mode: "dashboard" } })
        });
      } catch {
      }
      window.location.href = d + "/";
    }
    function p(h) {
      const s = document.cookie.match("(^|;)\\s*" + h + "\\s*=\\s*([^;]+)");
      return s ? decodeURIComponent(s.pop()) : "";
    }
    return (h, s) => (i(), r("div", rn, [
      t("div", { class: "row" }, [
        t("div", { class: "col" }, [
          t("h1", null, [
            s[2] || (s[2] = o(" Explore features ", -1)),
            t("div", {
              id: "toolicons",
              style: { float: "right", "line-height": "1em" }
            }, [
              t("div", {
                class: "btn-group",
                role: "group"
              }, [
                s[1] || (s[1] = t("button", {
                  "data-bs-toggle": "tooltip",
                  "data-bs-placement": "top",
                  class: "btn btn-sm btn-primary active",
                  type: "button",
                  title: "Explore features"
                }, [
                  t("span", { class: "fa fa-eye" })
                ], -1)),
                t("button", {
                  "data-bs-toggle": "tooltip",
                  "data-bs-placement": "top",
                  class: "btn btn-sm btn-primary",
                  type: "button",
                  id: "dashboardmode",
                  value: "dashboard",
                  title: "Dashboard",
                  onClick: k
                }, [...s[0] || (s[0] = [
                  t("span", { class: "fa fa-tachometer" }, null, -1)
                ])])
              ])
            ])
          ])
        ])
      ]),
      t("div", dn, [
        s[18] || (s[18] = t("div", { class: "col-md-4 col-sm-12" }, [
          t("div", { class: "card h-100" }, [
            t("div", {
              class: "card-header",
              role: "tab"
            }, [
              t("span", { class: "fa fa-wrench float-end" }),
              t("h5", { class: "card-title" }, "Overall introduction")
            ]),
            t("div", { class: "card-body" }, [
              t("div", { class: "float-end" }, [
                t("iframe", {
                  width: "150px",
                  src: "https://www.youtube.com/embed/GVr27OmDP7w",
                  frameborder: "0",
                  allow: `
                  accelerometer;
                  clipboard-write;
                  encrypted-media;
                  gyroscope;
                  picture-in-picture;
                `,
                  allowfullscreen: ""
                })
              ]),
              t("p", null, " FrePPLe is an advanced planning and scheduling tool for your supply chain. "),
              t("p", null, " FrePPLe manages your planning process from sales forecasting, inventory planning, purchasing and production planning. All integrated in a single application. "),
              t("p", null, " Frustrated with your Excel spreadsheets? Explore frePPLe to boost your planning process to the next level! ")
            ])
          ])
        ], -1)),
        t("div", cn, [
          t("div", pn, [
            s[10] || (s[10] = t("div", {
              class: "card-header",
              role: "tab"
            }, [
              t("span", { class: "fa fa-wrench float-end" }),
              t("h5", { class: "card-title" }, "Explore production planning")
            ], -1)),
            t("div", un, [
              s[8] || (s[8] = t("div", { class: "float-end" }, [
                t("img", {
                  src: "/static/img/plan-editor-thumbnail.png",
                  style: { width: "100px" },
                  alt: "Plan editor"
                })
              ], -1)),
              s[9] || (s[9] = t("p", null, "Create and manage productions plans", -1)),
              t("ul", null, [
                s[6] || (s[6] = t("li", { class: "disc" }, [
                  t("p", null, [
                    o(" Finite material and capacity plans created by an "),
                    t("a", {
                      class: "text-decoration-underline",
                      target: "_blank",
                      rel: "noopener",
                      href: "https://frepple.com/docs/current/developer-guide/planning-algorithm.html"
                    }, [
                      o("intelligent planning algorithm "),
                      t("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ], -1)),
                t("li", mn, [
                  t("p", null, [
                    s[3] || (s[3] = o(" Review ", -1)),
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/resource/"
                    }, "resource loading", 8, fn)
                  ])
                ]),
                t("li", hn, [
                  t("p", null, [
                    s[4] || (s[4] = o(" Review ", -1)),
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/data/input/manufacturingorder/"
                    }, "manufacturing orders", 8, yn),
                    s[5] || (s[5] = o(" and track their status ", -1))
                  ])
                ]),
                s[7] || (s[7] = t("li", { class: "disc" }, [
                  t("p", null, [
                    o(" Check out the "),
                    t("a", {
                      class: "text-decoration-underline",
                      target: "_blank",
                      rel: "noopener",
                      href: "https://frepple.com/docs/current/videos/production-planning/index.html"
                    }, [
                      o("you-tube use case videos "),
                      t("i", { class: "fa fa-youtube-play" })
                    ])
                  ])
                ], -1))
              ])
            ])
          ])
        ]),
        t("div", bn, [
          t("div", gn, [
            s[17] || (s[17] = t("div", {
              class: "card-header",
              role: "tab"
            }, [
              t("span", { class: "fa fa-commenting float-end" }),
              t("h5", { class: "card-title" }, "Explore collaboration")
            ], -1)),
            t("div", xn, [
              t("div", vn, [
                t("a", {
                  href: l(d) + "/inbox/"
                }, [...s[11] || (s[11] = [
                  t("img", {
                    src: "/static/img/collaboration-thumbnail.png",
                    style: { width: "100px" },
                    alt: "Inbox"
                  }, null, -1)
                ])], 8, wn)
              ]),
              s[16] || (s[16] = t("p", null, "Share the plan and track progress", -1)),
              t("ul", null, [
                s[15] || (s[15] = t("li", { class: "disc" }, [
                  t("p", null, [
                    t("button", {
                      class: "btn btn-sm btn-primary",
                      style: { "text-transform": "capitalize", cursor: "default" }
                    }, " Follow "),
                    o(" items, resources, sales orders, purchase orders, suppliers, ... ")
                  ])
                ], -1)),
                t("li", _n, [
                  t("p", null, [
                    s[12] || (s[12] = o(" Get notification emails or ", -1)),
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/inbox/"
                    }, "messages in your inbox", 8, kn),
                    s[13] || (s[13] = o(" upon activity ", -1))
                  ])
                ]),
                t("li", $n, [
                  t("p", null, [
                    s[14] || (s[14] = o(" Evaluate what-if plans by ", -1)),
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/execute/#scenario_copy"
                    }, "copying scenarios", 8, zn)
                  ])
                ])
              ])
            ])
          ])
        ])
      ]),
      t("div", Cn, [
        t("div", Sn, [
          t("div", qn, [
            s[24] || (s[24] = t("div", {
              class: "card-header",
              role: "tab"
            }, [
              t("span", { class: "fa fa-plug float-end" }),
              t("h5", { class: "card-title" }, "Explore integration")
            ], -1)),
            t("div", Ln, [
              s[23] || (s[23] = t("p", null, "Integrate frepple with your IT systems", -1)),
              t("ul", null, [
                t("li", In, [
                  t("p", null, [
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/execute/#importfromfolder"
                    }, "Import data files", 8, Mn),
                    s[19] || (s[19] = o(" in CSV or Excel format ", -1))
                  ])
                ]),
                t("li", Rn, [
                  t("p", null, [
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/execute/#exporttofolder"
                    }, "Export plan results", 8, Vn),
                    s[20] || (s[20] = o(" as CSV and Excel files ", -1))
                  ])
                ]),
                t("li", Un, [
                  t("p", null, [
                    s[21] || (s[21] = o(" Explore the ", -1)),
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/api/"
                    }, "REST API", 8, Tn)
                  ])
                ]),
                s[22] || (s[22] = t("li", { class: "disc" }, [
                  t("p", null, [
                    o(" Learn about the "),
                    t("a", {
                      rel: "noopener",
                      class: "text-decoration-underline",
                      target: "_blank",
                      href: "https://frepple.com/docs/current/erp-integration/odoo-connector/"
                    }, [
                      o("odoo connector "),
                      t("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ], -1))
              ])
            ])
          ])
        ]),
        t("div", En, [
          t("div", On, [
            s[30] || (s[30] = t("div", {
              class: "card-header",
              role: "tab"
            }, [
              t("span", { class: "fa fa-code float-end" }),
              t("h5", { class: "card-title" }, "Explore customization")
            ], -1)),
            t("div", Pn, [
              s[29] || (s[29] = t("p", null, "Tailor the application to your needs", -1)),
              t("ul", null, [
                s[27] || (s[27] = at('<li class="disc"><p> Set your own preferences <button class="btn btn-sm btn-primary" style="cursor:default;"><span class="fa fa-wrench"></span></button> and favorites <button class="btn btn-sm btn-primary" style="cursor:default;"><span class="fa fa-star"></span></button> for each screen </p></li>', 1)),
                t("li", Fn, [
                  t("p", null, [
                    s[25] || (s[25] = o(" Add ", -1)),
                    t("a", {
                      class: "text-decoration-underline",
                      href: l(d) + "/data/reportmanager/sqlreport/"
                    }, "custom reports", 8, Dn),
                    s[26] || (s[26] = o(" with an SQL query ", -1))
                  ])
                ]),
                s[28] || (s[28] = t("li", { class: "disc" }, [
                  t("p", null, [
                    o(" Learn how to "),
                    t("a", {
                      rel: "noopener",
                      class: "text-decoration-underline",
                      target: "_blank",
                      href: "https://frepple.com/docs/current/developer-guide/creating-an-extension-app.php"
                    }, [
                      o("create extension apps "),
                      t("i", { class: "fa fa-external-link" })
                    ]),
                    o(" in Python ")
                  ])
                ], -1))
              ])
            ])
          ])
        ]),
        s[31] || (s[31] = t("div", { class: "col-md-4 col-sm-12" }, [
          t("div", { class: "card h-100" }, [
            t("div", {
              class: "card-header",
              role: "tab"
            }, [
              t("span", { class: "fa fa-book float-end" }),
              t("h5", { class: "card-title" }, "Documentation")
            ]),
            t("div", { class: "card-body" }, [
              t("p", null, "There is a lot more information out there!"),
              t("ul", null, [
                t("li", { class: "disc" }, [
                  t("p", null, [
                    o(" Complete "),
                    t("a", {
                      class: "text-decoration-underline",
                      href: "https://frepple.com/docs/current",
                      rel: "noopener",
                      target: "_blank"
                    }, [
                      o("documentation "),
                      t("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ]),
                t("li", { class: "disc" }, [
                  t("p", null, [
                    o(" Visit the "),
                    t("a", {
                      class: "text-decoration-underline",
                      href: "https://github.com/frePPLe/frepple/discussions",
                      rel: "noopener",
                      target: "_blank"
                    }, [
                      o("user discussion forum "),
                      t("i", { class: "fa fa-external-link" })
                    ])
                  ])
                ]),
                t("li", { class: "disc" }, [
                  t("p", null, [
                    o(" Follow us on "),
                    t("a", {
                      class: "text-decoration-underline",
                      href: "https://www.linkedin.com/company/frepple/",
                      rel: "noopener",
                      target: "_blank"
                    }, [
                      o("linkedin "),
                      t("i", { class: "fa fa-linkedin-square" })
                    ])
                  ])
                ])
              ])
            ])
          ])
        ], -1))
      ])
    ]));
  }
}, jn = [
  {
    path: "/wizard/load/",
    name: "wizard-load",
    component: Y,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/load/:mode/",
    name: "wizard-load-mode",
    component: Y,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/quickstart/forecast/",
    name: "wizard-quickstart-forecast",
    component: be,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/quickstart/production/",
    name: "wizard-quickstart-production",
    component: ln,
    meta: { app: "wizard" }
  },
  {
    path: "/wizard/features/",
    name: "wizard-features",
    component: Hn,
    meta: { app: "wizard" }
  }
], An = "/spa/api/wizard/context/", Wn = { app: "wizard", routes: jn, contextPath: An };
export {
  An as contextPath,
  Wn as default,
  jn as routes
};
