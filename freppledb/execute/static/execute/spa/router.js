import { reactive as Te, computed as Ve, openBlock as w, createElementBlock as S, createVNode as ne, Transition as qe, withCtx as ve, createElementVNode as k, normalizeClass as Re, toDisplayString as L, createCommentVNode as _, normalizeStyle as Xe, renderSlot as Ae, ref as ge, onMounted as Ue, onBeforeUnmount as je, resolveDirective as We, unref as f, createBlock as Ye, createTextVNode as Ge, withModifiers as De, Fragment as he, withDirectives as Le, renderList as _e, vShow as Qe } from "vue";
import { useSpaStore as Fe, getCsrfToken as N, t as v, apiFetch as te, apiPost as be, useReportScreen as Je, NotFound as Ke, capfirst as M, FreppleGrid as Ze } from "@spa";
let Me = {};
function D(a) {
  return a && a.closest ? a.closest("#commandlist .card") : null;
}
function et(a) {
  const r = document.querySelector("#entity span");
  r && (r.textContent = a);
  const i = document.getElementById("loaddatafile");
  i && (i.value = a);
}
function tt(a, r) {
  const i = document.querySelector("#weekstart1 span");
  i && (i.textContent = a);
  const u = document.getElementById("weekstart");
  u && (u.value = String(r));
}
function ot(a, r) {
  if (a.classList.contains("chck_all")) {
    const i = a.getAttribute("name"), u = i === "alldata" ? "data" : i === "alladmin" ? "admin" : null;
    return u ? (r.querySelectorAll(`.chck_entity[data-tables="${u}"]`).forEach((d) => {
      d.checked = a.checked;
    }), !0) : !1;
  }
  if (a.classList.contains("chck_entity")) {
    const i = a.getAttribute("data-tables"), u = [...r.querySelectorAll(`.chck_entity[data-tables="${i}"]`)], d = r.querySelector(
      `.chck_all[name="${i === "data" ? "alldata" : "alladmin"}"]`
    );
    return d && (d.checked = u.length > 0 && u.every((y) => y.checked)), !0;
  }
  return !1;
}
function Be(a) {
  const r = a.querySelector("#erase");
  if (!r) return;
  const i = a.querySelector(".empty_entity[data-tables='data']:checked") || a.querySelector(".empty_entity[data-tables='admin']:checked") || a.querySelector(".empty_entity[data-tables='archive']:checked");
  r.disabled = !i;
}
function He(a, r, i = /* @__PURE__ */ new Set()) {
  if (i.has(r)) return;
  i.add(r);
  const u = Me[r] || [];
  if (!u.length) return;
  const d = [...a.querySelectorAll(".empty_entity[data-tables='data']")].filter(
    (y) => u.indexOf(y.value) >= 0
  );
  d.forEach((y) => {
    y.checked = !0;
  }), d.forEach((y) => He(a, y.value, i));
}
function nt(a, r) {
  if (a.classList.contains("empty_all")) {
    const i = a.getAttribute("name"), u = i === "alldata" ? "data" : i === "alladmin" ? "admin" : i === "allhistory" ? "archive" : null;
    return u ? (r.querySelectorAll(`.empty_entity[data-tables="${u}"]`).forEach((d) => {
      d.checked = a.checked;
    }), Be(r), !0) : !1;
  }
  if (a.classList.contains("empty_entity")) {
    const i = a.getAttribute("data-tables"), u = i === "data" ? "alldata" : i === "admin" ? "alladmin" : "allhistory", d = [...r.querySelectorAll(`.empty_entity[data-tables="${i}"]`)], y = r.querySelector(`.empty_all[name="${u}"]`);
    if (y && (y.checked = d.length > 0 && d.every((b) => b.checked)), a.checked && i === "data") {
      const b = a.getAttribute("id") || "";
      He(r, b.substring(6));
    }
    return Be(r), !0;
  }
  return !1;
}
const at = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Oe(a) {
  const i = [...a.querySelectorAll("[data-email-file]")].filter((q) => q.checked).map((q) => q.getAttribute("data-email-file")), u = a.querySelector("#report");
  u && (u.value = i.join(","));
  const d = a.querySelector("#emails"), y = a.querySelector("#emailreport");
  if (!d || !y) return;
  const b = d.value !== "" && at.test(d.value);
  d.setAttribute(
    "data-bs-title",
    b ? d.dataset.msgEmpty || "" : d.dataset.msgInvalid || ""
  );
  const C = window.bootstrap && window.bootstrap.Tooltip;
  if (C)
    try {
      if (b) {
        const q = C.getInstance(d);
        q && q.hide();
      } else {
        const q = C.getInstance(d);
        q && q.dispose(), C.getOrCreateInstance(d).show();
      }
    } catch {
    }
  y.disabled = !(i.length > 0 && b);
}
function rt(a, r) {
  if (!r.querySelector("#emails")) return !1;
  const i = r.querySelectorAll("[data-email-file]");
  if (!i.length) return !1;
  if (a.id === "allcheckboxes")
    i.forEach((u) => {
      u.checked = a.checked;
    });
  else if (a.hasAttribute("data-email-file")) {
    const u = r.querySelector("#allcheckboxes");
    u && (u.checked = [...i].every((d) => d.checked));
  } else
    return !1;
  return Oe(r), !0;
}
function st(a, r) {
  if (!r.querySelector("#upload_report")) return !1;
  const i = r.querySelectorAll("[data-upload-file]");
  if (!i.length) return !1;
  if (a.id === "upload_allcheckboxes")
    i.forEach((b) => {
      b.checked = a.checked;
    });
  else if (a.hasAttribute("data-upload-file")) {
    const b = r.querySelector("#upload_allcheckboxes");
    b && (b.checked = [...i].every((C) => C.checked));
  } else
    return !1;
  const u = [...i].filter((b) => b.checked).map((b) => b.getAttribute("data-upload-file")), d = r.querySelector("#upload_report");
  d && (d.value = u.join(","));
  const y = r.querySelector("#uploadreport");
  return y && (y.disabled = u.length === 0), !0;
}
function V(a) {
  const r = document.getElementById("scenariotoast");
  if (!r) return;
  const i = r.querySelector("span");
  i && (i.textContent = a);
  const u = window.bootstrap && window.bootstrap.Toast;
  if (u)
    try {
      u.getOrCreateInstance(r, { delay: 5e3 }).show();
    } catch {
    }
}
function xe(a) {
  return !a || a === "default" ? "" : `/${a}`;
}
function oe(a, r) {
  const i = new URLSearchParams();
  for (const [u, d] of Object.entries(r))
    d != null && i.append(u, d);
  return fetch(a, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": N()
    },
    body: i
  });
}
async function $e(a, r) {
  const i = r && r.prefix || "", u = await oe(`${i}/execute/scenario_${a}/`, {}).catch(
    () => null
  );
  if (u && u.status === 401) {
    window.location.reload();
    return;
  }
  u && u.ok ? (V(`Launched ${a} scenario task`), window.setTimeout(() => window.location.reload(), 1e3)) : V(`An error occurred while ${a}ing scenario`);
}
function Ie(a, r, i) {
  const u = a && a.prefix || "", d = i === void 0 ? `${u}/execute/downloadfromfolder/${r}/` : `${u}/execute/downloadfromfolder/${r}/${encodeURIComponent(i)}/`;
  window.open(d, "_blank");
}
function lt(a = {}) {
  const r = Fe(), { onDataChanged: i, onCommandsChanged: u } = a, d = Te({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function y(n, t, e = "error") {
    d.title = n, d.message = t, d.type = e, d.confirmMode = !1, d.resolve = null, d.visible = !0;
  }
  function b(n, t) {
    return new Promise((e) => {
      d.title = n, d.message = t, d.type = "warning", d.confirmMode = !0, d.resolve = e, d.visible = !0;
    });
  }
  function C(n) {
    if (d.visible = !1, d.resolve) {
      const t = d.resolve;
      d.resolve = null, t(!!n);
    }
  }
  function q() {
    return {
      url: `${r && r.prefix || ""}/execute/launch/importworkbook/`,
      success(t) {
        const e = document.getElementById("uploadResponse");
        e && (e.innerHTML = t, e.getAttribute("data-scrolled") !== "true" && (e.scrollTop = e.scrollHeight - e.clientHeight));
        const o = document.getElementById("cancelbutton");
        o && (o.textContent = v("Close"));
        const m = document.getElementById("importbutton");
        m && (m.style.display = "none");
        const s = document.getElementById("animatedcog");
        s && (s.style.visibility = "hidden");
        const c = document.getElementById("cancelimportbutton");
        c && (c.style.display = "none");
        const g = document.getElementById("copytoclipboard");
        g && document.queryCommandSupported && document.queryCommandSupported("copy") && (g.style.display = ""), i && i();
      },
      xhrFields: {
        onprogress(t) {
          const e = document.getElementById("uploadResponse");
          if (!e || !t.currentTarget) return;
          e.innerHTML = t.currentTarget.response;
          const o = e.querySelectorAll(".recordcount"), m = o[o.length - 1], s = e.querySelectorAll("[data-cnt]"), c = s[s.length - 1];
          m && c && (m.textContent = v("%s records processed").replace(
            "%s",
            c.getAttribute("data-cnt")
          )), e.getAttribute("data-scrolled") !== "true" && (e.setAttribute("data-scrolled", e.scrollHeight - e.clientHeight), e.scrollTop = e.scrollHeight - e.clientHeight);
        }
      },
      error(t) {
        if (t && t.status == 401) {
          window.location.reload();
          return;
        }
        const e = document.getElementById("cancelimportbutton");
        e && (e.style.display = "none");
        const o = document.getElementById("copytoclipboard");
        o && (o.style.display = "");
        const m = document.getElementById("animatedcog");
        m && (m.style.visibility = "hidden");
        const s = document.getElementById("uploadResponse");
        s && (s.scrollTop = s.scrollHeight);
      }
    };
  }
  async function H(n, t) {
    if (!t || !t.length) return;
    const e = n.querySelector("#fileuploadform"), o = n.querySelector("#fileuploadlabel"), m = n.querySelector("#fileuploadmsg1"), s = n.querySelector("#fileuploadmsg2"), c = n.querySelector("#fileuploadmsg3"), g = new FormData(e || void 0);
    if (e) {
      const p = e.querySelector("#fileupload");
      p && p.files && p.files.length && g.delete("fileupload");
    }
    for (const p of t) g.append(p.name, p);
    if (o && o.classList.add("d-none"), t.length === 1 && m) {
      const p = m.querySelector("span");
      p && (p.textContent = v("Uploading file %s").replace("%s", t[0].name)), m.classList.remove("d-none");
    } else if (s) {
      const p = s.querySelector("span");
      p && (p.textContent = v("Uploading %s files").replace("%s", t.length)), s.classList.remove("d-none");
    }
    try {
      const p = r && r.prefix || "", E = await fetch(`${p}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": N() },
        body: g
      });
      if (!E.ok) {
        const I = await E.text().catch(() => "");
        throw new Error(I || `Request failed (${E.status})`);
      }
      window.location.reload();
    } catch (p) {
      if (m && m.classList.add("d-none"), s && s.classList.add("d-none"), c) {
        const E = c.querySelector("span");
        E && (E.innerHTML = p && p.message || ""), c.classList.remove("d-none");
      }
      o && o.classList.remove("d-none");
    }
  }
  function X(n, t) {
    const e = n.closest(".row"), o = e && e.getAttribute("data-file");
    o && t.querySelectorAll(`[data-file="${CSS.escape(o)}"]`).forEach((m) => m.classList.toggle("d-none"));
  }
  function O(n) {
    const t = n.querySelector(".add-export-extension"), e = n.querySelector(".add-export-type");
    if (!t || !e) return;
    const o = t.textContent.trim(), m = o === ".json" || o === ".json.gz", s = e.nextElementSibling ? e.nextElementSibling.querySelector('[data-value="report"]') : null, c = s && s.closest("li");
    c && c.classList.toggle("d-none", m), m && e.getAttribute("data-value") === "report" && (e.textContent = "SQL query", e.setAttribute("data-value", "sql"), U(e));
  }
  function U(n) {
    const t = n.getAttribute("data-value"), e = n.closest(".col");
    e && e.querySelectorAll(".optional").forEach((o) => {
      o.classList.toggle("d-none", o.getAttribute("data-type") !== t);
    });
  }
  function P(n) {
    const t = n.closest(".dropdown"), e = t && t.querySelector(".dropdown-toggle");
    return e ? (e.textContent = n.textContent, e.setAttribute("data-value", n.getAttribute("data-value")), e) : null;
  }
  function B(n, t) {
    const e = n.querySelector(t);
    return e ? e.getAttribute("data-value") : null;
  }
  async function ae(n, t) {
    const e = n.closest(".row");
    if (!e) return;
    const o = e.querySelector(".add-export-name"), m = e.querySelector(".add-export-extension"), s = {
      name: (o ? o.value : "") + (m ? m.textContent : ""),
      type: B(e, ".add-export-type")
    };
    if (e.getAttribute("data-file") !== "adding-a-new-export" && (s.currentname = e.getAttribute("data-file")), s.type === "sql") {
      const c = e.querySelector(".add-export-sql");
      s.sql = c ? c.value : "";
    } else if (s.type === "report") {
      s.report = B(e, ".add-export-report"), s.bucket = B(e, ".add-export-bucket");
      const c = e.querySelector(".add-export-horizon");
      s.horizon = c ? c.value : "", s.horizonbucket = B(e, ".add-export-horizonbucket");
    } else s.type === "customreport" && (s.report = B(e, ".add-export-customreport"));
    try {
      await be("/execute/exports/", s, r), window.location.reload();
    } catch (c) {
      y(v("Error"), c && c.detail || String(c && c.message || c), "error");
    }
  }
  async function re(n) {
    const t = n.closest(".row"), e = t && t.getAttribute("data-file");
    if (e)
      try {
        await be("/execute/exports/", { delete: e }, r), window.location.reload();
      } catch (o) {
        y(v("Error"), o && o.detail || String(o && o.message || o), "error");
      }
  }
  async function j(n, t) {
    const e = t === void 0;
    if (await b(
      v("Delete file"),
      e ? v("You are about to delete all files") : v("You are about to delete file %s").replace("%s", t)
    ))
      try {
        const m = r && r.prefix || "", c = await fetch(
          `${m}/execute/deletefromfolder/${n}/${encodeURIComponent(e ? "AllFiles" : t)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": N()
            }
          }
        );
        if (c.status === 401) {
          window.location.reload();
          return;
        }
        if (!c.ok) throw new Error(await c.text().catch(() => ""));
        window.location.reload();
      } catch {
      }
  }
  function se(n) {
    return String(n || "").split(" ").map((t) => t.trim()).filter(Boolean).map((t) => {
      const e = t.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return e ? Number(e[1]) * 3600 + Number(e[2]) * 60 + Number(e[3] || 0) : -1;
    }).filter((t) => t >= 0 && t < 86400).sort((t, e) => t - e);
  }
  function le(n) {
    const t = (s) => {
      const c = n.querySelector(s);
      return c ? c.value : "";
    }, e = (s) => {
      const c = n.querySelector(s);
      return c ? c.checked : !1;
    }, o = [...n.querySelectorAll(".data-task")].flatMap((s) => {
      const c = s.querySelector("[data-field='task-name']"), g = c && c.getAttribute("data-value");
      if (!g) return [];
      const p = s.querySelector("[data-field='task-arguments']"), E = s.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: g,
          arguments: p ? p.value : "",
          abort_on_failure: E ? E.checked : !1
        }
      ];
    }), m = n.querySelector("[data-field='task-timezone']");
    return {
      name: t("[data-field='name']"),
      oldname: n.getAttribute("data-schedule-name") || "",
      email_failure: t("[data-field='email_failure']"),
      email_success: t("[data-field='email_success']"),
      timezone: m ? m.textContent.trim() : "",
      data: {
        starttime: se(t("[data-field='starttime']")),
        monday: e("[data-field='monday']"),
        tuesday: e("[data-field='tuesday']"),
        wednesday: e("[data-field='wednesday']"),
        thursday: e("[data-field='thursday']"),
        friday: e("[data-field='friday']"),
        saturday: e("[data-field='saturday']"),
        sunday: e("[data-field='sunday']"),
        tasks: o
      }
    };
  }
  async function $(n, t) {
    const e = n.closest("[data-schedule-name]");
    if (!e) return;
    const o = le(e);
    try {
      const m = await be("/execute/scheduletasks/", o, r), s = typeof m == "string" ? m : "";
      if (o.oldname === "") {
        const c = t.querySelector("#scheduledtask_headertemplate");
        if (c) {
          const g = c.cloneNode(!0);
          g.removeAttribute("id"), g.setAttribute("data-schedule-name", o.name);
          const p = g.querySelector("[data-field='name']");
          p && (p.textContent = o.name);
          const E = g.querySelector("[data-field='next-run']");
          E && (E.textContent = s);
          const I = g.querySelector("input[name='schedule']");
          I && (I.value = o.name), e.parentElement.insertBefore(g, e), g.classList.remove("d-none");
        }
      } else {
        const c = e.previousElementSibling;
        if (c) {
          const g = c.querySelector("[data-field='name']");
          g && (g.textContent = o.name);
          const p = c.querySelector("[data-field='next-run']");
          p && (p.textContent = s);
          const E = c.querySelector("input[name='schedule']");
          E && (E.value = o.name), c.setAttribute("data-schedule-name", o.name), c.classList.remove("d-none");
        }
      }
      e.setAttribute("data-schedule-name", o.name), e.classList.add("d-none");
    } catch (m) {
      if (m && m.status === 401) {
        window.location.reload();
        return;
      }
      y(v("Error"), m && m.detail || String(m && m.message || m), "error");
    }
  }
  function T(n) {
    const t = n.target;
    if (!t || !t.closest) return;
    const e = t.closest("#entityul a");
    if (e) {
      et(e.textContent.trim());
      return;
    }
    const o = t.closest("#weekstartul a");
    if (o) {
      const l = o.parentElement, h = l && l.parentElement ? [...l.parentElement.children] : [];
      tt(o.textContent.trim(), h.indexOf(l));
      return;
    }
    const m = t.closest('[data-action="set-dropdown-value"]');
    if (m) {
      n.preventDefault(), P(m);
      return;
    }
    const s = t.closest('[data-action="set-export-type"]');
    if (s) {
      n.preventDefault();
      const l = P(s);
      l && U(l);
      return;
    }
    const c = t.closest('[data-action="set-export-extension"]');
    if (c) {
      n.preventDefault();
      const l = D(c), h = c.closest(".col"), x = h && h.querySelector(".add-export-extension");
      x && (x.textContent = c.getAttribute("data-extension")), h ? O(h) : l && l.querySelectorAll(".col").forEach(O);
      return;
    }
    const g = t.closest('[data-action="import-workbook"]');
    if (g) {
      n.preventDefault(), window.import_show && window.import_show(
        g.getAttribute("data-title") || "",
        null,
        !0,
        q()
      );
      return;
    }
    const p = t.closest('[data-action="toggle-export"]');
    if (p) {
      const l = D(p);
      l && X(p, l);
      return;
    }
    const E = t.closest('[data-action="save-export"]');
    if (E) {
      n.preventDefault(), D(E) && ae(E);
      return;
    }
    const I = t.closest('[data-action="delete-export"]');
    if (I) {
      n.preventDefault(), re(I);
      return;
    }
    const de = t.closest('[data-action="download-export"]');
    if (de) {
      Ie(r, de.getAttribute("data-folder") || "1", de.getAttribute("data-file") || void 0);
      return;
    }
    const J = t.closest('[data-action="delete-export-file"]');
    if (J) {
      const l = J.hasAttribute("data-all");
      j(
        J.getAttribute("data-folder") || "1",
        l ? void 0 : J.getAttribute("data-file")
      );
      return;
    }
    const ue = t.closest('[data-action="download-import"]');
    if (ue) {
      Ie(r, ue.getAttribute("data-folder") || "0", ue.getAttribute("data-file") || void 0);
      return;
    }
    const K = t.closest('[data-action="delete-import"]');
    if (K) {
      const l = K.hasAttribute("data-all"), h = l ? void 0 : K.getAttribute("data-file"), x = l ? v("You are about to delete all files") : v("You are about to delete file %s").replace("%s", h || "");
      b(v("Delete file"), x).then((A) => {
        if (!A) return;
        const Pe = r && r.prefix || "", ze = l ? "AllFiles" : h;
        fetch(
          `${Pe}/execute/deletefromfolder/${K.getAttribute("data-folder") || "0"}/${encodeURIComponent(ze)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": N()
            }
          }
        ).then(
          (Ne) => {
            Ne.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const ke = t.closest('[data-action="edit-schedule"]');
    if (ke) {
      n.preventDefault();
      const l = ke.closest("[data-schedule-name]");
      l && (l.classList.add("d-none"), l.nextElementSibling && l.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const we = t.closest('[data-action="close-schedule"]');
    if (we) {
      n.preventDefault();
      const l = we.closest("[data-schedule-name]");
      if (!l) return;
      !l.getAttribute("data-schedule-name") && !l.getAttribute("id") ? l.remove() : l.getAttribute("data-schedule-name") && (l.classList.add("d-none"), l.previousElementSibling && l.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const Se = t.closest('[data-action="delete-schedule"]');
    if (Se) {
      n.preventDefault();
      const l = Se.closest("[data-schedule-name]");
      if (!l) return;
      const h = l.getAttribute("data-schedule-name") || "";
      te(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: h }) },
        r
      ).then(
        () => {
          l.previousElementSibling && l.previousElementSibling.remove(), l.remove();
        },
        (x) => {
          if (x && x.status === 401) {
            window.location.reload();
            return;
          }
          y(v("Error"), x && x.detail || String(x && x.message || x), "error");
        }
      );
      return;
    }
    const fe = t.closest('[data-action="add-schedule"]');
    if (fe) {
      n.preventDefault();
      const l = D(fe), h = l && l.querySelector("#scheduledtask_template"), x = fe.closest(".row");
      if (h && x) {
        const A = h.cloneNode(!0);
        A.removeAttribute("id"), x.parentElement.insertBefore(A, x), A.classList.remove("d-none");
      }
      return;
    }
    const Ce = t.closest('[data-action="delete-task"]');
    if (Ce) {
      n.preventDefault();
      const l = Ce.closest(".data-task");
      l && l.remove();
      return;
    }
    const Z = t.closest('[data-action="move-task-down"]') || t.closest('[data-action="move-task-up"]');
    if (Z) {
      n.preventDefault();
      const l = Z.closest(".data-task");
      if (!l) return;
      Z.hasAttribute("data-action") && Z.getAttribute("data-action") === "move-task-down" ? l.nextElementSibling && l.nextElementSibling.after(l) : l.previousElementSibling && l.previousElementSibling.before(l);
      return;
    }
    const me = t.closest('[data-action="add-task"]');
    if (me) {
      n.preventDefault();
      const l = D(me), h = l && l.querySelector("#scheduledtask_tasktemplate"), x = me.closest(".row");
      if (h && x) {
        const A = h.cloneNode(!0);
        A.removeAttribute("id"), x.parentElement.insertBefore(A, x), A.classList.remove("d-none");
      }
      return;
    }
    const pe = t.closest('[data-action="save-schedule"]');
    if (pe) {
      n.preventDefault();
      const l = D(pe);
      l && $(pe, l);
      return;
    }
    const ee = t.closest(".scenariocopy");
    if (ee) {
      n.preventDefault();
      const l = ee.getAttribute("data-source"), h = ee.getAttribute("data-bs-target");
      oe(`${xe(l)}/execute/launch/scenario_copy/`, {
        copy: 1,
        source: l,
        destination: h,
        dumpfile: ee.getAttribute("dumpfile")
      }).then(
        () => V("Launched copy task"),
        () => {
        }
      );
      return;
    }
    const Ee = t.closest(".scenariorelease");
    if (Ee) {
      n.preventDefault();
      const l = Ee.getAttribute("data-bs-target"), h = xe(l);
      oe(`${h}/execute/launch/scenario_copy/`, {
        release: 1,
        database: l
      }).then(
        () => {
          V("Launched releasing task"), h === (r.prefix || "") && (window.location.href = "/");
        },
        () => {
        }
      );
      return;
    }
    const ye = t.closest(".scenariopromote");
    if (ye) {
      n.preventDefault();
      const l = ye.getAttribute("data-source");
      oe(`${xe(l)}/execute/launch/scenario_copy/`, {
        promote: 1,
        source: l,
        destination: ye.getAttribute("data-bs-target")
      }).then(
        () => V("Launched promotion task"),
        () => {
        }
      );
      return;
    }
    const z = t.closest(".scenario_theme");
    if (z) {
      n.preventDefault();
      const l = D(z), h = z.closest("[data-bs-target]"), x = h && h.getAttribute("data-bs-target");
      te(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: x || "",
            theme: z.getAttribute("data-theme") || ""
          })
        },
        r
      ).then(
        () => {
          if (l) {
            const A = l.querySelector(
              `[data-bs-target="${x}"] .dropdown-toggle`
            );
            A && (A.textContent = z.getAttribute("data-theme"));
          }
          r.database === x && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (t.closest("#addScenarioBtn")) {
      n.preventDefault(), $e("add", r);
      return;
    }
    t.closest("#removeScenarioBtn") && (n.preventDefault(), $e("delete", r));
  }
  function R(n) {
    const t = n.target;
    if (!t) return;
    if (t.id === "loaddatacb2") {
      const o = document.getElementById("emptyvar");
      o && (o.value = t.checked);
      return;
    }
    if (t.id === "loaddatacb1") {
      const o = document.getElementById("regeneratevar");
      o && (o.value = t.checked);
      return;
    }
    if (t.id === "fileupload") {
      const o = D(t);
      o && H(o, t.files);
      return;
    }
    if (t.classList && t.classList.contains("scenariolabel")) {
      te(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: t.getAttribute("data-bs-target") || "",
            description: t.value || ""
          })
        },
        r
      ).catch(() => {
      });
      return;
    }
    const e = D(t);
    e && (ot(t, e) || nt(t, e) || rt(t, e) || st(t, e));
  }
  function W(n) {
    const t = n.target;
    if (!t || t.id !== "emails") return;
    const e = D(t);
    e && e.querySelector("[data-email-file]") && Oe(e);
  }
  function F(n) {
    const t = n.target;
    !t || t.tagName !== "FORM" || n.defaultPrevented || t.action.includes("/execute/launch/exportworkbook/") || (n.preventDefault(), fetch(t.action, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRFToken": N()
      },
      body: new FormData(t, n.submitter || void 0)
    }).then(async (e) => {
      if (e.status === 401) {
        window.location.reload();
        return;
      }
      if (!e.ok)
        throw new Error(
          await e.text().catch(() => `Request failed (${e.status})`)
        );
      i && i(), u && u();
    }).catch((e) => y(v("Error"), e && e.message || String(e), "error")));
  }
  function Y(n) {
    const t = n.target;
    !t || !t.closest || t.closest(".drophere") && n.preventDefault();
  }
  function ie(n) {
    const t = n.target;
    if (!t || !t.closest) return;
    const e = t.closest(".drophere");
    if (!e) return;
    n.preventDefault();
    const o = e.querySelector("#addfiles2import");
    o && o.classList.add("bg-info");
  }
  function ce(n) {
    const t = n.target;
    if (!t || !t.closest) return;
    const e = t.closest(".drophere");
    if (!e) return;
    const o = e.querySelector("#addfiles2import");
    o && o.classList.remove("bg-info");
  }
  function G(n) {
    const t = n.target;
    if (!t || !t.closest) return;
    const e = t.closest(".drophere");
    if (!e) return;
    n.preventDefault(), n.stopPropagation();
    const o = D(e), m = e.querySelector("#addfiles2import");
    m && m.classList.remove("bg-info"), o && n.dataTransfer && n.dataTransfer.files && H(o, n.dataTransfer.files);
  }
  function Q(n) {
    Me = n && typeof n == "object" ? n : {};
  }
  return {
    dialog: d,
    closeDialog: C,
    onCommandClick: T,
    onCommandChange: R,
    onCommandInput: W,
    onCommandSubmit: F,
    onCommandDragOver: Y,
    onCommandDragEnter: ie,
    onCommandDragLeave: ce,
    onCommandDrop: G,
    setModelDependencies: Q
  };
}
const it = (a, r) => {
  const i = a.__vccOpts || a;
  for (const [u, d] of r)
    i[u] = d;
  return i;
}, ct = { class: "modal-content" }, dt = { class: "modal-header" }, ut = { class: "modal-title" }, ft = {
  key: 0,
  class: "mb-3"
}, mt = { class: "mb-0" }, pt = {
  key: 1,
  class: "mt-3"
}, yt = { class: "modal-footer justify-content-between" }, gt = {
  key: 0,
  class: "modal-backdrop fade show"
}, ht = {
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
      validator: (a) => ["error", "warning", "info"].includes(a)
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
  setup(a, { emit: r }) {
    const i = a, u = r, d = Ve({
      get: () => i.modelValue,
      set: (C) => u("update:modelValue", C)
    }), y = () => {
      d.value = !1, u("close");
    }, b = (C) => {
      C.target === C.currentTarget && y();
    };
    return (C, q) => (w(), S("div", null, [
      ne(qe, { name: "modal-fade" }, {
        default: ve(() => [
          d.value ? (w(), S("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: b
          }, [
            k("div", {
              class: Re(["modal-dialog", { "modal-dialog-centered": a.centered }])
            }, [
              k("div", ct, [
                k("div", dt, [
                  k("h5", ut, L(a.title), 1),
                  a.closable ? (w(), S("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: y
                  })) : _("", !0)
                ]),
                k("div", {
                  class: "modal-body",
                  style: Xe(a.scrollable ? { maxHeight: "350px", overflow: "auto" } : null)
                }, [
                  a.message ? (w(), S("div", ft, [
                    k("p", mt, L(a.message), 1)
                  ])) : _("", !0),
                  a.details ? (w(), S("div", pt, L(a.details), 1)) : _("", !0),
                  Ae(C.$slots, "content", {}, void 0, !0)
                ], 4),
                k("div", yt, [
                  Ae(C.$slots, "actions", {}, () => [
                    q[0] || (q[0] = k("div", null, null, -1)),
                    k("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: y
                    }, " Close ")
                  ], !0)
                ])
              ])
            ], 2)
          ])) : _("", !0)
        ]),
        _: 3
      }),
      ne(qe, { name: "modal-backdrop-fade" }, {
        default: ve(() => [
          d.value ? (w(), S("div", gt)) : _("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, bt = /* @__PURE__ */ it(ht, [["__scopeId", "data-v-541d02e5"]]), xt = {
  key: 0,
  class: "text-center mt-5"
}, vt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, kt = { class: "d-flex justify-content-end mb-1" }, wt = {
  class: "row",
  id: "tasks"
}, St = { class: "col" }, Ct = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, Et = { class: "col-12" }, qt = ["data-widget"], At = ["onClick"], Dt = { class: "fs-5 me-auto card-title" }, Lt = ["onClick"], _t = ["data-task", "innerHTML"], Bt = { class: "d-flex gap-2 w-100" }, $t = {
  __name: "ExecuteView",
  setup(a) {
    const r = Fe(), {
      dialog: i,
      closeDialog: u,
      onCommandClick: d,
      onCommandChange: y,
      onCommandInput: b,
      onCommandSubmit: C,
      onCommandDragOver: q,
      onCommandDragEnter: H,
      onCommandDragLeave: X,
      onCommandDrop: O,
      setModelDependencies: U
    } = lt({ onDataChanged: G, onCommandsChanged: Y }), { meta: P, loading: B, error: ae, isNotFound: re, reload: j, origin: se, search: le } = Je(["grid"]), $ = ge({ column1: [], column2: [] }), T = Te({}), R = ge(!0), W = ge(!1);
    let F = null;
    async function Y() {
      try {
        const e = await te("/spa/api/execute/", {}, r);
        $.value = { column1: e.column1 || [], column2: e.column2 || [] }, U(e.models || {}), W.value = $.value.column1.length === 0 && $.value.column2.length === 0;
        for (const o of ["column1", "column2"])
          for (const m of $.value[o]) T[m.name] = !!m.collapsed;
      } catch {
      }
    }
    function ie(e) {
      T[e.name] = !T[e.name];
    }
    function ce(e) {
      window.open("/static/doc/" + e);
    }
    function G() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function Q() {
      n(), F = setInterval(G, 5e3), R.value = !0;
    }
    function n() {
      F && clearInterval(F), F = null, R.value = !1;
    }
    function t() {
      R.value ? n() : Q();
    }
    return Ue(async () => {
      await Y(), Q();
    }), je(n), (e, o) => {
      const m = We("tooltip");
      return w(), S("div", null, [
        f(B) ? (w(), S("div", xt, [...o[14] || (o[14] = [
          k("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : f(re) ? (w(), Ye(f(Ke), { key: 1 })) : f(ae) ? (w(), S("div", vt, [
          Ge(L(f(v)("Failed to load this report.")) + " ", 1),
          k("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: o[0] || (o[0] = De((...s) => f(j) && f(j)(...s), ["prevent"]))
          }, L(f(v)("Retry")), 1)
        ])) : f(P) ? (w(), S(he, { key: 3 }, [
          k("div", kt, [
            Le((w(), S("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: t
            }, [
              k("span", {
                class: Re(["fa", R.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [m, f(M)(f(v)("autorefresh"))]
            ])
          ]),
          ne(f(Ze), {
            meta: f(P),
            origin: f(se),
            search: f(le)
          }, null, 8, ["meta", "origin", "search"]),
          k("div", wt, [
            k("div", St, [
              k("h1", null, L(f(M)(f(v)("launch tasks"))), 1)
            ])
          ]),
          W.value ? (w(), S("div", Ct, [
            k("div", Et, L(f(v)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (w(), S("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: o[1] || (o[1] = (...s) => f(d) && f(d)(...s)),
            onChange: o[2] || (o[2] = (...s) => f(y) && f(y)(...s)),
            onInput: o[3] || (o[3] = (...s) => f(b) && f(b)(...s)),
            onSubmit: o[4] || (o[4] = (...s) => f(C) && f(C)(...s)),
            onDragover: o[5] || (o[5] = (...s) => f(q) && f(q)(...s)),
            onDragenter: o[6] || (o[6] = (...s) => f(H) && f(H)(...s)),
            onDragleave: o[7] || (o[7] = (...s) => f(X) && f(X)(...s)),
            onDrop: o[8] || (o[8] = (...s) => f(O) && f(O)(...s))
          }, [
            (w(), S(he, null, _e(["column1", "column2"], (s) => k("div", {
              key: s,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (w(!0), S(he, null, _e($.value[s], (c) => (w(), S("div", {
                key: c.name,
                class: "card mb-2 widget",
                "data-widget": c.name
              }, [
                k("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (g) => ie(c)
                }, [
                  k("h5", Dt, L(f(M)(c.title)), 1),
                  c.help_url ? (w(), S("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: De((g) => ce(c.help_url), ["stop"])
                  }, null, 8, Lt)) : _("", !0)
                ], 8, At),
                Le(k("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + c.name,
                  innerHTML: c.html
                }, null, 8, _t), [
                  [Qe, !T[c.name]]
                ])
              ], 8, qt))), 128))
            ])), 64))
          ], 32))
        ], 64)) : _("", !0),
        ne(bt, {
          modelValue: f(i).visible,
          "onUpdate:modelValue": o[12] || (o[12] = (s) => f(i).visible = s),
          title: f(i).title,
          message: f(i).message,
          type: f(i).type,
          closable: "",
          scrollable: !1,
          onClose: o[13] || (o[13] = (s) => f(u)(!1))
        }, {
          actions: ve(() => [
            k("div", Bt, [
              f(i).confirmMode ? (w(), S("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: o[9] || (o[9] = (s) => f(u)(!1))
              }, L(f(M)(f(v)("Cancel"))), 1)) : _("", !0),
              f(i).confirmMode ? (w(), S("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: o[10] || (o[10] = (s) => f(u)(!0))
              }, L(f(M)(f(v)("Confirm"))), 1)) : (w(), S("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: o[11] || (o[11] = (s) => f(u)(!1))
              }, L(f(M)(f(v)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, It = [
  { path: "/execute/", name: "execute", component: $t, meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" } }
], Tt = "/spa/api/execute/context/", Mt = { app: "execute", routes: It, contextPath: Tt };
export {
  Tt as contextPath,
  Mt as default,
  It as routes
};
