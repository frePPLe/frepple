import { reactive as $e, computed as Ne, openBlock as w, createElementBlock as S, createVNode as ee, Transition as Ee, withCtx as be, createElementVNode as k, normalizeClass as Ie, toDisplayString as _, createCommentVNode as L, normalizeStyle as Pe, renderSlot as qe, ref as pe, onMounted as Ve, onBeforeUnmount as Ue, resolveDirective as je, unref as f, createBlock as Xe, createTextVNode as We, withModifiers as Ce, Fragment as ye, withDirectives as Ae, renderList as De, vShow as Ye } from "vue";
import { useSpaStore as Te, apiFetch as J, t as x, getCsrfToken as K, apiPost as ge, useReportScreen as Ge, NotFound as Qe, capfirst as M, FreppleGrid as Je } from "@spa";
let Re = {};
function D(s) {
  return s && s.closest ? s.closest("#commandlist .card") : null;
}
function Ke(s) {
  const l = document.querySelector("#entity span");
  l && (l.textContent = s);
  const d = document.getElementById("loaddatafile");
  d && (d.value = s);
}
function Ze(s, l) {
  const d = document.querySelector("#weekstart1 span");
  d && (d.textContent = s);
  const c = document.getElementById("weekstart");
  c && (c.value = String(l));
}
function et(s, l) {
  if (s.classList.contains("chck_all")) {
    const d = s.getAttribute("name"), c = d === "alldata" ? "data" : d === "alladmin" ? "admin" : null;
    return c ? (l.querySelectorAll(`.chck_entity[data-tables="${c}"]`).forEach((m) => {
      m.checked = s.checked;
    }), !0) : !1;
  }
  if (s.classList.contains("chck_entity")) {
    const d = s.getAttribute("data-tables"), c = [...l.querySelectorAll(`.chck_entity[data-tables="${d}"]`)], m = l.querySelector(
      `.chck_all[name="${d === "data" ? "alldata" : "alladmin"}"]`
    );
    return m && (m.checked = c.length > 0 && c.every((g) => g.checked)), !0;
  }
  return !1;
}
function _e(s) {
  const l = s.querySelector("#erase");
  if (!l) return;
  const d = s.querySelector(".empty_entity[data-tables='data']:checked") || s.querySelector(".empty_entity[data-tables='admin']:checked") || s.querySelector(".empty_entity[data-tables='archive']:checked");
  l.disabled = !d;
}
function Fe(s, l, d = /* @__PURE__ */ new Set()) {
  if (d.has(l)) return;
  d.add(l);
  const c = Re[l] || [];
  if (!c.length) return;
  const m = [...s.querySelectorAll(".empty_entity[data-tables='data']")].filter(
    (g) => c.indexOf(g.value) >= 0
  );
  m.forEach((g) => {
    g.checked = !0;
  }), m.forEach((g) => Fe(s, g.value, d));
}
function tt(s, l) {
  if (s.classList.contains("empty_all")) {
    const d = s.getAttribute("name"), c = d === "alldata" ? "data" : d === "alladmin" ? "admin" : d === "allhistory" ? "archive" : null;
    return c ? (l.querySelectorAll(`.empty_entity[data-tables="${c}"]`).forEach((m) => {
      m.checked = s.checked;
    }), _e(l), !0) : !1;
  }
  if (s.classList.contains("empty_entity")) {
    const d = s.getAttribute("data-tables"), c = d === "data" ? "alldata" : d === "admin" ? "alladmin" : "allhistory", m = [...l.querySelectorAll(`.empty_entity[data-tables="${d}"]`)], g = l.querySelector(`.empty_all[name="${c}"]`);
    if (g && (g.checked = m.length > 0 && m.every((v) => v.checked)), s.checked && d === "data") {
      const v = s.getAttribute("id") || "";
      Fe(l, v.substring(6));
    }
    return _e(l), !0;
  }
  return !1;
}
const ot = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Me(s) {
  const d = [...s.querySelectorAll("[data-email-file]")].filter((C) => C.checked).map((C) => C.getAttribute("data-email-file")), c = s.querySelector("#report");
  c && (c.value = d.join(","));
  const m = s.querySelector("#emails"), g = s.querySelector("#emailreport");
  if (!m || !g) return;
  const v = m.value !== "" && ot.test(m.value);
  m.setAttribute(
    "data-bs-title",
    v ? m.dataset.msgEmpty || "" : m.dataset.msgInvalid || ""
  );
  const E = window.bootstrap && window.bootstrap.Tooltip;
  if (E)
    try {
      if (v) {
        const C = E.getInstance(m);
        C && C.hide();
      } else {
        const C = E.getInstance(m);
        C && C.dispose(), E.getOrCreateInstance(m).show();
      }
    } catch {
    }
  g.disabled = !(d.length > 0 && v);
}
function nt(s, l) {
  if (!l.querySelector("#emails")) return !1;
  const d = l.querySelectorAll("[data-email-file]");
  if (!d.length) return !1;
  if (s.id === "allcheckboxes")
    d.forEach((c) => {
      c.checked = s.checked;
    });
  else if (s.hasAttribute("data-email-file")) {
    const c = l.querySelector("#allcheckboxes");
    c && (c.checked = [...d].every((m) => m.checked));
  } else
    return !1;
  return Me(l), !0;
}
function at(s, l) {
  if (!l.querySelector("#upload_report")) return !1;
  const d = l.querySelectorAll("[data-upload-file]");
  if (!d.length) return !1;
  if (s.id === "upload_allcheckboxes")
    d.forEach((v) => {
      v.checked = s.checked;
    });
  else if (s.hasAttribute("data-upload-file")) {
    const v = l.querySelector("#upload_allcheckboxes");
    v && (v.checked = [...d].every((E) => E.checked));
  } else
    return !1;
  const c = [...d].filter((v) => v.checked).map((v) => v.getAttribute("data-upload-file")), m = l.querySelector("#upload_report");
  m && (m.value = c.join(","));
  const g = l.querySelector("#uploadreport");
  return g && (g.disabled = c.length === 0), !0;
}
function N(s) {
  const l = document.getElementById("scenariotoast");
  if (!l) return;
  const d = l.querySelector("span");
  d && (d.textContent = s);
  const c = window.bootstrap && window.bootstrap.Toast;
  if (c)
    try {
      c.getOrCreateInstance(l, { delay: 5e3 }).show();
    } catch {
    }
}
function he(s) {
  return !s || s === "default" ? "" : `/${s}`;
}
function Z(s, l) {
  const d = new URLSearchParams();
  for (const [c, m] of Object.entries(l))
    m != null && d.append(c, m);
  return fetch(s, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": K()
    },
    body: d
  });
}
async function Le(s, l) {
  const d = l && l.prefix || "", c = await Z(`${d}/execute/scenario_${s}/`, {}).catch(
    () => null
  );
  if (c && c.status === 401) {
    window.location.reload();
    return;
  }
  c && c.ok ? (N(`Launched ${s} scenario task`), window.setTimeout(() => window.location.reload(), 1e3)) : N(`An error occurred while ${s}ing scenario`);
}
function Be(s, l, d) {
  const c = s && s.prefix || "", m = d === void 0 ? `${c}/execute/downloadfromfolder/${l}/` : `${c}/execute/downloadfromfolder/${l}/${encodeURIComponent(d)}/`;
  window.open(m, "_blank");
}
function st(s = {}) {
  const l = Te(), { onDataChanged: d } = s, c = $e({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function m(o, e, t = "error") {
    c.title = o, c.message = e, c.type = t, c.confirmMode = !1, c.resolve = null, c.visible = !0;
  }
  function g(o, e) {
    return new Promise((t) => {
      c.title = o, c.message = e, c.type = "warning", c.confirmMode = !0, c.resolve = t, c.visible = !0;
    });
  }
  function v(o) {
    if (c.visible = !1, c.resolve) {
      const e = c.resolve;
      c.resolve = null, e(!!o);
    }
  }
  function E() {
    return {
      url: `${l && l.prefix || ""}/execute/launch/importworkbook/`,
      success(e) {
        const t = document.getElementById("uploadResponse");
        t && (t.innerHTML = e, t.getAttribute("data-scrolled") !== "true" && (t.scrollTop = t.scrollHeight - t.clientHeight));
        const n = document.getElementById("cancelbutton");
        n && (n.textContent = x("Close"));
        const r = document.getElementById("importbutton");
        r && (r.style.display = "none");
        const u = document.getElementById("animatedcog");
        u && (u.style.visibility = "hidden");
        const a = document.getElementById("cancelimportbutton");
        a && (a.style.display = "none");
        const p = document.getElementById("copytoclipboard");
        p && document.queryCommandSupported && document.queryCommandSupported("copy") && (p.style.display = ""), d && d();
      },
      xhrFields: {
        onprogress(e) {
          const t = document.getElementById("uploadResponse");
          if (!t || !e.currentTarget) return;
          t.innerHTML = e.currentTarget.response;
          const n = t.querySelectorAll(".recordcount"), r = n[n.length - 1], u = t.querySelectorAll("[data-cnt]"), a = u[u.length - 1];
          r && a && (r.textContent = x("%s records processed").replace(
            "%s",
            a.getAttribute("data-cnt")
          )), t.getAttribute("data-scrolled") !== "true" && (t.setAttribute("data-scrolled", t.scrollHeight - t.clientHeight), t.scrollTop = t.scrollHeight - t.clientHeight);
        }
      },
      error(e) {
        if (e && e.status == 401) {
          window.location.reload();
          return;
        }
        const t = document.getElementById("cancelimportbutton");
        t && (t.style.display = "none");
        const n = document.getElementById("copytoclipboard");
        n && (n.style.display = "");
        const r = document.getElementById("animatedcog");
        r && (r.style.visibility = "hidden");
        const u = document.getElementById("uploadResponse");
        u && (u.scrollTop = u.scrollHeight);
      }
    };
  }
  async function C(o, e) {
    if (!e || !e.length) return;
    const t = o.querySelector("#fileuploadform"), n = o.querySelector("#fileuploadlabel"), r = o.querySelector("#fileuploadmsg1"), u = o.querySelector("#fileuploadmsg2"), a = o.querySelector("#fileuploadmsg3"), p = new FormData(t || void 0);
    if (t) {
      const y = t.querySelector("#fileupload");
      y && y.files && y.files.length && p.delete("fileupload");
    }
    for (const y of e) p.append(y.name, y);
    if (n && n.classList.add("d-none"), e.length === 1 && r) {
      const y = r.querySelector("span");
      y && (y.textContent = x("Uploading file %s").replace("%s", e[0].name)), r.classList.remove("d-none");
    } else if (u) {
      const y = u.querySelector("span");
      y && (y.textContent = x("Uploading %s files").replace("%s", e.length)), u.classList.remove("d-none");
    }
    try {
      const y = l && l.prefix || "", q = await fetch(`${y}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": K() },
        body: p
      });
      if (!q.ok) {
        const I = await q.text().catch(() => "");
        throw new Error(I || `Request failed (${q.status})`);
      }
      window.location.reload();
    } catch (y) {
      if (r && r.classList.add("d-none"), u && u.classList.add("d-none"), a) {
        const q = a.querySelector("span");
        q && (q.innerHTML = y && y.message || ""), a.classList.remove("d-none");
      }
      n && n.classList.remove("d-none");
    }
  }
  function P(o, e) {
    const t = o.closest(".row"), n = t && t.getAttribute("data-file");
    n && e.querySelectorAll(`[data-file="${CSS.escape(n)}"]`).forEach((r) => r.classList.toggle("d-none"));
  }
  function H(o) {
    const e = o.querySelector(".add-export-extension"), t = o.querySelector(".add-export-type");
    if (!e || !t) return;
    const n = e.textContent.trim(), r = n === ".json" || n === ".json.gz", u = t.nextElementSibling ? t.nextElementSibling.querySelector('[data-value="report"]') : null, a = u && u.closest("li");
    a && a.classList.toggle("d-none", r), r && t.getAttribute("data-value") === "report" && (t.textContent = "SQL query", t.setAttribute("data-value", "sql"), V(t));
  }
  function V(o) {
    const e = o.getAttribute("data-value"), t = o.closest(".col");
    t && t.querySelectorAll(".optional").forEach((n) => {
      n.classList.toggle("d-none", n.getAttribute("data-type") !== e);
    });
  }
  function z(o) {
    const e = o.closest(".dropdown"), t = e && e.querySelector(".dropdown-toggle");
    return t ? (t.textContent = o.textContent, t.setAttribute("data-value", o.getAttribute("data-value")), t) : null;
  }
  function B(o, e) {
    const t = o.querySelector(e);
    return t ? t.getAttribute("data-value") : null;
  }
  async function te(o, e) {
    const t = o.closest(".row");
    if (!t) return;
    const n = t.querySelector(".add-export-name"), r = t.querySelector(".add-export-extension"), u = {
      name: (n ? n.value : "") + (r ? r.textContent : ""),
      type: B(t, ".add-export-type")
    };
    if (t.getAttribute("data-file") !== "adding-a-new-export" && (u.currentname = t.getAttribute("data-file")), u.type === "sql") {
      const a = t.querySelector(".add-export-sql");
      u.sql = a ? a.value : "";
    } else if (u.type === "report") {
      u.report = B(t, ".add-export-report"), u.bucket = B(t, ".add-export-bucket");
      const a = t.querySelector(".add-export-horizon");
      u.horizon = a ? a.value : "", u.horizonbucket = B(t, ".add-export-horizonbucket");
    } else u.type === "customreport" && (u.report = B(t, ".add-export-customreport"));
    try {
      await ge("/execute/exports/", u, l), window.location.reload();
    } catch (a) {
      m(x("Error"), a && a.detail || String(a && a.message || a), "error");
    }
  }
  async function oe(o) {
    const e = o.closest(".row"), t = e && e.getAttribute("data-file");
    if (t)
      try {
        await ge("/execute/exports/", { delete: t }, l), window.location.reload();
      } catch (n) {
        m(x("Error"), n && n.detail || String(n && n.message || n), "error");
      }
  }
  async function U(o, e) {
    const t = e === void 0;
    if (await g(
      x("Delete file"),
      t ? x("You are about to delete all files") : x("You are about to delete file %s").replace("%s", e)
    ))
      try {
        const r = l && l.prefix || "", a = await fetch(
          `${r}/execute/deletefromfolder/${o}/${encodeURIComponent(t ? "AllFiles" : e)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": K()
            }
          }
        );
        if (a.status === 401) {
          window.location.reload();
          return;
        }
        if (!a.ok) throw new Error(await a.text().catch(() => ""));
        window.location.reload();
      } catch {
      }
  }
  function ne(o) {
    return String(o || "").split(" ").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return t ? Number(t[1]) * 3600 + Number(t[2]) * 60 + Number(t[3] || 0) : -1;
    }).filter((e) => e >= 0 && e < 86400).sort((e, t) => e - t);
  }
  function ae(o) {
    const e = (u) => {
      const a = o.querySelector(u);
      return a ? a.value : "";
    }, t = (u) => {
      const a = o.querySelector(u);
      return a ? a.checked : !1;
    }, n = [...o.querySelectorAll(".data-task")].flatMap((u) => {
      const a = u.querySelector("[data-field='task-name']"), p = a && a.getAttribute("data-value");
      if (!p) return [];
      const y = u.querySelector("[data-field='task-arguments']"), q = u.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: p,
          arguments: y ? y.value : "",
          abort_on_failure: q ? q.checked : !1
        }
      ];
    }), r = o.querySelector("[data-field='task-timezone']");
    return {
      name: e("[data-field='name']"),
      oldname: o.getAttribute("data-schedule-name") || "",
      email_failure: e("[data-field='email_failure']"),
      email_success: e("[data-field='email_success']"),
      timezone: r ? r.textContent.trim() : "",
      data: {
        starttime: ne(e("[data-field='starttime']")),
        monday: t("[data-field='monday']"),
        tuesday: t("[data-field='tuesday']"),
        wednesday: t("[data-field='wednesday']"),
        thursday: t("[data-field='thursday']"),
        friday: t("[data-field='friday']"),
        saturday: t("[data-field='saturday']"),
        sunday: t("[data-field='sunday']"),
        tasks: n
      }
    };
  }
  async function $(o, e) {
    const t = o.closest("[data-schedule-name]");
    if (!t) return;
    const n = ae(t);
    try {
      const r = await ge("/execute/scheduletasks/", n, l), u = typeof r == "string" ? r : "";
      if (n.oldname === "") {
        const a = e.querySelector("#scheduledtask_headertemplate");
        if (a) {
          const p = a.cloneNode(!0);
          p.removeAttribute("id"), p.setAttribute("data-schedule-name", n.name);
          const y = p.querySelector("[data-field='name']");
          y && (y.textContent = n.name);
          const q = p.querySelector("[data-field='next-run']");
          q && (q.textContent = u);
          const I = p.querySelector("input[name='schedule']");
          I && (I.value = n.name), t.parentElement.insertBefore(p, t), p.classList.remove("d-none");
        }
      } else {
        const a = t.previousElementSibling;
        if (a) {
          const p = a.querySelector("[data-field='name']");
          p && (p.textContent = n.name);
          const y = a.querySelector("[data-field='next-run']");
          y && (y.textContent = u);
          const q = a.querySelector("input[name='schedule']");
          q && (q.value = n.name), a.setAttribute("data-schedule-name", n.name), a.classList.remove("d-none");
        }
      }
      t.setAttribute("data-schedule-name", n.name), t.classList.add("d-none");
    } catch (r) {
      if (r && r.status === 401) {
        window.location.reload();
        return;
      }
      m(x("Error"), r && r.detail || String(r && r.message || r), "error");
    }
  }
  function T(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest("#entityul a");
    if (t) {
      Ke(t.textContent.trim());
      return;
    }
    const n = e.closest("#weekstartul a");
    if (n) {
      const i = n.parentElement, h = i && i.parentElement ? [...i.parentElement.children] : [];
      Ze(n.textContent.trim(), h.indexOf(i));
      return;
    }
    const r = e.closest('[data-action="set-dropdown-value"]');
    if (r) {
      o.preventDefault(), z(r);
      return;
    }
    const u = e.closest('[data-action="set-export-type"]');
    if (u) {
      o.preventDefault();
      const i = z(u);
      i && V(i);
      return;
    }
    const a = e.closest('[data-action="set-export-extension"]');
    if (a) {
      o.preventDefault();
      const i = D(a), h = a.closest(".col"), b = h && h.querySelector(".add-export-extension");
      b && (b.textContent = a.getAttribute("data-extension")), h ? H(h) : i && i.querySelectorAll(".col").forEach(H);
      return;
    }
    const p = e.closest('[data-action="import-workbook"]');
    if (p) {
      o.preventDefault(), window.import_show && window.import_show(
        p.getAttribute("data-title") || "",
        null,
        !0,
        E()
      );
      return;
    }
    const y = e.closest('[data-action="toggle-export"]');
    if (y) {
      const i = D(y);
      i && P(y, i);
      return;
    }
    const q = e.closest('[data-action="save-export"]');
    if (q) {
      o.preventDefault(), D(q) && te(q);
      return;
    }
    const I = e.closest('[data-action="delete-export"]');
    if (I) {
      o.preventDefault(), oe(I);
      return;
    }
    const ie = e.closest('[data-action="download-export"]');
    if (ie) {
      Be(l, ie.getAttribute("data-folder") || "1", ie.getAttribute("data-file") || void 0);
      return;
    }
    const W = e.closest('[data-action="delete-export-file"]');
    if (W) {
      const i = W.hasAttribute("data-all");
      U(
        W.getAttribute("data-folder") || "1",
        i ? void 0 : W.getAttribute("data-file")
      );
      return;
    }
    const ce = e.closest('[data-action="download-import"]');
    if (ce) {
      Be(l, ce.getAttribute("data-folder") || "0", ce.getAttribute("data-file") || void 0);
      return;
    }
    const Y = e.closest('[data-action="delete-import"]');
    if (Y) {
      const i = Y.hasAttribute("data-all"), h = i ? void 0 : Y.getAttribute("data-file"), b = i ? x("You are about to delete all files") : x("You are about to delete file %s").replace("%s", h || "");
      g(x("Delete file"), b).then((A) => {
        if (!A) return;
        const He = l && l.prefix || "", ze = i ? "AllFiles" : h;
        fetch(
          `${He}/execute/deletefromfolder/${Y.getAttribute("data-folder") || "0"}/${encodeURIComponent(ze)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": K()
            }
          }
        ).then(
          (Oe) => {
            Oe.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const ve = e.closest('[data-action="edit-schedule"]');
    if (ve) {
      o.preventDefault();
      const i = ve.closest("[data-schedule-name]");
      i && (i.classList.add("d-none"), i.nextElementSibling && i.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const xe = e.closest('[data-action="close-schedule"]');
    if (xe) {
      o.preventDefault();
      const i = xe.closest("[data-schedule-name]");
      if (!i) return;
      !i.getAttribute("data-schedule-name") && !i.getAttribute("id") ? i.remove() : i.getAttribute("data-schedule-name") && (i.classList.add("d-none"), i.previousElementSibling && i.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const ke = e.closest('[data-action="delete-schedule"]');
    if (ke) {
      o.preventDefault();
      const i = ke.closest("[data-schedule-name]");
      if (!i) return;
      const h = i.getAttribute("data-schedule-name") || "";
      J(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: h }) },
        l
      ).then(
        () => {
          i.previousElementSibling && i.previousElementSibling.remove(), i.remove();
        },
        (b) => {
          if (b && b.status === 401) {
            window.location.reload();
            return;
          }
          m(x("Error"), b && b.detail || String(b && b.message || b), "error");
        }
      );
      return;
    }
    const de = e.closest('[data-action="add-schedule"]');
    if (de) {
      o.preventDefault();
      const i = D(de), h = i && i.querySelector("#scheduledtask_template"), b = de.closest(".row");
      if (h && b) {
        const A = h.cloneNode(!0);
        A.removeAttribute("id"), b.parentElement.insertBefore(A, b), A.classList.remove("d-none");
      }
      return;
    }
    const we = e.closest('[data-action="delete-task"]');
    if (we) {
      o.preventDefault();
      const i = we.closest(".data-task");
      i && i.remove();
      return;
    }
    const G = e.closest('[data-action="move-task-down"]') || e.closest('[data-action="move-task-up"]');
    if (G) {
      o.preventDefault();
      const i = G.closest(".data-task");
      if (!i) return;
      G.hasAttribute("data-action") && G.getAttribute("data-action") === "move-task-down" ? i.nextElementSibling && i.nextElementSibling.after(i) : i.previousElementSibling && i.previousElementSibling.before(i);
      return;
    }
    const ue = e.closest('[data-action="add-task"]');
    if (ue) {
      o.preventDefault();
      const i = D(ue), h = i && i.querySelector("#scheduledtask_tasktemplate"), b = ue.closest(".row");
      if (h && b) {
        const A = h.cloneNode(!0);
        A.removeAttribute("id"), b.parentElement.insertBefore(A, b), A.classList.remove("d-none");
      }
      return;
    }
    const fe = e.closest('[data-action="save-schedule"]');
    if (fe) {
      o.preventDefault();
      const i = D(fe);
      i && $(fe, i);
      return;
    }
    const Q = e.closest(".scenariocopy");
    if (Q) {
      o.preventDefault();
      const i = Q.getAttribute("data-source"), h = Q.getAttribute("data-bs-target");
      Z(`${he(i)}/execute/launch/scenario_copy/`, {
        copy: 1,
        source: i,
        destination: h,
        dumpfile: Q.getAttribute("dumpfile")
      }).then(
        () => N("Launched copy task"),
        () => {
        }
      );
      return;
    }
    const Se = e.closest(".scenariorelease");
    if (Se) {
      o.preventDefault();
      const i = Se.getAttribute("data-bs-target"), h = he(i);
      Z(`${h}/execute/launch/scenario_copy/`, {
        release: 1,
        database: i
      }).then(
        () => {
          N("Launched releasing task"), h === (l.prefix || "") && (window.location.href = "/");
        },
        () => {
        }
      );
      return;
    }
    const me = e.closest(".scenariopromote");
    if (me) {
      o.preventDefault();
      const i = me.getAttribute("data-source");
      Z(`${he(i)}/execute/launch/scenario_copy/`, {
        promote: 1,
        source: i,
        destination: me.getAttribute("data-bs-target")
      }).then(
        () => N("Launched promotion task"),
        () => {
        }
      );
      return;
    }
    const O = e.closest(".scenario_theme");
    if (O) {
      o.preventDefault();
      const i = D(O), h = O.closest("[data-bs-target]"), b = h && h.getAttribute("data-bs-target");
      J(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: b || "",
            theme: O.getAttribute("data-theme") || ""
          })
        },
        l
      ).then(
        () => {
          if (i) {
            const A = i.querySelector(
              `[data-bs-target="${b}"] .dropdown-toggle`
            );
            A && (A.textContent = O.getAttribute("data-theme"));
          }
          l.database === b && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (e.closest("#addScenarioBtn")) {
      o.preventDefault(), Le("add", l);
      return;
    }
    e.closest("#removeScenarioBtn") && (o.preventDefault(), Le("delete", l));
  }
  function R(o) {
    const e = o.target;
    if (!e) return;
    if (e.id === "loaddatacb2") {
      const n = document.getElementById("emptyvar");
      n && (n.value = e.checked);
      return;
    }
    if (e.id === "loaddatacb1") {
      const n = document.getElementById("regeneratevar");
      n && (n.value = e.checked);
      return;
    }
    if (e.id === "fileupload") {
      const n = D(e);
      n && C(n, e.files);
      return;
    }
    if (e.classList && e.classList.contains("scenariolabel")) {
      J(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: e.getAttribute("data-bs-target") || "",
            description: e.value || ""
          })
        },
        l
      ).catch(() => {
      });
      return;
    }
    const t = D(e);
    t && (et(e, t) || tt(e, t) || nt(e, t) || at(e, t));
  }
  function j(o) {
    const e = o.target;
    if (!e || e.id !== "emails") return;
    const t = D(e);
    t && t.querySelector("[data-email-file]") && Me(t);
  }
  function F(o) {
    const e = o.target;
    !e || !e.closest || e.closest(".drophere") && o.preventDefault();
  }
  function se(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    o.preventDefault();
    const n = t.querySelector("#addfiles2import");
    n && n.classList.add("bg-info");
  }
  function re(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    const n = t.querySelector("#addfiles2import");
    n && n.classList.remove("bg-info");
  }
  function le(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    o.preventDefault(), o.stopPropagation();
    const n = D(t), r = t.querySelector("#addfiles2import");
    r && r.classList.remove("bg-info"), n && o.dataTransfer && o.dataTransfer.files && C(n, o.dataTransfer.files);
  }
  function X(o) {
    Re = o && typeof o == "object" ? o : {};
  }
  return {
    dialog: c,
    closeDialog: v,
    onCommandClick: T,
    onCommandChange: R,
    onCommandInput: j,
    onCommandDragOver: F,
    onCommandDragEnter: se,
    onCommandDragLeave: re,
    onCommandDrop: le,
    setModelDependencies: X
  };
}
const rt = (s, l) => {
  const d = s.__vccOpts || s;
  for (const [c, m] of l)
    d[c] = m;
  return d;
}, lt = { class: "modal-content" }, it = { class: "modal-header" }, ct = { class: "modal-title" }, dt = {
  key: 0,
  class: "mb-3"
}, ut = { class: "mb-0" }, ft = {
  key: 1,
  class: "mt-3"
}, mt = { class: "modal-footer justify-content-between" }, pt = {
  key: 0,
  class: "modal-backdrop fade show"
}, yt = {
  __name: "InfoDialog",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    },
    title: {
      type: String,
      default: "Warning"
    },
    message: {
      type: String,
      default: ""
    },
    details: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      default: "info",
      // 'error', 'warning', 'info'
      validator: (s) => ["error", "warning", "info"].includes(s)
    },
    closable: {
      type: Boolean,
      default: !1
    },
    scrollable: {
      type: Boolean,
      default: !0
    },
    centered: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "close"],
  setup(s, { emit: l }) {
    const d = s, c = l, m = Ne({
      get: () => d.modelValue,
      set: (E) => c("update:modelValue", E)
    }), g = () => {
      m.value = !1, c("close");
    }, v = (E) => {
      E.target === E.currentTarget && g();
    };
    return (E, C) => (w(), S("div", null, [
      ee(Ee, { name: "modal-fade" }, {
        default: be(() => [
          m.value ? (w(), S("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: v
          }, [
            k("div", {
              class: Ie(["modal-dialog", { "modal-dialog-centered": s.centered }])
            }, [
              k("div", lt, [
                k("div", it, [
                  k("h5", ct, _(s.title), 1),
                  s.closable ? (w(), S("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: g
                  })) : L("", !0)
                ]),
                k("div", {
                  class: "modal-body",
                  style: Pe(s.scrollable ? { maxHeight: "350px", overflow: "auto" } : null)
                }, [
                  s.message ? (w(), S("div", dt, [
                    k("p", ut, _(s.message), 1)
                  ])) : L("", !0),
                  s.details ? (w(), S("div", ft, _(s.details), 1)) : L("", !0),
                  qe(E.$slots, "content", {}, void 0, !0)
                ], 4),
                k("div", mt, [
                  qe(E.$slots, "actions", {}, () => [
                    C[0] || (C[0] = k("div", null, null, -1)),
                    k("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: g
                    }, " Close ")
                  ], !0)
                ])
              ])
            ], 2)
          ])) : L("", !0)
        ]),
        _: 3
      }),
      ee(Ee, { name: "modal-backdrop-fade" }, {
        default: be(() => [
          m.value ? (w(), S("div", pt)) : L("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, gt = /* @__PURE__ */ rt(yt, [["__scopeId", "data-v-541d02e5"]]), ht = {
  key: 0,
  class: "text-center mt-5"
}, bt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, vt = { class: "d-flex justify-content-end mb-1" }, xt = {
  class: "row",
  id: "tasks"
}, kt = { class: "col" }, wt = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, St = { class: "col-12" }, Et = ["data-widget"], qt = ["onClick"], Ct = { class: "fs-5 me-auto card-title" }, At = ["onClick"], Dt = ["data-task", "innerHTML"], _t = { class: "d-flex gap-2 w-100" }, Lt = {
  __name: "ExecuteView",
  setup(s) {
    const l = Te(), {
      dialog: d,
      closeDialog: c,
      onCommandClick: m,
      onCommandChange: g,
      onCommandInput: v,
      onCommandDragOver: E,
      onCommandDragEnter: C,
      onCommandDragLeave: P,
      onCommandDrop: H,
      setModelDependencies: V
    } = st({ onDataChanged: X }), { meta: z, loading: B, error: te, isNotFound: oe, reload: U, origin: ne, search: ae } = Ge(["grid"]), $ = pe({ column1: [], column2: [] }), T = $e({}), R = pe(!0), j = pe(!1);
    let F = null;
    async function se() {
      try {
        const n = await J("/spa/api/execute/", {}, l);
        $.value = { column1: n.column1 || [], column2: n.column2 || [] }, V(n.models || {}), j.value = $.value.column1.length === 0 && $.value.column2.length === 0;
        for (const r of ["column1", "column2"])
          for (const u of $.value[r]) T[u.name] = !!u.collapsed;
      } catch {
      }
    }
    function re(n) {
      T[n.name] = !T[n.name];
    }
    function le(n) {
      window.open("/static/doc/" + n);
    }
    function X() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function o() {
      e(), F = setInterval(X, 5e3), R.value = !0;
    }
    function e() {
      F && clearInterval(F), F = null, R.value = !1;
    }
    function t() {
      R.value ? e() : o();
    }
    return Ve(async () => {
      await se(), o();
    }), Ue(e), (n, r) => {
      const u = je("tooltip");
      return w(), S("div", null, [
        f(B) ? (w(), S("div", ht, [...r[13] || (r[13] = [
          k("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : f(oe) ? (w(), Xe(f(Qe), { key: 1 })) : f(te) ? (w(), S("div", bt, [
          We(_(f(x)("Failed to load this report.")) + " ", 1),
          k("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: r[0] || (r[0] = Ce((...a) => f(U) && f(U)(...a), ["prevent"]))
          }, _(f(x)("Retry")), 1)
        ])) : f(z) ? (w(), S(ye, { key: 3 }, [
          k("div", vt, [
            Ae((w(), S("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: t
            }, [
              k("span", {
                class: Ie(["fa", R.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [u, f(M)(f(x)("autorefresh"))]
            ])
          ]),
          ee(f(Je), {
            meta: f(z),
            origin: f(ne),
            search: f(ae)
          }, null, 8, ["meta", "origin", "search"]),
          k("div", xt, [
            k("div", kt, [
              k("h1", null, _(f(M)(f(x)("launch tasks"))), 1)
            ])
          ]),
          j.value ? (w(), S("div", wt, [
            k("div", St, _(f(x)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (w(), S("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: r[1] || (r[1] = (...a) => f(m) && f(m)(...a)),
            onChange: r[2] || (r[2] = (...a) => f(g) && f(g)(...a)),
            onInput: r[3] || (r[3] = (...a) => f(v) && f(v)(...a)),
            onDragover: r[4] || (r[4] = (...a) => f(E) && f(E)(...a)),
            onDragenter: r[5] || (r[5] = (...a) => f(C) && f(C)(...a)),
            onDragleave: r[6] || (r[6] = (...a) => f(P) && f(P)(...a)),
            onDrop: r[7] || (r[7] = (...a) => f(H) && f(H)(...a))
          }, [
            (w(), S(ye, null, De(["column1", "column2"], (a) => k("div", {
              key: a,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (w(!0), S(ye, null, De($.value[a], (p) => (w(), S("div", {
                key: p.name,
                class: "card mb-2 widget",
                "data-widget": p.name
              }, [
                k("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (y) => re(p)
                }, [
                  k("h5", Ct, _(f(M)(p.title)), 1),
                  p.help_url ? (w(), S("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: Ce((y) => le(p.help_url), ["stop"])
                  }, null, 8, At)) : L("", !0)
                ], 8, qt),
                Ae(k("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + p.name,
                  innerHTML: p.html
                }, null, 8, Dt), [
                  [Ye, !T[p.name]]
                ])
              ], 8, Et))), 128))
            ])), 64))
          ], 32))
        ], 64)) : L("", !0),
        ee(gt, {
          modelValue: f(d).visible,
          "onUpdate:modelValue": r[11] || (r[11] = (a) => f(d).visible = a),
          title: f(d).title,
          message: f(d).message,
          type: f(d).type,
          closable: "",
          scrollable: !1,
          onClose: r[12] || (r[12] = (a) => f(c)(!1))
        }, {
          actions: be(() => [
            k("div", _t, [
              f(d).confirmMode ? (w(), S("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: r[8] || (r[8] = (a) => f(c)(!1))
              }, _(f(M)(f(x)("Cancel"))), 1)) : L("", !0),
              f(d).confirmMode ? (w(), S("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: r[9] || (r[9] = (a) => f(c)(!0))
              }, _(f(M)(f(x)("Confirm"))), 1)) : (w(), S("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: r[10] || (r[10] = (a) => f(c)(!1))
              }, _(f(M)(f(x)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, Bt = [
  { path: "/execute/", name: "execute", component: Lt, meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" } }
], $t = "/spa/api/execute/context/", Rt = { app: "execute", routes: Bt, contextPath: $t };
export {
  $t as contextPath,
  Rt as default,
  Bt as routes
};
