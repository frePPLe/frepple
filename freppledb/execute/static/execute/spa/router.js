import { reactive as Oe, computed as Ke, openBlock as x, createElementBlock as C, createVNode as ie, Transition as Te, withCtx as qe, createElementVNode as S, normalizeClass as Pe, toDisplayString as L, createCommentVNode as _, normalizeStyle as Ze, renderSlot as Ie, ref as ve, onMounted as et, onBeforeUnmount as tt, resolveDirective as ot, unref as m, createBlock as nt, createTextVNode as at, withModifiers as Re, Fragment as Se, withDirectives as Fe, renderList as Me, vShow as st } from "vue";
import { useSpaStore as Xe, getCsrfToken as H, t as w, apiFetch as re, apiGet as rt, apiPost as xe, useReportScreen as lt, NotFound as it, capfirst as z, FreppleGrid as ct } from "@spa";
let Ve = {};
function D(s) {
  return s && s.closest ? s.closest("#commandlist .card") : null;
}
function dt(s) {
  const a = document.querySelector("#entity span");
  a && (a.textContent = s);
  const r = document.getElementById("loaddatafile");
  r && (r.value = s);
}
function ut(s, a) {
  const r = document.querySelector("#weekstart1 span");
  r && (r.textContent = s);
  const l = document.getElementById("weekstart");
  l && (l.value = String(a));
}
function ft(s, a) {
  if (s.classList.contains("chck_all")) {
    const r = s.getAttribute("name"), l = r === "alldata" ? "data" : r === "alladmin" ? "admin" : null;
    return l ? (a.querySelectorAll(`.chck_entity[data-tables="${l}"]`).forEach((c) => {
      c.checked = s.checked;
    }), !0) : !1;
  }
  if (s.classList.contains("chck_entity")) {
    const r = s.getAttribute("data-tables"), l = [...a.querySelectorAll(`.chck_entity[data-tables="${r}"]`)], c = a.querySelector(
      `.chck_all[name="${r === "data" ? "alldata" : "alladmin"}"]`
    );
    return c && (c.checked = l.length > 0 && l.every((g) => g.checked)), !0;
  }
  return !1;
}
function ze(s) {
  const a = s.querySelector("#erase");
  if (!a) return;
  const r = s.querySelector(".empty_entity[data-tables='data']:checked") || s.querySelector(".empty_entity[data-tables='admin']:checked") || s.querySelector(".empty_entity[data-tables='archive']:checked");
  a.disabled = !r;
}
function je(s, a, r = /* @__PURE__ */ new Set()) {
  if (r.has(a)) return;
  r.add(a);
  const l = Ve[a] || [];
  if (!l.length) return;
  const c = [...s.querySelectorAll(".empty_entity[data-tables='data']")].filter(
    (g) => l.indexOf(g.value) >= 0
  );
  c.forEach((g) => {
    g.checked = !0;
  }), c.forEach((g) => je(s, g.value, r));
}
function mt(s, a) {
  if (s.classList.contains("empty_all")) {
    const r = s.getAttribute("name"), l = r === "alldata" ? "data" : r === "alladmin" ? "admin" : r === "allhistory" ? "archive" : null;
    return l ? (a.querySelectorAll(`.empty_entity[data-tables="${l}"]`).forEach((c) => {
      c.checked = s.checked;
    }), ze(a), !0) : !1;
  }
  if (s.classList.contains("empty_entity")) {
    const r = s.getAttribute("data-tables"), l = r === "data" ? "alldata" : r === "admin" ? "alladmin" : "allhistory", c = [...a.querySelectorAll(`.empty_entity[data-tables="${r}"]`)], g = a.querySelector(`.empty_all[name="${l}"]`);
    if (g && (g.checked = c.length > 0 && c.every((v) => v.checked)), s.checked && r === "data") {
      const v = s.getAttribute("id") || "";
      je(a, v.substring(6));
    }
    return ze(a), !0;
  }
  return !1;
}
const pt = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Ue(s) {
  const r = [...s.querySelectorAll("[data-email-file]")].filter((A) => A.checked).map((A) => A.getAttribute("data-email-file")), l = s.querySelector("#report");
  l && (l.value = r.join(","));
  const c = s.querySelector("#emails"), g = s.querySelector("#emailreport");
  if (!c || !g) return;
  const v = c.value !== "" && pt.test(c.value);
  c.setAttribute(
    "data-bs-title",
    v ? c.dataset.msgEmpty || "" : c.dataset.msgInvalid || ""
  );
  const q = window.bootstrap && window.bootstrap.Tooltip;
  if (q)
    try {
      if (v) {
        const A = q.getInstance(c);
        A && A.hide();
      } else {
        const A = q.getInstance(c);
        A && A.dispose(), q.getOrCreateInstance(c).show();
      }
    } catch {
    }
  g.disabled = !(r.length > 0 && v);
}
function ht(s, a) {
  if (!a.querySelector("#emails")) return !1;
  const r = a.querySelectorAll("[data-email-file]");
  if (!r.length) return !1;
  if (s.id === "allcheckboxes")
    r.forEach((l) => {
      l.checked = s.checked;
    });
  else if (s.hasAttribute("data-email-file")) {
    const l = a.querySelector("#allcheckboxes");
    l && (l.checked = [...r].every((c) => c.checked));
  } else
    return !1;
  return Ue(a), !0;
}
function gt(s, a) {
  if (!a.querySelector("#upload_report")) return !1;
  const r = a.querySelectorAll("[data-upload-file]");
  if (!r.length) return !1;
  if (s.id === "upload_allcheckboxes")
    r.forEach((v) => {
      v.checked = s.checked;
    });
  else if (s.hasAttribute("data-upload-file")) {
    const v = a.querySelector("#upload_allcheckboxes");
    v && (v.checked = [...r].every((q) => q.checked));
  } else
    return !1;
  const l = [...r].filter((v) => v.checked).map((v) => v.getAttribute("data-upload-file")), c = a.querySelector("#upload_report");
  c && (c.value = l.join(","));
  const g = a.querySelector("#uploadreport");
  return g && (g.disabled = l.length === 0), !0;
}
function N(s) {
  const a = document.getElementById("scenariotoast");
  if (!a) return;
  a.style.position = "absolute", a.style.left = "50%", a.style.zIndex = "1";
  const r = a.querySelector("span");
  r && (r.textContent = s);
  const l = window.bootstrap && window.bootstrap.Toast;
  if (l)
    try {
      l.getOrCreateInstance(a, { delay: 5e3 }).show();
    } catch {
    }
}
function Ee(s) {
  return !s || s === "default" ? "" : `/${s}`;
}
function Ge(s, a) {
  const r = new URLSearchParams();
  for (const [l, c] of Object.entries(a))
    c != null && r.append(l, c);
  return fetch(s, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": H()
    },
    body: r
  });
}
async function He(s, a, r) {
  const l = a && a.prefix || "", c = await Ge(
    `${l}/execute/scenario_${s}/`,
    {}
  ).catch(() => null);
  if (c && c.status === 401) {
    window.location.reload();
    return;
  }
  c && c.ok ? (N(`Launched ${s} scenario task`), r && r(), We(a)) : N(`An error occurred while ${s}ing scenario`);
}
const yt = 1800 * 1e3, B = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Set();
let Ae = 0;
async function le(s) {
  try {
    const a = await rt("/spa/api/bootstrap/", s);
    if (a && a.scenario)
      return s.scenario = a.scenario, !0;
  } catch {
  }
  return !1;
}
function We(s, a = 3) {
  Ae = a, le(s).catch(() => {
  });
}
async function bt(s, a) {
  try {
    const r = await fetch(
      `${s || ""}/execute/api/status/?id=${encodeURIComponent(a)}`,
      {
        method: "GET",
        credentials: "same-origin",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "X-CSRFToken": H()
        }
      }
    );
    if (!r.ok) return { httpError: r.status };
    const l = await r.json();
    return l && (l[a] || l[String(a)]) || null;
  } catch {
    return null;
  }
}
async function Ce(s, a) {
  let r = null;
  try {
    r = await Ge(`${s}/execute/api/scenario_copy/`, a);
  } catch {
    return { error: "Request failed" };
  }
  if (r.status === 401)
    return window.location.reload(), { error: "Session expired" };
  try {
    const l = await r.json();
    if (l && l.taskid) return { taskid: l.taskid };
    if (l && l.message) return { message: l.message };
  } catch {
  }
  return {};
}
function Ne(s, a, r) {
  const l = s && s.prefix || "", c = r === void 0 ? `${l}/execute/downloadfromfolder/${a}/` : `${l}/execute/downloadfromfolder/${a}/${encodeURIComponent(r)}/`;
  window.open(c, "_blank");
}
function kt(s = {}) {
  const a = Xe(), { onDataChanged: r, onCommandsChanged: l } = s, c = Oe({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function g(o, e, t = "error") {
    c.title = o, c.message = e, c.type = t, c.confirmMode = !1, c.resolve = null, c.visible = !0;
  }
  function v(o, e) {
    return new Promise((t) => {
      c.title = o, c.message = e, c.type = "warning", c.confirmMode = !0, c.resolve = t, c.visible = !0;
    });
  }
  function q(o) {
    if (c.visible = !1, c.resolve) {
      const e = c.resolve;
      c.resolve = null, e(!!o);
    }
  }
  async function A(o) {
    try {
      l && await l();
    } catch {
    }
    await le(a);
    for (const e of o)
      e.status === "Done" ? N(
        e.destination ? `${e.verb} finished: ${e.destination}` : `${e.verb} finished`
      ) : g(w("Error"), e.message || `${e.verb} failed`, "error");
  }
  function O(o, e) {
    return o ? (B.set(o, { ...e, launchedAt: Date.now() }), !0) : !1;
  }
  function U(o) {
    if (Ae > 0) {
      Ae -= 1;
      try {
        l && l();
      } catch {
      }
      le(a).catch(() => {
      });
    }
    if (B.size === 0) return;
    const e = Date.now();
    for (const [d, f] of [...B])
      e - f.launchedAt > yt && B.delete(d);
    if (B.size === 0) return;
    const t = o && o.rows || [], n = o && o.lastcompleted || 0, u = [];
    for (const [d, f] of [...B]) {
      const b = t.find((y) => String(y.id) === String(d)), p = b && b.status;
      p === "Done" || p === "Failed" || p === "Canceled" ? u.push({ taskid: d, status: p, message: b.message, ...f }) : !b && n && Number(d) === Number(n) ? u.push({ taskid: d, status: "Done", ...f }) : !b && !se.has(d) && (se.add(d), bt(f.base, d).then(
        (y) => {
          if (se.delete(d), !!B.has(d) && y) {
            if (y.httpError === 401) {
              window.location.reload();
              return;
            }
            if (y.httpError) {
              B.delete(d), l && l(), le(a).catch(() => {
              });
              return;
            }
            (y.status === "Done" || y.status === "Failed" || y.status === "Canceled") && (B.delete(d), A([
              { taskid: d, status: y.status, message: y.message, ...f }
            ]));
          }
        },
        () => se.delete(d)
      ));
    }
    if (u.length) {
      for (const d of u) B.delete(d.taskid);
      A(u);
    }
  }
  function G() {
    return {
      url: `${a && a.prefix || ""}/execute/launch/importworkbook/`,
      success(e) {
        const t = document.getElementById("uploadResponse");
        t && (t.innerHTML = e, t.getAttribute("data-scrolled") !== "true" && (t.scrollTop = t.scrollHeight - t.clientHeight));
        const n = document.getElementById("cancelbutton");
        n && (n.textContent = w("Close"));
        const u = document.getElementById("importbutton");
        u && (u.style.display = "none");
        const d = document.getElementById("animatedcog");
        d && (d.style.visibility = "hidden");
        const f = document.getElementById("cancelimportbutton");
        f && (f.style.display = "none");
        const b = document.getElementById("copytoclipboard");
        b && document.queryCommandSupported && document.queryCommandSupported("copy") && (b.style.display = ""), r && r();
      },
      xhrFields: {
        onprogress(e) {
          const t = document.getElementById("uploadResponse");
          if (!t || !e.currentTarget) return;
          t.innerHTML = e.currentTarget.response;
          const n = t.querySelectorAll(".recordcount"), u = n[n.length - 1], d = t.querySelectorAll("[data-cnt]"), f = d[d.length - 1];
          u && f && (u.textContent = w("%s records processed").replace(
            "%s",
            f.getAttribute("data-cnt")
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
        const u = document.getElementById("animatedcog");
        u && (u.style.visibility = "hidden");
        const d = document.getElementById("uploadResponse");
        d && (d.scrollTop = d.scrollHeight);
      }
    };
  }
  async function P(o, e) {
    if (!e || !e.length) return;
    const t = o.querySelector("#fileuploadform"), n = o.querySelector("#fileuploadlabel"), u = o.querySelector("#fileuploadmsg1"), d = o.querySelector("#fileuploadmsg2"), f = o.querySelector("#fileuploadmsg3"), b = new FormData(t || void 0);
    if (t) {
      const p = t.querySelector("#fileupload");
      p && p.files && p.files.length && b.delete("fileupload");
    }
    for (const p of e) b.append(p.name, p);
    if (n && n.classList.add("d-none"), e.length === 1 && u) {
      const p = u.querySelector("span");
      p && (p.textContent = w("Uploading file %s").replace("%s", e[0].name)), u.classList.remove("d-none");
    } else if (d) {
      const p = d.querySelector("span");
      p && (p.textContent = w("Uploading %s files").replace("%s", e.length)), d.classList.remove("d-none");
    }
    try {
      const p = a && a.prefix || "", y = await fetch(`${p}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": H() },
        body: b
      });
      if (!y.ok) {
        const R = await y.text().catch(() => "");
        throw new Error(R || `Request failed (${y.status})`);
      }
      window.location.reload();
    } catch (p) {
      if (u && u.classList.add("d-none"), d && d.classList.add("d-none"), f) {
        const y = f.querySelector("span");
        y && (y.innerHTML = p && p.message || ""), f.classList.remove("d-none");
      }
      n && n.classList.remove("d-none");
    }
  }
  function ce(o, e) {
    const t = o.closest(".row"), n = t && t.getAttribute("data-file");
    n && e.querySelectorAll(`[data-file="${CSS.escape(n)}"]`).forEach((u) => u.classList.toggle("d-none"));
  }
  function X(o) {
    const e = o.querySelector(".add-export-extension"), t = o.querySelector(".add-export-type");
    if (!e || !t) return;
    const n = e.textContent.trim(), u = n === ".json" || n === ".json.gz", d = t.nextElementSibling ? t.nextElementSibling.querySelector('[data-value="report"]') : null, f = d && d.closest("li");
    f && f.classList.toggle("d-none", u), u && t.getAttribute("data-value") === "report" && (t.textContent = "SQL query", t.setAttribute("data-value", "sql"), W(t));
  }
  function W(o) {
    const e = o.getAttribute("data-value"), t = o.closest(".col");
    t && t.querySelectorAll(".optional").forEach((n) => {
      n.classList.toggle("d-none", n.getAttribute("data-type") !== e);
    });
  }
  function Y(o) {
    const e = o.closest(".dropdown"), t = e && e.querySelector(".dropdown-toggle");
    return t ? (t.textContent = o.textContent, t.setAttribute("data-value", o.getAttribute("data-value")), t) : null;
  }
  function $(o, e) {
    const t = o.querySelector(e);
    return t ? t.getAttribute("data-value") : null;
  }
  async function Q(o, e) {
    const t = o.closest(".row");
    if (!t) return;
    const n = t.querySelector(".add-export-name"), u = t.querySelector(".add-export-extension"), d = {
      name: (n ? n.value : "") + (u ? u.textContent : ""),
      type: $(t, ".add-export-type")
    };
    if (t.getAttribute("data-file") !== "adding-a-new-export" && (d.currentname = t.getAttribute("data-file")), d.type === "sql") {
      const f = t.querySelector(".add-export-sql");
      d.sql = f ? f.value : "";
    } else if (d.type === "report") {
      d.report = $(t, ".add-export-report"), d.bucket = $(t, ".add-export-bucket");
      const f = t.querySelector(".add-export-horizon");
      d.horizon = f ? f.value : "", d.horizonbucket = $(t, ".add-export-horizonbucket");
    } else d.type === "customreport" && (d.report = $(t, ".add-export-customreport"));
    try {
      await xe("/execute/exports/", d, a), window.location.reload();
    } catch (f) {
      g(w("Error"), f && f.detail || String(f && f.message || f), "error");
    }
  }
  async function de(o) {
    const e = o.closest(".row"), t = e && e.getAttribute("data-file");
    if (t)
      try {
        await xe("/execute/exports/", { delete: t }, a), window.location.reload();
      } catch (n) {
        g(w("Error"), n && n.detail || String(n && n.message || n), "error");
      }
  }
  async function ue(o, e) {
    const t = e === void 0;
    if (await v(
      w("Delete file"),
      t ? w("You are about to delete all files") : w("You are about to delete file %s").replace("%s", e)
    ))
      try {
        const u = a && a.prefix || "", f = await fetch(
          `${u}/execute/deletefromfolder/${o}/${encodeURIComponent(t ? "AllFiles" : e)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": H()
            }
          }
        );
        if (f.status === 401) {
          window.location.reload();
          return;
        }
        if (!f.ok) throw new Error(await f.text().catch(() => ""));
        window.location.reload();
      } catch {
      }
  }
  function T(o) {
    return String(o || "").split(" ").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return t ? Number(t[1]) * 3600 + Number(t[2]) * 60 + Number(t[3] || 0) : -1;
    }).filter((e) => e >= 0 && e < 86400).sort((e, t) => e - t);
  }
  function I(o) {
    const e = (d) => {
      const f = o.querySelector(d);
      return f ? f.value : "";
    }, t = (d) => {
      const f = o.querySelector(d);
      return f ? f.checked : !1;
    }, n = [...o.querySelectorAll(".data-task")].flatMap((d) => {
      const f = d.querySelector("[data-field='task-name']"), b = f && f.getAttribute("data-value");
      if (!b) return [];
      const p = d.querySelector("[data-field='task-arguments']"), y = d.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: b,
          arguments: p ? p.value : "",
          abort_on_failure: y ? y.checked : !1
        }
      ];
    }), u = o.querySelector("[data-field='task-timezone']");
    return {
      name: e("[data-field='name']"),
      oldname: o.getAttribute("data-schedule-name") || "",
      email_failure: e("[data-field='email_failure']"),
      email_success: e("[data-field='email_success']"),
      timezone: u ? u.textContent.trim() : "",
      data: {
        starttime: T(e("[data-field='starttime']")),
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
  async function F(o, e) {
    const t = o.closest("[data-schedule-name]");
    if (!t) return;
    const n = I(t);
    try {
      const u = await xe("/execute/scheduletasks/", n, a), d = typeof u == "string" ? u : "";
      if (n.oldname === "") {
        const f = e.querySelector("#scheduledtask_headertemplate");
        if (f) {
          const b = f.cloneNode(!0);
          b.removeAttribute("id"), b.setAttribute("data-schedule-name", n.name);
          const p = b.querySelector("[data-field='name']");
          p && (p.textContent = n.name);
          const y = b.querySelector("[data-field='next-run']");
          y && (y.textContent = d);
          const R = b.querySelector("input[name='schedule']");
          R && (R.value = n.name), t.parentElement.insertBefore(b, t), b.classList.remove("d-none");
        }
      } else {
        const f = t.previousElementSibling;
        if (f) {
          const b = f.querySelector("[data-field='name']");
          b && (b.textContent = n.name);
          const p = f.querySelector("[data-field='next-run']");
          p && (p.textContent = d);
          const y = f.querySelector("input[name='schedule']");
          y && (y.value = n.name), f.setAttribute("data-schedule-name", n.name), f.classList.remove("d-none");
        }
      }
      t.setAttribute("data-schedule-name", n.name), t.classList.add("d-none");
    } catch (u) {
      if (u && u.status === 401) {
        window.location.reload();
        return;
      }
      g(w("Error"), u && u.detail || String(u && u.message || u), "error");
    }
  }
  function J(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest("#entityul a");
    if (t) {
      dt(t.textContent.trim());
      return;
    }
    const n = e.closest("#weekstartul a");
    if (n) {
      const i = n.parentElement, k = i && i.parentElement ? [...i.parentElement.children] : [];
      ut(n.textContent.trim(), k.indexOf(i));
      return;
    }
    const u = e.closest('[data-action="set-dropdown-value"]');
    if (u) {
      o.preventDefault(), Y(u);
      return;
    }
    const d = e.closest('[data-action="set-export-type"]');
    if (d) {
      o.preventDefault();
      const i = Y(d);
      i && W(i);
      return;
    }
    const f = e.closest('[data-action="set-export-extension"]');
    if (f) {
      o.preventDefault();
      const i = D(f), k = f.closest(".col"), h = k && k.querySelector(".add-export-extension");
      h && (h.textContent = f.getAttribute("data-extension")), k ? X(k) : i && i.querySelectorAll(".col").forEach(X);
      return;
    }
    const b = e.closest('[data-action="import-workbook"]');
    if (b) {
      o.preventDefault(), window.import_show && window.import_show(
        b.getAttribute("data-title") || "",
        null,
        !0,
        G()
      );
      return;
    }
    const p = e.closest('[data-action="toggle-export"]');
    if (p) {
      const i = D(p);
      i && ce(p, i);
      return;
    }
    const y = e.closest('[data-action="save-export"]');
    if (y) {
      o.preventDefault(), D(y) && Q(y);
      return;
    }
    const R = e.closest('[data-action="delete-export"]');
    if (R) {
      o.preventDefault(), de(R);
      return;
    }
    const he = e.closest('[data-action="download-export"]');
    if (he) {
      Ne(a, he.getAttribute("data-folder") || "1", he.getAttribute("data-file") || void 0);
      return;
    }
    const te = e.closest('[data-action="delete-export-file"]');
    if (te) {
      const i = te.hasAttribute("data-all");
      ue(
        te.getAttribute("data-folder") || "1",
        i ? void 0 : te.getAttribute("data-file")
      );
      return;
    }
    const ge = e.closest('[data-action="download-import"]');
    if (ge) {
      Ne(a, ge.getAttribute("data-folder") || "0", ge.getAttribute("data-file") || void 0);
      return;
    }
    const oe = e.closest('[data-action="delete-import"]');
    if (oe) {
      const i = oe.hasAttribute("data-all"), k = i ? void 0 : oe.getAttribute("data-file"), h = i ? w("You are about to delete all files") : w("You are about to delete file %s").replace("%s", k || "");
      v(w("Delete file"), h).then((E) => {
        if (!E) return;
        const Ye = a && a.prefix || "", Qe = i ? "AllFiles" : k;
        fetch(
          `${Ye}/execute/deletefromfolder/${oe.getAttribute("data-folder") || "0"}/${encodeURIComponent(Qe)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": H()
            }
          }
        ).then(
          (Je) => {
            Je.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const De = e.closest('[data-action="edit-schedule"]');
    if (De) {
      o.preventDefault();
      const i = De.closest("[data-schedule-name]");
      i && (i.classList.add("d-none"), i.nextElementSibling && i.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const Le = e.closest('[data-action="close-schedule"]');
    if (Le) {
      o.preventDefault();
      const i = Le.closest("[data-schedule-name]");
      if (!i) return;
      !i.getAttribute("data-schedule-name") && !i.getAttribute("id") ? i.remove() : i.getAttribute("data-schedule-name") && (i.classList.add("d-none"), i.previousElementSibling && i.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const Be = e.closest('[data-action="delete-schedule"]');
    if (Be) {
      o.preventDefault();
      const i = Be.closest("[data-schedule-name]");
      if (!i) return;
      const k = i.getAttribute("data-schedule-name") || "";
      re(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: k }) },
        a
      ).then(
        () => {
          i.previousElementSibling && i.previousElementSibling.remove(), i.remove();
        },
        (h) => {
          if (h && h.status === 401) {
            window.location.reload();
            return;
          }
          g(w("Error"), h && h.detail || String(h && h.message || h), "error");
        }
      );
      return;
    }
    const ye = e.closest('[data-action="add-schedule"]');
    if (ye) {
      o.preventDefault();
      const i = D(ye), k = i && i.querySelector("#scheduledtask_template"), h = ye.closest(".row");
      if (k && h) {
        const E = k.cloneNode(!0);
        E.removeAttribute("id"), h.parentElement.insertBefore(E, h), E.classList.remove("d-none");
      }
      return;
    }
    const _e = e.closest('[data-action="delete-task"]');
    if (_e) {
      o.preventDefault();
      const i = _e.closest(".data-task");
      i && i.remove();
      return;
    }
    const ne = e.closest('[data-action="move-task-down"]') || e.closest('[data-action="move-task-up"]');
    if (ne) {
      o.preventDefault();
      const i = ne.closest(".data-task");
      if (!i) return;
      ne.hasAttribute("data-action") && ne.getAttribute("data-action") === "move-task-down" ? i.nextElementSibling && i.nextElementSibling.after(i) : i.previousElementSibling && i.previousElementSibling.before(i);
      return;
    }
    const be = e.closest('[data-action="add-task"]');
    if (be) {
      o.preventDefault();
      const i = D(be), k = i && i.querySelector("#scheduledtask_tasktemplate"), h = be.closest(".row");
      if (k && h) {
        const E = k.cloneNode(!0);
        E.removeAttribute("id"), h.parentElement.insertBefore(E, h), E.classList.remove("d-none");
      }
      return;
    }
    const ke = e.closest('[data-action="save-schedule"]');
    if (ke) {
      o.preventDefault();
      const i = D(ke);
      i && F(ke, i);
      return;
    }
    const ae = e.closest(".scenariocopy");
    if (ae) {
      o.preventDefault();
      const i = ae.getAttribute("data-source"), k = ae.getAttribute("data-bs-target"), h = Ee(i);
      Ce(h, {
        copy: 1,
        source: i,
        destination: k,
        dumpfile: ae.getAttribute("dumpfile")
      }).then((E) => {
        N("Launched copy task"), E && E.taskid ? O(E.taskid, { verb: "Copy", destination: k, base: h }) : l && l();
      });
      return;
    }
    const $e = e.closest(".scenariorelease");
    if ($e) {
      o.preventDefault();
      const i = $e.getAttribute("data-bs-target"), k = Ee(i);
      Ce(k, {
        release: 1,
        database: i
      }).then((h) => {
        if (h && h.error && h.error !== "Session expired") {
          g(w("Error"), h.error, "error");
          return;
        }
        N("Launched releasing task"), k === (a.prefix || "") ? window.location.href = "/" : (l && l(), We(a, 12));
      });
      return;
    }
    const we = e.closest(".scenariopromote");
    if (we) {
      o.preventDefault();
      const i = we.getAttribute("data-source"), k = we.getAttribute("data-bs-target"), h = Ee(i);
      Ce(h, {
        promote: 1,
        source: i,
        destination: k
      }).then((E) => {
        N("Launched promotion task"), E && E.taskid ? O(E.taskid, { verb: "Promote", destination: k, base: h }) : l && l();
      });
      return;
    }
    const j = e.closest(".scenario_theme");
    if (j) {
      o.preventDefault();
      const i = D(j), k = j.closest("[data-bs-target]"), h = k && k.getAttribute("data-bs-target");
      re(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: h || "",
            theme: j.getAttribute("data-theme") || ""
          })
        },
        a
      ).then(
        () => {
          if (i) {
            const E = i.querySelector(
              `[data-bs-target="${h}"] .dropdown-toggle`
            );
            E && (E.textContent = j.getAttribute("data-theme"));
          }
          a.database === h && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (e.closest("#addScenarioBtn")) {
      o.preventDefault(), He("add", a, l);
      return;
    }
    e.closest("#removeScenarioBtn") && (o.preventDefault(), He("delete", a, l));
  }
  function M(o) {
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
      n && P(n, e.files);
      return;
    }
    if (e.classList && e.classList.contains("scenariolabel")) {
      re(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: e.getAttribute("data-bs-target") || "",
            description: e.value || ""
          })
        },
        a
      ).catch(() => {
      });
      return;
    }
    const t = D(e);
    t && (ft(e, t) || mt(e, t) || ht(e, t) || gt(e, t));
  }
  function K(o) {
    const e = o.target;
    if (!e || e.id !== "emails") return;
    const t = D(e);
    t && t.querySelector("[data-email-file]") && Ue(t);
  }
  function fe(o) {
    const e = o.target;
    !e || e.tagName !== "FORM" || o.defaultPrevented || e.action.includes("/execute/launch/exportworkbook/") || (o.preventDefault(), fetch(e.action, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRFToken": H()
      },
      body: new FormData(e, o.submitter || void 0)
    }).then(async (t) => {
      if (t.status === 401) {
        window.location.reload();
        return;
      }
      if (!t.ok)
        throw new Error(
          await t.text().catch(() => `Request failed (${t.status})`)
        );
      r && r(), l && l();
    }).catch((t) => g(w("Error"), t && t.message || String(t), "error")));
  }
  function me(o) {
    const e = o.target;
    !e || !e.closest || e.closest(".drophere") && o.preventDefault();
  }
  function Z(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    o.preventDefault();
    const n = t.querySelector("#addfiles2import");
    n && n.classList.add("bg-info");
  }
  function ee(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    const n = t.querySelector("#addfiles2import");
    n && n.classList.remove("bg-info");
  }
  function V(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    o.preventDefault(), o.stopPropagation();
    const n = D(t), u = t.querySelector("#addfiles2import");
    u && u.classList.remove("bg-info"), n && o.dataTransfer && o.dataTransfer.files && P(n, o.dataTransfer.files);
  }
  function pe(o) {
    Ve = o && typeof o == "object" ? o : {};
  }
  return {
    dialog: c,
    closeDialog: q,
    onCommandClick: J,
    onCommandChange: M,
    onCommandInput: K,
    onCommandSubmit: fe,
    onGridData: U,
    onCommandDragOver: me,
    onCommandDragEnter: Z,
    onCommandDragLeave: ee,
    onCommandDrop: V,
    setModelDependencies: pe
  };
}
const wt = (s, a) => {
  const r = s.__vccOpts || s;
  for (const [l, c] of a)
    r[l] = c;
  return r;
}, vt = { class: "modal-content" }, St = { class: "modal-header" }, xt = { class: "modal-title" }, Et = {
  key: 0,
  class: "mb-3"
}, Ct = { class: "mb-0" }, qt = {
  key: 1,
  class: "mt-3"
}, At = { class: "modal-footer justify-content-between" }, Dt = {
  key: 0,
  class: "modal-backdrop fade show"
}, Lt = {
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
  setup(s, { emit: a }) {
    const r = s, l = a, c = Ke({
      get: () => r.modelValue,
      set: (q) => l("update:modelValue", q)
    }), g = () => {
      c.value = !1, l("close");
    }, v = (q) => {
      q.target === q.currentTarget && g();
    };
    return (q, A) => (x(), C("div", null, [
      ie(Te, { name: "modal-fade" }, {
        default: qe(() => [
          c.value ? (x(), C("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: v
          }, [
            S("div", {
              class: Pe(["modal-dialog", { "modal-dialog-centered": s.centered }])
            }, [
              S("div", vt, [
                S("div", St, [
                  S("h5", xt, L(s.title), 1),
                  s.closable ? (x(), C("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: g
                  })) : _("", !0)
                ]),
                S("div", {
                  class: "modal-body",
                  style: Ze(s.scrollable ? { maxHeight: "350px", overflow: "auto" } : null)
                }, [
                  s.message ? (x(), C("div", Et, [
                    S("p", Ct, L(s.message), 1)
                  ])) : _("", !0),
                  s.details ? (x(), C("div", qt, L(s.details), 1)) : _("", !0),
                  Ie(q.$slots, "content", {}, void 0, !0)
                ], 4),
                S("div", At, [
                  Ie(q.$slots, "actions", {}, () => [
                    A[0] || (A[0] = S("div", null, null, -1)),
                    S("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: g
                    }, " Close ")
                  ], !0)
                ])
              ])
            ], 2)
          ])) : _("", !0)
        ]),
        _: 3
      }),
      ie(Te, { name: "modal-backdrop-fade" }, {
        default: qe(() => [
          c.value ? (x(), C("div", Dt)) : _("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, Bt = /* @__PURE__ */ wt(Lt, [["__scopeId", "data-v-541d02e5"]]), _t = {
  key: 0,
  class: "text-center mt-5"
}, $t = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Tt = { class: "d-flex justify-content-end mb-1" }, It = {
  class: "row",
  id: "tasks"
}, Rt = { class: "col" }, Ft = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, Mt = { class: "col-12" }, zt = ["data-widget"], Ht = ["onClick"], Nt = { class: "fs-5 me-auto card-title" }, Ot = ["onClick"], Pt = ["data-task", "innerHTML"], Xt = { class: "d-flex gap-2 w-100" }, Vt = {
  __name: "ExecuteView",
  setup(s) {
    const a = Xe(), {
      dialog: r,
      closeDialog: l,
      onCommandClick: c,
      onCommandChange: g,
      onCommandInput: v,
      onCommandSubmit: q,
      onGridData: A,
      onCommandDragOver: O,
      onCommandDragEnter: U,
      onCommandDragLeave: G,
      onCommandDrop: P,
      setModelDependencies: ce
    } = kt({ onDataChanged: Z, onCommandsChanged: K }), { meta: X, loading: W, error: Y, isNotFound: $, reload: Q, origin: de, search: ue } = lt(["grid"]), T = ve({ column1: [], column2: [] }), I = Oe({}), F = ve(!0), J = ve(!1);
    let M = null;
    async function K() {
      try {
        const o = await re("/spa/api/execute/", {}, a);
        T.value = { column1: o.column1 || [], column2: o.column2 || [] }, ce(o.models || {}), J.value = T.value.column1.length === 0 && T.value.column2.length === 0;
        for (const e of ["column1", "column2"])
          for (const t of T.value[e])
            t.name in I || (I[t.name] = !!t.collapsed);
      } catch {
      }
    }
    function fe(o) {
      I[o.name] = !I[o.name];
    }
    function me(o) {
      window.open("/static/doc/" + o);
    }
    function Z() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function ee() {
      V(), M = setInterval(Z, 5e3), F.value = !0;
    }
    function V() {
      M && clearInterval(M), M = null, F.value = !1;
    }
    function pe() {
      F.value ? V() : ee();
    }
    return et(async () => {
      await K(), ee();
    }), tt(V), (o, e) => {
      const t = ot("tooltip");
      return x(), C("div", null, [
        m(W) ? (x(), C("div", _t, [...e[14] || (e[14] = [
          S("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : m($) ? (x(), nt(m(it), { key: 1 })) : m(Y) ? (x(), C("div", $t, [
          at(L(m(w)("Failed to load this report.")) + " ", 1),
          S("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: e[0] || (e[0] = Re((...n) => m(Q) && m(Q)(...n), ["prevent"]))
          }, L(m(w)("Retry")), 1)
        ])) : m(X) ? (x(), C(Se, { key: 3 }, [
          S("div", Tt, [
            Fe((x(), C("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: pe
            }, [
              S("span", {
                class: Pe(["fa", F.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [t, m(z)(m(w)("autorefresh"))]
            ])
          ]),
          ie(m(ct), {
            meta: m(X),
            origin: m(de),
            search: m(ue),
            onGridData: m(A)
          }, null, 8, ["meta", "origin", "search", "onGridData"]),
          S("div", It, [
            S("div", Rt, [
              S("h1", null, L(m(z)(m(w)("launch tasks"))), 1)
            ])
          ]),
          J.value ? (x(), C("div", Ft, [
            S("div", Mt, L(m(w)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (x(), C("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: e[1] || (e[1] = (...n) => m(c) && m(c)(...n)),
            onChange: e[2] || (e[2] = (...n) => m(g) && m(g)(...n)),
            onInput: e[3] || (e[3] = (...n) => m(v) && m(v)(...n)),
            onSubmit: e[4] || (e[4] = (...n) => m(q) && m(q)(...n)),
            onDragover: e[5] || (e[5] = (...n) => m(O) && m(O)(...n)),
            onDragenter: e[6] || (e[6] = (...n) => m(U) && m(U)(...n)),
            onDragleave: e[7] || (e[7] = (...n) => m(G) && m(G)(...n)),
            onDrop: e[8] || (e[8] = (...n) => m(P) && m(P)(...n))
          }, [
            (x(), C(Se, null, Me(["column1", "column2"], (n) => S("div", {
              key: n,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (x(!0), C(Se, null, Me(T.value[n], (u) => (x(), C("div", {
                key: u.name,
                class: "card mb-2 widget",
                "data-widget": u.name
              }, [
                S("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (d) => fe(u)
                }, [
                  S("h5", Nt, L(m(z)(u.title)), 1),
                  u.help_url ? (x(), C("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: Re((d) => me(u.help_url), ["stop"])
                  }, null, 8, Ot)) : _("", !0)
                ], 8, Ht),
                Fe(S("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + u.name,
                  innerHTML: u.html
                }, null, 8, Pt), [
                  [st, !I[u.name]]
                ])
              ], 8, zt))), 128))
            ])), 64))
          ], 32))
        ], 64)) : _("", !0),
        ie(Bt, {
          modelValue: m(r).visible,
          "onUpdate:modelValue": e[12] || (e[12] = (n) => m(r).visible = n),
          title: m(r).title,
          message: m(r).message,
          type: m(r).type,
          closable: "",
          scrollable: !1,
          onClose: e[13] || (e[13] = (n) => m(l)(!1))
        }, {
          actions: qe(() => [
            S("div", Xt, [
              m(r).confirmMode ? (x(), C("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: e[9] || (e[9] = (n) => m(l)(!1))
              }, L(m(z)(m(w)("Cancel"))), 1)) : _("", !0),
              m(r).confirmMode ? (x(), C("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: e[10] || (e[10] = (n) => m(l)(!0))
              }, L(m(z)(m(w)("Confirm"))), 1)) : (x(), C("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: e[11] || (e[11] = (n) => m(l)(!1))
              }, L(m(z)(m(w)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, jt = [
  { path: "/execute/", name: "execute", component: Vt, meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" } }
], Ut = "/spa/api/execute/context/", Yt = { app: "execute", routes: jt, contextPath: Ut };
export {
  Ut as contextPath,
  Yt as default,
  jt as routes
};
