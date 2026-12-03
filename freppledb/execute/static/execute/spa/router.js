import { reactive as He, computed as Je, openBlock as E, createElementBlock as A, createVNode as ce, Transition as $e, withCtx as qe, createElementVNode as v, normalizeClass as je, toDisplayString as _, createCommentVNode as $, normalizeStyle as Ze, renderSlot as Ie, provide as et, ref as xe, onMounted as tt, onBeforeUnmount as nt, resolveDirective as ot, unref as g, createBlock as at, createTextVNode as rt, withModifiers as Re, Fragment as Se, withDirectives as Fe, renderList as ze, vShow as st } from "vue";
import { useSpaStore as Ne, getCsrfToken as P, t as k, apiFetch as ie, apiGet as it, apiPost as ve, FormatterCreatorKey as lt, useReportScreen as ct, NotFound as dt, capfirst as O, FreppleGrid as ut } from "@spa";
let Xe = {};
function L(a) {
  return a && a.closest ? a.closest("#commandlist .card") : null;
}
function ft(a) {
  const o = document.querySelector("#entity span");
  o && (o.textContent = a);
  const c = document.getElementById("loaddatafile");
  c && (c.value = a);
}
function mt(a, o) {
  const c = document.querySelector("#weekstart1 span");
  c && (c.textContent = a);
  const s = document.getElementById("weekstart");
  s && (s.value = String(o));
}
function pt(a, o) {
  if (a.classList.contains("chck_all")) {
    const c = a.getAttribute("name"), s = c === "alldata" ? "data" : c === "alladmin" ? "admin" : null;
    return s ? (o.querySelectorAll(`.chck_entity[data-tables="${s}"]`).forEach((f) => {
      f.checked = a.checked;
    }), !0) : !1;
  }
  if (a.classList.contains("chck_entity")) {
    const c = a.getAttribute("data-tables"), s = [
      ...o.querySelectorAll(`.chck_entity[data-tables="${c}"]`)
    ], f = o.querySelector(
      `.chck_all[name="${c === "data" ? "alldata" : "alladmin"}"]`
    );
    return f && (f.checked = s.length > 0 && s.every((b) => b.checked)), !0;
  }
  return !1;
}
function Me(a) {
  const o = a.querySelector("#erase");
  if (!o) return;
  const c = a.querySelector(".empty_entity[data-tables='data']:checked") || a.querySelector(".empty_entity[data-tables='admin']:checked") || a.querySelector(".empty_entity[data-tables='archive']:checked");
  o.disabled = !c;
}
function Ve(a, o, c = /* @__PURE__ */ new Set()) {
  if (c.has(o)) return;
  c.add(o);
  const s = Xe[o] || [];
  if (!s.length) return;
  const f = [
    ...a.querySelectorAll(".empty_entity[data-tables='data']")
  ].filter((b) => s.indexOf(b.value) >= 0);
  f.forEach((b) => {
    b.checked = !0;
  }), f.forEach((b) => Ve(a, b.value, c));
}
function gt(a, o) {
  if (a.classList.contains("empty_all")) {
    const c = a.getAttribute("name"), s = c === "alldata" ? "data" : c === "alladmin" ? "admin" : c === "allhistory" ? "archive" : null;
    return s ? (o.querySelectorAll(`.empty_entity[data-tables="${s}"]`).forEach((f) => {
      f.checked = a.checked;
    }), Me(o), !0) : !1;
  }
  if (a.classList.contains("empty_entity")) {
    const c = a.getAttribute("data-tables"), s = c === "data" ? "alldata" : c === "admin" ? "alladmin" : "allhistory", f = [
      ...o.querySelectorAll(`.empty_entity[data-tables="${c}"]`)
    ], b = o.querySelector(`.empty_all[name="${s}"]`);
    if (b && (b.checked = f.length > 0 && f.every((x) => x.checked)), a.checked && c === "data") {
      const x = a.getAttribute("id") || "";
      Ve(o, x.substring(6));
    }
    return Me(o), !0;
  }
  return !1;
}
const ht = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Ue(a) {
  const c = [...a.querySelectorAll("[data-email-file]")].filter((S) => S.checked).map((S) => S.getAttribute("data-email-file")), s = a.querySelector("#report");
  s && (s.value = c.join(","));
  const f = a.querySelector("#emails"), b = a.querySelector("#emailreport");
  if (!f || !b) return;
  const x = f.value !== "" && ht.test(f.value);
  f.setAttribute(
    "data-bs-title",
    x ? f.dataset.msgEmpty || "" : f.dataset.msgInvalid || ""
  );
  const D = window.bootstrap && window.bootstrap.Tooltip;
  if (D)
    try {
      if (x) {
        const S = D.getInstance(f);
        S && S.hide();
      } else {
        const S = D.getInstance(f);
        S && S.dispose(), D.getOrCreateInstance(f).show();
      }
    } catch {
    }
  b.disabled = !(c.length > 0 && x);
}
function yt(a, o) {
  if (!o.querySelector("#emails")) return !1;
  const c = o.querySelectorAll("[data-email-file]");
  if (!c.length) return !1;
  if (a.id === "allcheckboxes")
    c.forEach((s) => {
      s.checked = a.checked;
    });
  else if (a.hasAttribute("data-email-file")) {
    const s = o.querySelector("#allcheckboxes");
    s && (s.checked = [...c].every((f) => f.checked));
  } else
    return !1;
  return Ue(o), !0;
}
function bt(a, o) {
  if (!o.querySelector("#upload_report")) return !1;
  const c = o.querySelectorAll("[data-upload-file]");
  if (!c.length) return !1;
  if (a.id === "upload_allcheckboxes")
    c.forEach((x) => {
      x.checked = a.checked;
    });
  else if (a.hasAttribute("data-upload-file")) {
    const x = o.querySelector("#upload_allcheckboxes");
    x && (x.checked = [...c].every((D) => D.checked));
  } else
    return !1;
  const s = [...c].filter((x) => x.checked).map((x) => x.getAttribute("data-upload-file")), f = o.querySelector("#upload_report");
  f && (f.value = s.join(","));
  const b = o.querySelector("#uploadreport");
  return b && (b.disabled = s.length === 0), !0;
}
function H(a) {
  const o = document.getElementById("scenariotoast");
  if (!o) return;
  o.style.position = "absolute", o.style.left = "50%", o.style.zIndex = "1";
  const c = o.querySelector("span");
  c && (c.textContent = a);
  const s = window.bootstrap && window.bootstrap.Toast;
  if (s)
    try {
      s.getOrCreateInstance(o, { delay: 5e3 }).show();
    } catch {
    }
}
function Ce(a) {
  return !a || a === "default" ? "" : `/${a}`;
}
function Ge(a, o) {
  const c = new URLSearchParams();
  for (const [s, f] of Object.entries(o))
    f != null && c.append(s, f);
  return fetch(a, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": P()
    },
    body: c
  });
}
async function Oe(a, o, c) {
  const s = o && o.prefix || "", f = await Ge(
    `${s}/execute/scenario_${a}/`,
    {}
  ).catch(() => null);
  if (f && f.status === 401) {
    window.location.reload();
    return;
  }
  f && f.ok ? (H(`Launched ${a} scenario task`), c && c(), We(o)) : H(`An error occurred while ${a}ing scenario`);
}
const wt = 1800 * 1e3, T = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Set();
let Ae = 0;
async function le(a) {
  try {
    const o = await it("/spa/api/bootstrap/", a);
    if (o && o.scenario)
      return a.scenario = o.scenario, !0;
  } catch {
  }
  return !1;
}
function We(a, o = 3) {
  Ae = o, le(a).catch(() => {
  });
}
async function kt(a, o) {
  try {
    const c = await fetch(
      `${a || ""}/execute/api/status/?id=${encodeURIComponent(o)}`,
      {
        method: "GET",
        credentials: "same-origin",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "X-CSRFToken": P()
        }
      }
    );
    if (!c.ok) return { httpError: c.status };
    const s = await c.json();
    return s && (s[o] || s[String(o)]) || null;
  } catch {
    return null;
  }
}
async function Ee(a, o) {
  let c = null;
  try {
    c = await Ge(`${a}/execute/api/scenario_copy/`, o);
  } catch {
    return { error: "Request failed" };
  }
  if (c.status === 401)
    return window.location.reload(), { error: "Session expired" };
  try {
    const s = await c.json();
    if (s && s.taskid) return { taskid: s.taskid };
    if (s && s.message) return { message: s.message };
  } catch {
  }
  return {};
}
function Pe(a, o, c) {
  const s = a && a.prefix || "", f = c === void 0 ? `${s}/execute/downloadfromfolder/${o}/` : `${s}/execute/downloadfromfolder/${o}/${encodeURIComponent(c)}/`;
  window.open(f, "_blank");
}
function xt(a = {}) {
  const o = Ne(), { onDataChanged: c, onCommandsChanged: s } = a, f = He({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function b(n, e, t = "error") {
    f.title = n, f.message = e, f.type = t, f.confirmMode = !1, f.resolve = null, f.visible = !0;
  }
  function x(n, e) {
    return new Promise((t) => {
      f.title = n, f.message = e, f.type = "warning", f.confirmMode = !0, f.resolve = t, f.visible = !0;
    });
  }
  function D(n) {
    if (f.visible = !1, f.resolve) {
      const e = f.resolve;
      f.resolve = null, e(!!n);
    }
  }
  async function S(n) {
    try {
      s && await s();
    } catch {
    }
    await le(o);
    for (const e of n)
      e.status === "Done" ? H(
        e.destination ? `${e.verb} finished: ${e.destination}` : `${e.verb} finished`
      ) : b(k("Error"), e.message || `${e.verb} failed`, "error");
  }
  function I(n, e) {
    return n ? (T.set(n, { ...e, launchedAt: Date.now() }), !0) : !1;
  }
  function G(n) {
    if (Ae > 0) {
      Ae -= 1;
      try {
        s && s();
      } catch {
      }
      le(o).catch(() => {
      });
    }
    if (T.size === 0) return;
    const e = Date.now();
    for (const [u, r] of [...T])
      e - r.launchedAt > wt && T.delete(u);
    if (T.size === 0) return;
    const t = n && n.rows || [], i = n && n.lastcompleted || 0, p = [];
    for (const [u, r] of [...T]) {
      const d = t.find((m) => String(m.id) === String(u)), h = d && d.status;
      h === "Done" || h === "Failed" || h === "Canceled" ? p.push({ taskid: u, status: h, message: d.message, ...r }) : !d && i && Number(u) === Number(i) ? p.push({ taskid: u, status: "Done", ...r }) : !d && !se.has(u) && (se.add(u), kt(r.base, u).then(
        (m) => {
          if (se.delete(u), !!T.has(u) && m) {
            if (m.httpError === 401) {
              window.location.reload();
              return;
            }
            if (m.httpError) {
              T.delete(u), s && s(), le(o).catch(() => {
              });
              return;
            }
            (m.status === "Done" || m.status === "Failed" || m.status === "Canceled") && (T.delete(u), S([
              {
                taskid: u,
                status: m.status,
                message: m.message,
                ...r
              }
            ]));
          }
        },
        () => se.delete(u)
      ));
    }
    if (p.length) {
      for (const u of p) T.delete(u.taskid);
      S(p);
    }
  }
  function W() {
    return {
      url: `${o && o.prefix || ""}/execute/launch/importworkbook/`,
      success(e) {
        const t = document.getElementById("uploadResponse");
        t && (t.innerHTML = e, t.getAttribute("data-scrolled") !== "true" && (t.scrollTop = t.scrollHeight - t.clientHeight));
        const i = document.getElementById("cancelbutton");
        i && (i.textContent = k("Close"));
        const p = document.getElementById("importbutton");
        p && (p.style.display = "none");
        const u = document.getElementById("animatedcog");
        u && (u.style.visibility = "hidden");
        const r = document.getElementById("cancelimportbutton");
        r && (r.style.display = "none");
        const d = document.getElementById("copytoclipboard");
        d && document.queryCommandSupported && document.queryCommandSupported("copy") && (d.style.display = ""), c && c();
      },
      xhrFields: {
        onprogress(e) {
          const t = document.getElementById("uploadResponse");
          if (!t || !e.currentTarget) return;
          t.innerHTML = e.currentTarget.response;
          const i = t.querySelectorAll(".recordcount"), p = i[i.length - 1], u = t.querySelectorAll("[data-cnt]"), r = u[u.length - 1];
          p && r && (p.textContent = k("%s records processed").replace(
            "%s",
            r.getAttribute("data-cnt")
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
        const i = document.getElementById("copytoclipboard");
        i && (i.style.display = "");
        const p = document.getElementById("animatedcog");
        p && (p.style.visibility = "hidden");
        const u = document.getElementById("uploadResponse");
        u && (u.scrollTop = u.scrollHeight);
      }
    };
  }
  async function j(n, e) {
    if (!e || !e.length) return;
    const t = n.querySelector("#fileuploadform"), i = n.querySelector("#fileuploadlabel"), p = n.querySelector("#fileuploadmsg1"), u = n.querySelector("#fileuploadmsg2"), r = n.querySelector("#fileuploadmsg3"), d = new FormData(t || void 0);
    if (t) {
      const h = t.querySelector("#fileupload");
      h && h.files && h.files.length && d.delete("fileupload");
    }
    for (const h of e) d.append(h.name, h);
    if (i && i.classList.add("d-none"), e.length === 1 && p) {
      const h = p.querySelector("span");
      h && (h.textContent = k("Uploading file %s").replace("%s", e[0].name)), p.classList.remove("d-none");
    } else if (u) {
      const h = u.querySelector("span");
      h && (h.textContent = k("Uploading %s files").replace("%s", e.length)), u.classList.remove("d-none");
    }
    try {
      const h = o && o.prefix || "", m = await fetch(`${h}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": P() },
        body: d
      });
      if (!m.ok) {
        const C = await m.text().catch(() => "");
        throw new Error(C || `Request failed (${m.status})`);
      }
      window.location.reload();
    } catch (h) {
      if (p && p.classList.add("d-none"), u && u.classList.add("d-none"), r) {
        const m = r.querySelector("span");
        m && (m.innerHTML = h && h.message || ""), r.classList.remove("d-none");
      }
      i && i.classList.remove("d-none");
    }
  }
  function Y(n, e) {
    const t = n.closest(".row"), i = t && t.getAttribute("data-file");
    i && e.querySelectorAll(`[data-file="${CSS.escape(i)}"]`).forEach((p) => p.classList.toggle("d-none"));
  }
  function Q(n) {
    const e = n.querySelector(".add-export-extension"), t = n.querySelector(".add-export-type");
    if (!e || !t) return;
    const i = e.textContent.trim(), p = i === ".json" || i === ".json.gz", u = t.nextElementSibling ? t.nextElementSibling.querySelector('[data-value="report"]') : null, r = u && u.closest("li");
    r && r.classList.toggle("d-none", p), p && t.getAttribute("data-value") === "report" && (t.textContent = "SQL query", t.setAttribute("data-value", "sql"), N(t));
  }
  function N(n) {
    const e = n.getAttribute("data-value"), t = n.closest(".col");
    t && t.querySelectorAll(".optional").forEach((i) => {
      i.classList.toggle(
        "d-none",
        i.getAttribute("data-type") !== e
      );
    });
  }
  function X(n) {
    const e = n.closest(".dropdown"), t = e && e.querySelector(".dropdown-toggle");
    return t ? (t.textContent = n.textContent, t.setAttribute("data-value", n.getAttribute("data-value")), t) : null;
  }
  function B(n, e) {
    const t = n.querySelector(e);
    return t ? t.getAttribute("data-value") : null;
  }
  async function K(n) {
    const e = n.closest(".row");
    if (!e) return;
    const t = e.querySelector(".add-export-name"), i = e.querySelector(".add-export-extension"), p = {
      name: (t ? t.value : "") + (i ? i.textContent : ""),
      type: B(e, ".add-export-type")
    };
    if (e.getAttribute("data-file") !== "adding-a-new-export" && (p.currentname = e.getAttribute("data-file")), p.type === "sql") {
      const u = e.querySelector(".add-export-sql");
      p.sql = u ? u.value : "";
    } else if (p.type === "report") {
      p.report = B(e, ".add-export-report"), p.bucket = B(e, ".add-export-bucket");
      const u = e.querySelector(".add-export-horizon");
      p.horizon = u ? u.value : "", p.horizonbucket = B(e, ".add-export-horizonbucket");
    } else p.type === "customreport" && (p.report = B(e, ".add-export-customreport"));
    try {
      await ve("/execute/exports/", p, o), window.location.reload();
    } catch (u) {
      b(
        k("Error"),
        u && u.detail || String(u && u.message || u),
        "error"
      );
    }
  }
  async function de(n) {
    const e = n.closest(".row"), t = e && e.getAttribute("data-file");
    if (t)
      try {
        await ve("/execute/exports/", { delete: t }, o), window.location.reload();
      } catch (i) {
        b(
          k("Error"),
          i && i.detail || String(i && i.message || i),
          "error"
        );
      }
  }
  async function J(n, e) {
    const t = e === void 0;
    if (await x(
      k("Delete file"),
      t ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", e)
    ))
      try {
        const p = o && o.prefix || "", r = await fetch(
          `${p}/execute/deletefromfolder/${n}/${encodeURIComponent(t ? "AllFiles" : e)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": P()
            }
          }
        );
        if (r.status === 401) {
          window.location.reload();
          return;
        }
        if (!r.ok) throw new Error(await r.text().catch(() => ""));
        window.location.reload();
      } catch {
      }
  }
  function ue(n) {
    return String(n || "").split(" ").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return t ? Number(t[1]) * 3600 + Number(t[2]) * 60 + Number(t[3] || 0) : -1;
    }).filter((e) => e >= 0 && e < 86400).sort((e, t) => e - t);
  }
  function fe(n) {
    const e = (u) => {
      const r = n.querySelector(u);
      return r ? r.value : "";
    }, t = (u) => {
      const r = n.querySelector(u);
      return r ? r.checked : !1;
    }, i = [...n.querySelectorAll(".data-task")].flatMap((u) => {
      const r = u.querySelector("[data-field='task-name']"), d = r && r.getAttribute("data-value");
      if (!d) return [];
      const h = u.querySelector("[data-field='task-arguments']"), m = u.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: d,
          arguments: h ? h.value : "",
          abort_on_failure: m ? m.checked : !1
        }
      ];
    }), p = n.querySelector("[data-field='task-timezone']");
    return {
      name: e("[data-field='name']"),
      oldname: n.getAttribute("data-schedule-name") || "",
      email_failure: e("[data-field='email_failure']"),
      email_success: e("[data-field='email_success']"),
      timezone: p ? p.textContent.trim() : "",
      data: {
        starttime: ue(e("[data-field='starttime']")),
        monday: t("[data-field='monday']"),
        tuesday: t("[data-field='tuesday']"),
        wednesday: t("[data-field='wednesday']"),
        thursday: t("[data-field='thursday']"),
        friday: t("[data-field='friday']"),
        saturday: t("[data-field='saturday']"),
        sunday: t("[data-field='sunday']"),
        tasks: i
      }
    };
  }
  async function me(n, e) {
    const t = n.closest("[data-schedule-name]");
    if (!t) return;
    const i = fe(t);
    try {
      const p = await ve(
        "/execute/scheduletasks/",
        i,
        o
      ), u = typeof p == "string" ? p : "";
      if (i.oldname === "") {
        const r = e.querySelector("#scheduledtask_headertemplate");
        if (r) {
          const d = r.cloneNode(!0);
          d.removeAttribute("id"), d.setAttribute("data-schedule-name", i.name);
          const h = d.querySelector("[data-field='name']");
          h && (h.textContent = i.name);
          const m = d.querySelector("[data-field='next-run']");
          m && (m.textContent = u);
          const C = d.querySelector("input[name='schedule']");
          C && (C.value = i.name), t.parentElement.insertBefore(d, t), d.classList.remove("d-none");
        }
      } else {
        const r = t.previousElementSibling;
        if (r) {
          const d = r.querySelector("[data-field='name']");
          d && (d.textContent = i.name);
          const h = r.querySelector("[data-field='next-run']");
          h && (h.textContent = u);
          const m = r.querySelector("input[name='schedule']");
          m && (m.value = i.name), r.setAttribute("data-schedule-name", i.name), r.classList.remove("d-none");
        }
      }
      t.setAttribute("data-schedule-name", i.name), t.classList.add("d-none");
    } catch (p) {
      if (p && p.status === 401) {
        window.location.reload();
        return;
      }
      b(
        k("Error"),
        p && p.detail || String(p && p.message || p),
        "error"
      );
    }
  }
  function Z(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest("#entityul a");
    if (t) {
      ft(t.textContent.trim());
      return;
    }
    const i = e.closest("#weekstartul a");
    if (i) {
      const l = i.parentElement, w = l && l.parentElement ? [...l.parentElement.children] : [];
      mt(i.textContent.trim(), w.indexOf(l));
      return;
    }
    const p = e.closest('[data-action="set-dropdown-value"]');
    if (p) {
      n.preventDefault(), X(p);
      return;
    }
    const u = e.closest('[data-action="set-export-type"]');
    if (u) {
      n.preventDefault();
      const l = X(u);
      l && N(l);
      return;
    }
    const r = e.closest(
      '[data-action="set-export-extension"]'
    );
    if (r) {
      n.preventDefault();
      const l = L(r), w = r.closest(".col"), y = w && w.querySelector(".add-export-extension");
      y && (y.textContent = r.getAttribute("data-extension")), w ? Q(w) : l && l.querySelectorAll(".col").forEach(Q);
      return;
    }
    const d = e.closest('[data-action="import-workbook"]');
    if (d) {
      n.preventDefault(), window.import_show && window.import_show(
        d.getAttribute("data-title") || "",
        null,
        !0,
        W()
      );
      return;
    }
    const h = e.closest('[data-action="toggle-export"]');
    if (h) {
      const l = L(h);
      l && Y(h, l);
      return;
    }
    const m = e.closest('[data-action="save-export"]');
    if (m) {
      n.preventDefault(), L(m) && K(m);
      return;
    }
    const C = e.closest('[data-action="delete-export"]');
    if (C) {
      n.preventDefault(), de(C);
      return;
    }
    const V = e.closest('[data-action="download-export"]');
    if (V) {
      Pe(
        o,
        V.getAttribute("data-folder") || "1",
        V.getAttribute("data-file") || void 0
      );
      return;
    }
    const ne = e.closest(
      '[data-action="delete-export-file"]'
    );
    if (ne) {
      const l = ne.hasAttribute("data-all");
      J(
        ne.getAttribute("data-folder") || "1",
        l ? void 0 : ne.getAttribute("data-file")
      );
      return;
    }
    const he = e.closest('[data-action="download-import"]');
    if (he) {
      Pe(
        o,
        he.getAttribute("data-folder") || "0",
        he.getAttribute("data-file") || void 0
      );
      return;
    }
    const oe = e.closest('[data-action="delete-import"]');
    if (oe) {
      const l = oe.hasAttribute("data-all"), w = l ? void 0 : oe.getAttribute("data-file"), y = l ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", w || "");
      x(k("Delete file"), y).then((q) => {
        if (!q) return;
        const Ye = o && o.prefix || "", Qe = l ? "AllFiles" : w;
        fetch(
          `${Ye}/execute/deletefromfolder/${oe.getAttribute("data-folder") || "0"}/${encodeURIComponent(Qe)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": P()
            }
          }
        ).then(
          (Ke) => {
            Ke.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const De = e.closest('[data-action="edit-schedule"]');
    if (De) {
      n.preventDefault();
      const l = De.closest("[data-schedule-name]");
      l && (l.classList.add("d-none"), l.nextElementSibling && l.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const Le = e.closest('[data-action="close-schedule"]');
    if (Le) {
      n.preventDefault();
      const l = Le.closest("[data-schedule-name]");
      if (!l) return;
      !l.getAttribute("data-schedule-name") && !l.getAttribute("id") ? l.remove() : l.getAttribute("data-schedule-name") && (l.classList.add("d-none"), l.previousElementSibling && l.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const _e = e.closest('[data-action="delete-schedule"]');
    if (_e) {
      n.preventDefault();
      const l = _e.closest("[data-schedule-name]");
      if (!l) return;
      const w = l.getAttribute("data-schedule-name") || "";
      ie(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: w }) },
        o
      ).then(
        () => {
          l.previousElementSibling && l.previousElementSibling.remove(), l.remove();
        },
        (y) => {
          if (y && y.status === 401) {
            window.location.reload();
            return;
          }
          b(
            k("Error"),
            y && y.detail || String(y && y.message || y),
            "error"
          );
        }
      );
      return;
    }
    const ye = e.closest('[data-action="add-schedule"]');
    if (ye) {
      n.preventDefault();
      const l = L(ye), w = l && l.querySelector("#scheduledtask_template"), y = ye.closest(".row");
      if (w && y) {
        const q = w.cloneNode(!0);
        q.removeAttribute("id"), y.parentElement.insertBefore(q, y), q.classList.remove("d-none");
      }
      return;
    }
    const Te = e.closest('[data-action="delete-task"]');
    if (Te) {
      n.preventDefault();
      const l = Te.closest(".data-task");
      l && l.remove();
      return;
    }
    const ae = e.closest('[data-action="move-task-down"]') || e.closest('[data-action="move-task-up"]');
    if (ae) {
      n.preventDefault();
      const l = ae.closest(".data-task");
      if (!l) return;
      ae.hasAttribute("data-action") && ae.getAttribute("data-action") === "move-task-down" ? l.nextElementSibling && l.nextElementSibling.after(l) : l.previousElementSibling && l.previousElementSibling.before(l);
      return;
    }
    const be = e.closest('[data-action="add-task"]');
    if (be) {
      n.preventDefault();
      const l = L(be), w = l && l.querySelector("#scheduledtask_tasktemplate"), y = be.closest(".row");
      if (w && y) {
        const q = w.cloneNode(!0);
        q.removeAttribute("id"), y.parentElement.insertBefore(q, y), q.classList.remove("d-none");
      }
      return;
    }
    const we = e.closest('[data-action="save-schedule"]');
    if (we) {
      n.preventDefault();
      const l = L(we);
      l && me(we, l);
      return;
    }
    const re = e.closest(".scenariocopy");
    if (re) {
      n.preventDefault();
      const l = re.getAttribute("data-source"), w = re.getAttribute("data-bs-target"), y = Ce(l);
      Ee(y, {
        copy: 1,
        source: l,
        destination: w,
        dumpfile: re.getAttribute("dumpfile")
      }).then((q) => {
        H("Launched copy task"), q && q.taskid ? I(q.taskid, { verb: "Copy", destination: w, base: y }) : s && s();
      });
      return;
    }
    const Be = e.closest(".scenariorelease");
    if (Be) {
      n.preventDefault();
      const l = Be.getAttribute("data-bs-target"), w = Ce(l);
      Ee(w, {
        release: 1,
        database: l
      }).then((y) => {
        if (y && y.error && y.error !== "Session expired") {
          b(k("Error"), y.error, "error");
          return;
        }
        H("Launched releasing task"), w === (o.prefix || "") ? window.location.href = "/" : (s && s(), We(o, 12));
      });
      return;
    }
    const ke = e.closest(".scenariopromote");
    if (ke) {
      n.preventDefault();
      const l = ke.getAttribute("data-source"), w = ke.getAttribute("data-bs-target"), y = Ce(l);
      Ee(y, {
        promote: 1,
        source: l,
        destination: w
      }).then((q) => {
        H("Launched promotion task"), q && q.taskid ? I(q.taskid, {
          verb: "Promote",
          destination: w,
          base: y
        }) : s && s();
      });
      return;
    }
    const U = e.closest(".scenario_theme");
    if (U) {
      n.preventDefault();
      const l = L(U), w = U.closest("[data-bs-target]"), y = w && w.getAttribute("data-bs-target");
      ie(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: y || "",
            theme: U.getAttribute("data-theme") || ""
          })
        },
        o
      ).then(
        () => {
          if (l) {
            const q = l.querySelector(
              `[data-bs-target="${y}"] .dropdown-toggle`
            );
            q && (q.textContent = U.getAttribute("data-theme"));
          }
          o.database === y && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (e.closest("#addScenarioBtn")) {
      n.preventDefault(), Oe("add", o, s);
      return;
    }
    e.closest("#removeScenarioBtn") && (n.preventDefault(), Oe("delete", o, s));
  }
  function pe(n) {
    const e = n.target;
    if (!e) return;
    if (e.id === "loaddatacb2") {
      const i = document.getElementById("emptyvar");
      i && (i.value = e.checked);
      return;
    }
    if (e.id === "loaddatacb1") {
      const i = document.getElementById("regeneratevar");
      i && (i.value = e.checked);
      return;
    }
    if (e.id === "fileupload") {
      const i = L(e);
      i && j(i, e.files);
      return;
    }
    if (e.classList && e.classList.contains("scenariolabel")) {
      ie(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: e.getAttribute("data-bs-target") || "",
            description: e.value || ""
          })
        },
        o
      ).catch(() => {
      });
      return;
    }
    const t = L(e);
    t && (pt(e, t) || gt(e, t) || yt(e, t) || bt(e, t));
  }
  function ge(n) {
    const e = n.target;
    if (!e || e.id !== "emails") return;
    const t = L(e);
    t && t.querySelector("[data-email-file]") && Ue(t);
  }
  function R(n) {
    const e = n.target;
    !e || e.tagName !== "FORM" || n.defaultPrevented || e.action.includes("/execute/launch/exportworkbook/") || (n.preventDefault(), fetch(e.action, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRFToken": P()
      },
      body: new FormData(e, n.submitter || void 0)
    }).then(async (t) => {
      if (t.status === 401) {
        window.location.reload();
        return;
      }
      if (!t.ok)
        throw new Error(
          await t.text().catch(() => `Request failed (${t.status})`)
        );
      c && c(), s && s();
    }).catch(
      (t) => b(k("Error"), t && t.message || String(t), "error")
    ));
  }
  function F(n) {
    const e = n.target;
    !e || !e.closest || e.closest(".drophere") && n.preventDefault();
  }
  function z(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    n.preventDefault();
    const i = t.querySelector("#addfiles2import");
    i && i.classList.add("bg-info");
  }
  function ee(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    const i = t.querySelector("#addfiles2import");
    i && i.classList.remove("bg-info");
  }
  function M(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    n.preventDefault(), n.stopPropagation();
    const i = L(t), p = t.querySelector("#addfiles2import");
    p && p.classList.remove("bg-info"), i && n.dataTransfer && n.dataTransfer.files && j(i, n.dataTransfer.files);
  }
  function te(n) {
    Xe = n && typeof n == "object" ? n : {};
  }
  return {
    dialog: f,
    closeDialog: D,
    onCommandClick: Z,
    onCommandChange: pe,
    onCommandInput: ge,
    onCommandSubmit: R,
    onGridData: G,
    onCommandDragOver: F,
    onCommandDragEnter: z,
    onCommandDragLeave: ee,
    onCommandDrop: M,
    setModelDependencies: te
  };
}
const St = (a, o) => {
  const c = a.__vccOpts || a;
  for (const [s, f] of o)
    c[s] = f;
  return c;
}, vt = { class: "modal-content" }, Ct = { class: "modal-header" }, Et = { class: "modal-title" }, qt = {
  key: 0,
  class: "mb-3"
}, At = { class: "mb-0" }, Dt = {
  key: 1,
  class: "mt-3"
}, Lt = { class: "modal-footer justify-content-between" }, _t = {
  key: 0,
  class: "modal-backdrop fade show"
}, Tt = {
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
  setup(a, { emit: o }) {
    const c = a, s = o, f = Je({
      get: () => c.modelValue,
      set: (D) => s("update:modelValue", D)
    }), b = () => {
      f.value = !1, s("close");
    }, x = (D) => {
      D.target === D.currentTarget && b();
    };
    return (D, S) => (E(), A("div", null, [
      ce($e, { name: "modal-fade" }, {
        default: qe(() => [
          f.value ? (E(), A("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: x
          }, [
            v("div", {
              class: je(["modal-dialog", { "modal-dialog-centered": a.centered }])
            }, [
              v("div", vt, [
                v("div", Ct, [
                  v("h5", Et, _(a.title), 1),
                  a.closable ? (E(), A("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: b
                  })) : $("", !0)
                ]),
                v("div", {
                  class: "modal-body",
                  style: Ze(
                    a.scrollable ? { maxHeight: "350px", overflow: "auto" } : null
                  )
                }, [
                  a.message ? (E(), A("div", qt, [
                    v("p", At, _(a.message), 1)
                  ])) : $("", !0),
                  a.details ? (E(), A("div", Dt, _(a.details), 1)) : $("", !0),
                  Ie(D.$slots, "content", {}, void 0, !0)
                ], 4),
                v("div", Lt, [
                  Ie(D.$slots, "actions", {}, () => [
                    S[0] || (S[0] = v("div", null, null, -1)),
                    v("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: b
                    }, " Close ")
                  ], !0)
                ])
              ])
            ], 2)
          ])) : $("", !0)
        ]),
        _: 3
      }),
      ce($e, { name: "modal-backdrop-fade" }, {
        default: qe(() => [
          f.value ? (E(), A("div", _t)) : $("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, Bt = /* @__PURE__ */ St(Tt, [["__scopeId", "data-v-c9af307b"]]), $t = {
  key: 0,
  class: "text-center mt-5"
}, It = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Rt = { class: "d-flex justify-content-end mb-1" }, Ft = {
  class: "row",
  id: "tasks"
}, zt = { class: "col" }, Mt = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, Ot = { class: "col-12" }, Pt = ["data-widget"], Ht = ["onClick"], jt = { class: "fs-5 me-auto card-title" }, Nt = ["onClick"], Xt = ["data-task", "innerHTML"], Vt = { class: "d-flex gap-2 w-100" }, Ut = {
  __name: "ExecuteView",
  setup(a) {
    function o(r) {
      return window.gettext ? window.gettext(r) : r;
    }
    function c(r, d, h) {
      const m = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + h.id + ")'>" + o("Cancel") + "</button>";
      return r === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + o("failed") + "</span>" : r === "Waiting" ? o("waiting") + "&nbsp;&nbsp;" + m : r === "Done" ? o("done") : r === "Canceled" ? o("canceled") : h.cancelable === "True" || h.cancelable === !0 ? r + "&nbsp;&nbsp;" + m : r;
    }
    function s(r) {
      window.jQuery.ajax({
        url: r,
        type: "POST",
        error: window.ajaxerror || function() {
        }
      });
    }
    function f(r, d, h) {
      if (typeof r > "u" || r === null) return "";
      const m = h.id, C = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
      return h.name === "backup" ? "<a " + C + ' href="' + window.url_prefix + "/execute/logdownload/" + m + '/">' + o("download") + "</a>&nbsp;<a " + C + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + m + `/')">` + o("Delete") + "</a>" : "<a " + C + ' href="' + window.url_prefix + "/execute/logfrepple/" + m + '/">' + o("view") + "</a>";
    }
    function b(r) {
      const d = window.interpolate ? window.interpolate(o("You are about to cancel task %s"), [r]) : o("You are about to cancel task") + " " + r;
      window.confirm(d) && window.jQuery.ajax({
        url: window.url_prefix + "/execute/cancel/" + r + "/",
        type: "POST",
        success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
        error: (h) => {
          h.status === 401 ? window.location.reload() : window.alert(h.responseText);
        }
      });
    }
    function x() {
      return { globals: { status: c, logbutton: f, cancelTask: b, deletebutton: s } };
    }
    et(lt, x);
    const D = Ne(), {
      dialog: S,
      closeDialog: I,
      onCommandClick: G,
      onCommandChange: W,
      onCommandInput: j,
      onCommandSubmit: Y,
      onGridData: Q,
      onCommandDragOver: N,
      onCommandDragEnter: X,
      onCommandDragLeave: B,
      onCommandDrop: K,
      setModelDependencies: de
    } = xt({
      onDataChanged: t,
      onCommandsChanged: te
    }), { meta: J, loading: ue, error: fe, isNotFound: me, reload: Z, origin: pe, search: ge } = ct(["grid"]), R = xe({ column1: [], column2: [] }), F = He({}), z = xe(!0), ee = xe(!1);
    let M = null;
    async function te() {
      try {
        const r = await ie("/spa/api/execute/", {}, D);
        R.value = {
          column1: r.column1 || [],
          column2: r.column2 || []
        }, de(r.models || {}), ee.value = R.value.column1.length === 0 && R.value.column2.length === 0;
        for (const d of ["column1", "column2"])
          for (const h of R.value[d])
            h.name in F || (F[h.name] = !!h.collapsed);
      } catch {
      }
    }
    function n(r) {
      F[r.name] = !F[r.name];
    }
    function e(r) {
      window.open("/static/doc/" + r);
    }
    function t() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function i() {
      p(), M = setInterval(t, 5e3), z.value = !0;
    }
    function p() {
      M && clearInterval(M), M = null, z.value = !1;
    }
    function u() {
      z.value ? p() : i();
    }
    return tt(async () => {
      await te(), i();
    }), nt(p), (r, d) => {
      const h = ot("tooltip");
      return E(), A("div", null, [
        g(ue) ? (E(), A("div", $t, [...d[14] || (d[14] = [
          v("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : g(me) ? (E(), at(g(dt), { key: 1 })) : g(fe) ? (E(), A("div", It, [
          rt(_(g(k)("Failed to load this report.")) + " ", 1),
          v("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: d[0] || (d[0] = Re((...m) => g(Z) && g(Z)(...m), ["prevent"]))
          }, _(g(k)("Retry")), 1)
        ])) : g(J) ? (E(), A(Se, { key: 3 }, [
          v("div", Rt, [
            Fe((E(), A("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: u
            }, [
              v("span", {
                class: je(["fa", z.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [h, g(O)(g(k)("autorefresh"))]
            ])
          ]),
          ce(g(ut), {
            meta: g(J),
            origin: g(pe),
            search: g(ge),
            onGridData: g(Q)
          }, null, 8, ["meta", "origin", "search", "onGridData"]),
          v("div", Ft, [
            v("div", zt, [
              v("h1", null, _(g(O)(g(k)("launch tasks"))), 1)
            ])
          ]),
          ee.value ? (E(), A("div", Mt, [
            v("div", Ot, _(g(k)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (E(), A("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: d[1] || (d[1] = (...m) => g(G) && g(G)(...m)),
            onChange: d[2] || (d[2] = (...m) => g(W) && g(W)(...m)),
            onInput: d[3] || (d[3] = (...m) => g(j) && g(j)(...m)),
            onSubmit: d[4] || (d[4] = (...m) => g(Y) && g(Y)(...m)),
            onDragover: d[5] || (d[5] = (...m) => g(N) && g(N)(...m)),
            onDragenter: d[6] || (d[6] = (...m) => g(X) && g(X)(...m)),
            onDragleave: d[7] || (d[7] = (...m) => g(B) && g(B)(...m)),
            onDrop: d[8] || (d[8] = (...m) => g(K) && g(K)(...m))
          }, [
            (E(), A(Se, null, ze(["column1", "column2"], (m) => v("div", {
              key: m,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (E(!0), A(Se, null, ze(R.value[m], (C) => (E(), A("div", {
                key: C.name,
                class: "card mb-2 widget",
                "data-widget": C.name
              }, [
                v("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (V) => n(C)
                }, [
                  v("h5", jt, _(g(O)(C.title)), 1),
                  C.help_url ? (E(), A("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: Re((V) => e(C.help_url), ["stop"])
                  }, null, 8, Nt)) : $("", !0)
                ], 8, Ht),
                Fe(v("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + C.name,
                  innerHTML: C.html
                }, null, 8, Xt), [
                  [st, !F[C.name]]
                ])
              ], 8, Pt))), 128))
            ])), 64))
          ], 32))
        ], 64)) : $("", !0),
        ce(Bt, {
          modelValue: g(S).visible,
          "onUpdate:modelValue": d[12] || (d[12] = (m) => g(S).visible = m),
          title: g(S).title,
          message: g(S).message,
          type: g(S).type,
          closable: "",
          scrollable: !1,
          onClose: d[13] || (d[13] = (m) => g(I)(!1))
        }, {
          actions: qe(() => [
            v("div", Vt, [
              g(S).confirmMode ? (E(), A("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: d[9] || (d[9] = (m) => g(I)(!1))
              }, _(g(O)(g(k)("Cancel"))), 1)) : $("", !0),
              g(S).confirmMode ? (E(), A("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: d[10] || (d[10] = (m) => g(I)(!0))
              }, _(g(O)(g(k)("Confirm"))), 1)) : (E(), A("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: d[11] || (d[11] = (m) => g(I)(!1))
              }, _(g(O)(g(k)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, Gt = [
  {
    path: "/execute/",
    name: "execute",
    component: Ut,
    meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" }
  }
], Wt = "/spa/api/execute/context/", Kt = { app: "execute", routes: Gt, contextPath: Wt };
export {
  Wt as contextPath,
  Kt as default,
  Gt as routes
};
