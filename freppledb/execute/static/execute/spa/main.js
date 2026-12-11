import { reactive as Pe, computed as Je, openBlock as E, createElementBlock as A, createVNode as ce, Transition as _e, withCtx as qe, createElementVNode as v, normalizeClass as je, toDisplayString as T, createCommentVNode as _, normalizeStyle as Ze, renderSlot as Ie, provide as et, ref as xe, onMounted as tt, onBeforeUnmount as nt, resolveDirective as ot, unref as g, createBlock as at, createTextVNode as rt, withModifiers as Re, Fragment as Se, withDirectives as Fe, renderList as ze, vShow as st } from "vue";
import { useSpaStore as Ne, getCsrfToken as O, t as k, apiFetch as ie, apiGet as it, apiPost as ve, FormatterCreatorKey as lt, useReportScreen as ct, NotFound as dt, capfirst as H, FreppleGrid as ut } from "@spa";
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
  const l = document.getElementById("weekstart");
  l && (l.value = String(o));
}
function pt(a, o) {
  if (a.classList.contains("chck_all")) {
    const c = a.getAttribute("name"), l = c === "alldata" ? "data" : c === "alladmin" ? "admin" : null;
    return l ? (o.querySelectorAll(`.chck_entity[data-tables="${l}"]`).forEach((p) => {
      p.checked = a.checked;
    }), !0) : !1;
  }
  if (a.classList.contains("chck_entity")) {
    const c = a.getAttribute("data-tables"), l = [
      ...o.querySelectorAll(`.chck_entity[data-tables="${c}"]`)
    ], p = o.querySelector(
      `.chck_all[name="${c === "data" ? "alldata" : "alladmin"}"]`
    );
    return p && (p.checked = l.length > 0 && l.every((b) => b.checked)), !0;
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
  const l = Xe[o] || [];
  if (!l.length) return;
  const p = [
    ...a.querySelectorAll(".empty_entity[data-tables='data']")
  ].filter((b) => l.indexOf(b.value) >= 0);
  p.forEach((b) => {
    b.checked = !0;
  }), p.forEach((b) => Ve(a, b.value, c));
}
function gt(a, o) {
  if (a.classList.contains("empty_all")) {
    const c = a.getAttribute("name"), l = c === "alldata" ? "data" : c === "alladmin" ? "admin" : c === "allhistory" ? "archive" : null;
    return l ? (o.querySelectorAll(`.empty_entity[data-tables="${l}"]`).forEach((p) => {
      p.checked = a.checked;
    }), Me(o), !0) : !1;
  }
  if (a.classList.contains("empty_entity")) {
    const c = a.getAttribute("data-tables"), l = c === "data" ? "alldata" : c === "admin" ? "alladmin" : "allhistory", p = [
      ...o.querySelectorAll(`.empty_entity[data-tables="${c}"]`)
    ], b = o.querySelector(`.empty_all[name="${l}"]`);
    if (b && (b.checked = p.length > 0 && p.every((x) => x.checked)), a.checked && c === "data") {
      const x = a.getAttribute("id") || "";
      Ve(o, x.substring(6));
    }
    return Me(o), !0;
  }
  return !1;
}
const ht = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Ue(a) {
  const c = [...a.querySelectorAll("[data-email-file]")].filter((S) => S.checked).map((S) => S.getAttribute("data-email-file")), l = a.querySelector("#report");
  l && (l.value = c.join(","));
  const p = a.querySelector("#emails"), b = a.querySelector("#emailreport");
  if (!p || !b) return;
  const x = p.value !== "" && ht.test(p.value);
  p.setAttribute(
    "data-bs-title",
    x ? p.dataset.msgEmpty || "" : p.dataset.msgInvalid || ""
  );
  const D = window.bootstrap && window.bootstrap.Tooltip;
  if (D)
    try {
      if (x) {
        const S = D.getInstance(p);
        S && S.hide();
      } else {
        const S = D.getInstance(p);
        S && S.dispose(), D.getOrCreateInstance(p).show();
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
    c.forEach((l) => {
      l.checked = a.checked;
    });
  else if (a.hasAttribute("data-email-file")) {
    const l = o.querySelector("#allcheckboxes");
    l && (l.checked = [...c].every((p) => p.checked));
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
  const l = [...c].filter((x) => x.checked).map((x) => x.getAttribute("data-upload-file")), p = o.querySelector("#upload_report");
  p && (p.value = l.join(","));
  const b = o.querySelector("#uploadreport");
  return b && (b.disabled = l.length === 0), !0;
}
function P(a) {
  const o = document.getElementById("scenariotoast");
  if (!o) return;
  o.style.position = "absolute", o.style.left = "50%", o.style.zIndex = "1";
  const c = o.querySelector("span");
  c && (c.textContent = a);
  const l = window.bootstrap && window.bootstrap.Toast;
  if (l)
    try {
      l.getOrCreateInstance(o, { delay: 5e3 }).show();
    } catch {
    }
}
function Ce(a) {
  return !a || a === "default" ? "" : `/${a}`;
}
function Ge(a, o) {
  const c = new URLSearchParams();
  for (const [l, p] of Object.entries(o))
    p != null && c.append(l, p);
  return fetch(a, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": O()
    },
    body: c
  });
}
async function He(a, o, c) {
  const l = o && o.prefix || "", p = await Ge(
    `${l}/execute/scenario_${a}/`,
    {}
  ).catch(() => null);
  if (p && p.status === 401) {
    window.location.reload();
    return;
  }
  p && p.ok ? (P(`Launched ${a} scenario task`), c && c(), We(o)) : P(`An error occurred while ${a}ing scenario`);
}
const wt = 1800 * 1e3, B = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Set();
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
          "X-CSRFToken": O()
        }
      }
    );
    if (!c.ok) return { httpError: c.status };
    const l = await c.json();
    return l && (l[o] || l[String(o)]) || null;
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
    const l = await c.json();
    if (l && l.taskid) return { taskid: l.taskid };
    if (l && l.message) return { message: l.message };
  } catch {
  }
  return {};
}
function Oe(a, o, c) {
  const l = a && a.prefix || "", p = c === void 0 ? `${l}/execute/downloadfromfolder/${o}/` : `${l}/execute/downloadfromfolder/${o}/${encodeURIComponent(c)}/`;
  window.open(p, "_blank");
}
function xt(a = {}) {
  const o = Ne(), { onDataChanged: c, onCommandsChanged: l } = a, p = Pe({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function b(n, e, t = "error") {
    p.title = n, p.message = e, p.type = t, p.confirmMode = !1, p.resolve = null, p.visible = !0;
  }
  function x(n, e) {
    return new Promise((t) => {
      p.title = n, p.message = e, p.type = "warning", p.confirmMode = !0, p.resolve = t, p.visible = !0;
    });
  }
  function D(n) {
    if (p.visible = !1, p.resolve) {
      const e = p.resolve;
      p.resolve = null, e(!!n);
    }
  }
  async function S(n) {
    try {
      l && await l();
    } catch {
    }
    await le(o);
    for (const e of n)
      e.status === "Done" ? P(
        e.destination ? `${e.verb} finished: ${e.destination}` : `${e.verb} finished`
      ) : b(k("Error"), e.message || `${e.verb} failed`, "error");
  }
  function I(n, e) {
    return n ? (B.set(n, { ...e, launchedAt: Date.now() }), !0) : !1;
  }
  function G(n) {
    if (Ae > 0) {
      Ae -= 1;
      try {
        l && l();
      } catch {
      }
      le(o).catch(() => {
      });
    }
    if (B.size === 0) return;
    const e = Date.now();
    for (const [u, r] of [...B])
      e - r.launchedAt > wt && B.delete(u);
    if (B.size === 0) return;
    const t = n && n.rows || [], s = n && n.lastcompleted || 0, m = [];
    for (const [u, r] of [...B]) {
      const d = t.find((f) => String(f.id) === String(u)), h = d && d.status;
      h === "Done" || h === "Failed" || h === "Canceled" ? m.push({ taskid: u, status: h, message: d.message, ...r }) : !d && s && Number(u) === Number(s) ? m.push({ taskid: u, status: "Done", ...r }) : !d && !se.has(u) && (se.add(u), kt(r.base, u).then(
        (f) => {
          if (se.delete(u), !!B.has(u) && f) {
            if (f.httpError === 401) {
              window.location.reload();
              return;
            }
            if (f.httpError) {
              B.delete(u), l && l(), le(o).catch(() => {
              });
              return;
            }
            (f.status === "Done" || f.status === "Failed" || f.status === "Canceled") && (B.delete(u), S([
              {
                taskid: u,
                status: f.status,
                message: f.message,
                ...r
              }
            ]));
          }
        },
        () => se.delete(u)
      ));
    }
    if (m.length) {
      for (const u of m) B.delete(u.taskid);
      S(m);
    }
  }
  function W() {
    return {
      url: `${o && o.prefix || ""}/execute/launch/importworkbook/`,
      success(e) {
        const t = document.getElementById("uploadResponse");
        t && (t.innerHTML = e, t.getAttribute("data-scrolled") !== "true" && (t.scrollTop = t.scrollHeight - t.clientHeight));
        const s = document.getElementById("cancelbutton");
        s && (s.textContent = k("Close"));
        const m = document.getElementById("importbutton");
        m && (m.style.display = "none");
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
          const s = t.querySelectorAll(".recordcount"), m = s[s.length - 1], u = t.querySelectorAll("[data-cnt]"), r = u[u.length - 1];
          m && r && (m.textContent = k("%s records processed").replace(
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
        const s = document.getElementById("copytoclipboard");
        s && (s.style.display = "");
        const m = document.getElementById("animatedcog");
        m && (m.style.visibility = "hidden");
        const u = document.getElementById("uploadResponse");
        u && (u.scrollTop = u.scrollHeight);
      }
    };
  }
  async function j(n, e) {
    if (!e || !e.length) return;
    const t = n.querySelector("#fileuploadform"), s = n.querySelector("#fileuploadlabel"), m = n.querySelector("#fileuploadmsg1"), u = n.querySelector("#fileuploadmsg2"), r = n.querySelector("#fileuploadmsg3"), d = new FormData(t || void 0);
    if (t) {
      const h = t.querySelector("#fileupload");
      h && h.files && h.files.length && d.delete("fileupload");
    }
    for (const h of e) d.append(h.name, h);
    if (s && s.classList.add("d-none"), e.length === 1 && m) {
      const h = m.querySelector("span");
      h && (h.textContent = k("Uploading file %s").replace("%s", e[0].name)), m.classList.remove("d-none");
    } else if (u) {
      const h = u.querySelector("span");
      h && (h.textContent = k("Uploading %s files").replace("%s", e.length)), u.classList.remove("d-none");
    }
    try {
      const h = o && o.prefix || "", f = await fetch(`${h}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": O() },
        body: d
      });
      if (!f.ok) {
        const C = await f.text().catch(() => "");
        throw new Error(C || `Request failed (${f.status})`);
      }
      window.location.reload();
    } catch (h) {
      if (m && m.classList.add("d-none"), u && u.classList.add("d-none"), r) {
        const f = r.querySelector("span");
        f && (f.innerHTML = h && h.message || ""), r.classList.remove("d-none");
      }
      s && s.classList.remove("d-none");
    }
  }
  function Y(n, e) {
    const t = n.closest(".row"), s = t && t.getAttribute("data-file");
    s && e.querySelectorAll(`[data-file="${CSS.escape(s)}"]`).forEach((m) => m.classList.toggle("d-none"));
  }
  function Q(n) {
    const e = n.querySelector(".add-export-extension"), t = n.querySelector(".add-export-type");
    if (!e || !t) return;
    const s = e.textContent.trim(), m = s === ".json" || s === ".json.gz", u = t.nextElementSibling ? t.nextElementSibling.querySelector('[data-value="report"]') : null, r = u && u.closest("li");
    r && r.classList.toggle("d-none", m), m && t.getAttribute("data-value") === "report" && (t.textContent = "SQL query", t.setAttribute("data-value", "sql"), N(t));
  }
  function N(n) {
    const e = n.getAttribute("data-value"), t = n.closest(".col");
    t && t.querySelectorAll(".optional").forEach((s) => {
      s.classList.toggle(
        "d-none",
        s.getAttribute("data-type") !== e
      );
    });
  }
  function X(n) {
    const e = n.closest(".dropdown"), t = e && e.querySelector(".dropdown-toggle");
    return t ? (t.textContent = n.textContent, t.setAttribute("data-value", n.getAttribute("data-value")), t) : null;
  }
  function $(n, e) {
    const t = n.querySelector(e);
    return t ? t.getAttribute("data-value") : null;
  }
  async function K(n) {
    const e = n.closest(".row");
    if (!e) return;
    const t = e.querySelector(".add-export-name"), s = e.querySelector(".add-export-extension"), m = {
      name: (t ? t.value : "") + (s ? s.textContent : ""),
      type: $(e, ".add-export-type")
    };
    if (e.getAttribute("data-file") !== "adding-a-new-export" && (m.currentname = e.getAttribute("data-file")), m.type === "sql") {
      const u = e.querySelector(".add-export-sql");
      m.sql = u ? u.value : "";
    } else if (m.type === "report") {
      m.report = $(e, ".add-export-report"), m.bucket = $(e, ".add-export-bucket");
      const u = e.querySelector(".add-export-horizon");
      m.horizon = u ? u.value : "", m.horizonbucket = $(e, ".add-export-horizonbucket");
    } else m.type === "customreport" && (m.report = $(e, ".add-export-customreport"));
    try {
      await ve("/execute/exports/", m, o), window.location.reload();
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
      } catch (s) {
        b(
          k("Error"),
          s && s.detail || String(s && s.message || s),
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
        const m = o && o.prefix || "", r = await fetch(
          `${m}/execute/deletefromfolder/${n}/${encodeURIComponent(t ? "AllFiles" : e)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": O()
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
    }, s = [...n.querySelectorAll(".data-task")].flatMap((u) => {
      const r = u.querySelector("[data-field='task-name']"), d = r && r.getAttribute("data-value");
      if (!d) return [];
      const h = u.querySelector("[data-field='task-arguments']"), f = u.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: d,
          arguments: h ? h.value : "",
          abort_on_failure: f ? f.checked : !1
        }
      ];
    }), m = n.querySelector("[data-field='task-timezone']");
    return {
      name: e("[data-field='name']"),
      oldname: n.getAttribute("data-schedule-name") || "",
      email_failure: e("[data-field='email_failure']"),
      email_success: e("[data-field='email_success']"),
      timezone: m ? m.textContent.trim() : "",
      data: {
        starttime: ue(e("[data-field='starttime']")),
        monday: t("[data-field='monday']"),
        tuesday: t("[data-field='tuesday']"),
        wednesday: t("[data-field='wednesday']"),
        thursday: t("[data-field='thursday']"),
        friday: t("[data-field='friday']"),
        saturday: t("[data-field='saturday']"),
        sunday: t("[data-field='sunday']"),
        tasks: s
      }
    };
  }
  async function me(n, e) {
    const t = n.closest("[data-schedule-name]");
    if (!t) return;
    const s = fe(t);
    try {
      const m = await ve(
        "/execute/scheduletasks/",
        s,
        o
      ), u = typeof m == "string" ? m : "";
      if (s.oldname === "") {
        const r = e.querySelector("#scheduledtask_headertemplate");
        if (r) {
          const d = r.cloneNode(!0);
          d.removeAttribute("id"), d.setAttribute("data-schedule-name", s.name);
          const h = d.querySelector("[data-field='name']");
          h && (h.textContent = s.name);
          const f = d.querySelector("[data-field='next-run']");
          f && (f.textContent = u);
          const C = d.querySelector("input[name='schedule']");
          C && (C.value = s.name), t.parentElement.insertBefore(d, t), d.classList.remove("d-none");
        }
      } else {
        const r = t.previousElementSibling;
        if (r) {
          const d = r.querySelector("[data-field='name']");
          d && (d.textContent = s.name);
          const h = r.querySelector("[data-field='next-run']");
          h && (h.textContent = u);
          const f = r.querySelector("input[name='schedule']");
          f && (f.value = s.name), r.setAttribute("data-schedule-name", s.name), r.classList.remove("d-none");
        }
      }
      t.setAttribute("data-schedule-name", s.name), t.classList.add("d-none");
    } catch (m) {
      if (m && m.status === 401) {
        window.location.reload();
        return;
      }
      b(
        k("Error"),
        m && m.detail || String(m && m.message || m),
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
    const s = e.closest("#weekstartul a");
    if (s) {
      const i = s.parentElement, w = i && i.parentElement ? [...i.parentElement.children] : [];
      mt(s.textContent.trim(), w.indexOf(i));
      return;
    }
    const m = e.closest('[data-action="set-dropdown-value"]');
    if (m) {
      n.preventDefault(), X(m);
      return;
    }
    const u = e.closest('[data-action="set-export-type"]');
    if (u) {
      n.preventDefault();
      const i = X(u);
      i && N(i);
      return;
    }
    const r = e.closest(
      '[data-action="set-export-extension"]'
    );
    if (r) {
      n.preventDefault();
      const i = L(r), w = r.closest(".col"), y = w && w.querySelector(".add-export-extension");
      y && (y.textContent = r.getAttribute("data-extension")), w ? Q(w) : i && i.querySelectorAll(".col").forEach(Q);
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
      const i = L(h);
      i && Y(h, i);
      return;
    }
    const f = e.closest('[data-action="save-export"]');
    if (f) {
      n.preventDefault(), L(f) && K(f);
      return;
    }
    const C = e.closest('[data-action="delete-export"]');
    if (C) {
      n.preventDefault(), de(C);
      return;
    }
    const V = e.closest('[data-action="download-export"]');
    if (V) {
      Oe(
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
      const i = ne.hasAttribute("data-all");
      J(
        ne.getAttribute("data-folder") || "1",
        i ? void 0 : ne.getAttribute("data-file")
      );
      return;
    }
    const he = e.closest('[data-action="download-import"]');
    if (he) {
      Oe(
        o,
        he.getAttribute("data-folder") || "0",
        he.getAttribute("data-file") || void 0
      );
      return;
    }
    const oe = e.closest('[data-action="delete-import"]');
    if (oe) {
      const i = oe.hasAttribute("data-all"), w = i ? void 0 : oe.getAttribute("data-file"), y = i ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", w || "");
      x(k("Delete file"), y).then((q) => {
        if (!q) return;
        const Ye = o && o.prefix || "", Qe = i ? "AllFiles" : w;
        fetch(
          `${Ye}/execute/deletefromfolder/${oe.getAttribute("data-folder") || "0"}/${encodeURIComponent(Qe)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": O()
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
      const i = De.closest("[data-schedule-name]");
      i && (i.classList.add("d-none"), i.nextElementSibling && i.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const Le = e.closest('[data-action="close-schedule"]');
    if (Le) {
      n.preventDefault();
      const i = Le.closest("[data-schedule-name]");
      if (!i) return;
      !i.getAttribute("data-schedule-name") && !i.getAttribute("id") ? i.remove() : i.getAttribute("data-schedule-name") && (i.classList.add("d-none"), i.previousElementSibling && i.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const Te = e.closest('[data-action="delete-schedule"]');
    if (Te) {
      n.preventDefault();
      const i = Te.closest("[data-schedule-name]");
      if (!i) return;
      const w = i.getAttribute("data-schedule-name") || "";
      ie(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: w }) },
        o
      ).then(
        () => {
          i.previousElementSibling && i.previousElementSibling.remove(), i.remove();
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
      const i = L(ye), w = i && i.querySelector("#scheduledtask_template"), y = ye.closest(".row");
      if (w && y) {
        const q = w.cloneNode(!0);
        q.removeAttribute("id"), y.parentElement.insertBefore(q, y), q.classList.remove("d-none");
      }
      return;
    }
    const Be = e.closest('[data-action="delete-task"]');
    if (Be) {
      n.preventDefault();
      const i = Be.closest(".data-task");
      i && i.remove();
      return;
    }
    const ae = e.closest('[data-action="move-task-down"]') || e.closest('[data-action="move-task-up"]');
    if (ae) {
      n.preventDefault();
      const i = ae.closest(".data-task");
      if (!i) return;
      ae.hasAttribute("data-action") && ae.getAttribute("data-action") === "move-task-down" ? i.nextElementSibling && i.nextElementSibling.after(i) : i.previousElementSibling && i.previousElementSibling.before(i);
      return;
    }
    const be = e.closest('[data-action="add-task"]');
    if (be) {
      n.preventDefault();
      const i = L(be), w = i && i.querySelector("#scheduledtask_tasktemplate"), y = be.closest(".row");
      if (w && y) {
        const q = w.cloneNode(!0);
        q.removeAttribute("id"), y.parentElement.insertBefore(q, y), q.classList.remove("d-none");
      }
      return;
    }
    const we = e.closest('[data-action="save-schedule"]');
    if (we) {
      n.preventDefault();
      const i = L(we);
      i && me(we, i);
      return;
    }
    const re = e.closest(".scenariocopy");
    if (re) {
      n.preventDefault();
      const i = re.getAttribute("data-source"), w = re.getAttribute("data-bs-target"), y = Ce(i);
      Ee(y, {
        copy: 1,
        source: i,
        destination: w,
        dumpfile: re.getAttribute("dumpfile")
      }).then((q) => {
        P("Launched copy task"), q && q.taskid ? I(q.taskid, { verb: "Copy", destination: w, base: y }) : l && l();
      });
      return;
    }
    const $e = e.closest(".scenariorelease");
    if ($e) {
      n.preventDefault();
      const i = $e.getAttribute("data-bs-target"), w = Ce(i);
      Ee(w, {
        release: 1,
        database: i
      }).then((y) => {
        if (y && y.error && y.error !== "Session expired") {
          b(k("Error"), y.error, "error");
          return;
        }
        P("Launched releasing task"), w === (o.prefix || "") ? window.location.href = "/" : (l && l(), We(o, 12));
      });
      return;
    }
    const ke = e.closest(".scenariopromote");
    if (ke) {
      n.preventDefault();
      const i = ke.getAttribute("data-source"), w = ke.getAttribute("data-bs-target"), y = Ce(i);
      Ee(y, {
        promote: 1,
        source: i,
        destination: w
      }).then((q) => {
        P("Launched promotion task"), q && q.taskid ? I(q.taskid, {
          verb: "Promote",
          destination: w,
          base: y
        }) : l && l();
      });
      return;
    }
    const U = e.closest(".scenario_theme");
    if (U) {
      n.preventDefault();
      const i = L(U), w = U.closest("[data-bs-target]"), y = w && w.getAttribute("data-bs-target");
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
          if (i) {
            const q = i.querySelector(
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
      n.preventDefault(), He("add", o, l);
      return;
    }
    e.closest("#removeScenarioBtn") && (n.preventDefault(), He("delete", o, l));
  }
  function pe(n) {
    const e = n.target;
    if (!e) return;
    if (e.id === "loaddatacb2") {
      const s = document.getElementById("emptyvar");
      s && (s.value = e.checked);
      return;
    }
    if (e.id === "loaddatacb1") {
      const s = document.getElementById("regeneratevar");
      s && (s.value = e.checked);
      return;
    }
    if (e.id === "fileupload") {
      const s = L(e);
      s && j(s, e.files);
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
        "X-CSRFToken": O()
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
      c && c(), l && l();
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
    const s = t.querySelector("#addfiles2import");
    s && s.classList.add("bg-info");
  }
  function ee(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    const s = t.querySelector("#addfiles2import");
    s && s.classList.remove("bg-info");
  }
  function M(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    n.preventDefault(), n.stopPropagation();
    const s = L(t), m = t.querySelector("#addfiles2import");
    m && m.classList.remove("bg-info"), s && n.dataTransfer && n.dataTransfer.files && j(s, n.dataTransfer.files);
  }
  function te(n) {
    Xe = n && typeof n == "object" ? n : {};
  }
  return {
    dialog: p,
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
const St = { class: "modal-content" }, vt = { class: "modal-header" }, Ct = { class: "modal-title" }, Et = {
  key: 0,
  class: "mb-3"
}, qt = { class: "mb-0" }, At = {
  key: 1,
  class: "mt-3"
}, Dt = { class: "modal-footer justify-content-between" }, Lt = {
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
    const c = a, l = o, p = Je({
      get: () => c.modelValue,
      set: (D) => l("update:modelValue", D)
    }), b = () => {
      p.value = !1, l("close");
    }, x = (D) => {
      D.target === D.currentTarget && b();
    };
    return (D, S) => (E(), A("div", null, [
      ce(_e, { name: "modal-fade" }, {
        default: qe(() => [
          p.value ? (E(), A("div", {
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
              v("div", St, [
                v("div", vt, [
                  v("h5", Ct, T(a.title), 1),
                  a.closable ? (E(), A("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: b
                  })) : _("", !0)
                ]),
                v("div", {
                  class: "modal-body",
                  style: Ze(
                    a.scrollable ? { maxHeight: "350px", overflow: "auto" } : null
                  )
                }, [
                  a.message ? (E(), A("div", Et, [
                    v("p", qt, T(a.message), 1)
                  ])) : _("", !0),
                  a.details ? (E(), A("div", At, T(a.details), 1)) : _("", !0),
                  Ie(D.$slots, "content")
                ], 4),
                v("div", Dt, [
                  Ie(D.$slots, "actions", {}, () => [
                    S[0] || (S[0] = v("div", null, null, -1)),
                    v("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: b
                    }, " Close ")
                  ])
                ])
              ])
            ], 2)
          ])) : _("", !0)
        ]),
        _: 3
      }),
      ce(_e, { name: "modal-backdrop-fade" }, {
        default: qe(() => [
          p.value ? (E(), A("div", Lt)) : _("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, Bt = {
  key: 0,
  class: "text-center mt-5"
}, $t = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, _t = { class: "d-flex justify-content-end mb-1" }, It = {
  class: "row",
  id: "tasks"
}, Rt = { class: "col" }, Ft = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, zt = { class: "col-12" }, Mt = ["data-widget"], Ht = ["onClick"], Ot = { class: "fs-5 me-auto card-title" }, Pt = ["onClick"], jt = ["data-task", "innerHTML"], Nt = { class: "d-flex gap-2 w-100" }, Xt = {
  __name: "ExecuteView",
  setup(a) {
    function o(r) {
      return window.gettext ? window.gettext(r) : r;
    }
    function c(r, d, h) {
      const f = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + h.id + ")'>" + o("Cancel") + "</button>";
      return r === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + o("failed") + "</span>" : r === "Waiting" ? o("waiting") + "&nbsp;&nbsp;" + f : r === "Done" ? o("done") : r === "Canceled" ? o("canceled") : h.cancelable === "True" || h.cancelable === !0 ? r + "&nbsp;&nbsp;" + f : r;
    }
    function l(r) {
      window.jQuery.ajax({
        url: r,
        type: "POST",
        error: window.ajaxerror || function() {
        }
      });
    }
    function p(r, d, h) {
      if (typeof r > "u" || r === null) return "";
      const f = h.id, C = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
      return h.name === "backup" ? "<a " + C + ' href="' + window.url_prefix + "/execute/logdownload/" + f + '/">' + o("download") + "</a>&nbsp;<a " + C + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + f + `/')">` + o("Delete") + "</a>" : "<a " + C + ' href="' + window.url_prefix + "/execute/logfrepple/" + f + '/">' + o("view") + "</a>";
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
      return { globals: { status: c, logbutton: p, cancelTask: b, deletebutton: l } };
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
      onCommandDragLeave: $,
      onCommandDrop: K,
      setModelDependencies: de
    } = xt({
      onDataChanged: t,
      onCommandsChanged: te
    }), { meta: J, loading: ue, error: fe, isNotFound: me, reload: Z, origin: pe, search: ge } = ct(["grid"]), R = xe({ column1: [], column2: [] }), F = Pe({}), z = xe(!0), ee = xe(!1);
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
    function s() {
      m(), M = setInterval(t, 5e3), z.value = !0;
    }
    function m() {
      M && clearInterval(M), M = null, z.value = !1;
    }
    function u() {
      z.value ? m() : s();
    }
    return tt(async () => {
      await te(), s();
    }), nt(m), (r, d) => {
      const h = ot("tooltip");
      return E(), A("div", null, [
        g(ue) ? (E(), A("div", Bt, [...d[14] || (d[14] = [
          v("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : g(me) ? (E(), at(g(dt), { key: 1 })) : g(fe) ? (E(), A("div", $t, [
          rt(T(g(k)("Failed to load this report.")) + " ", 1),
          v("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: d[0] || (d[0] = Re((...f) => g(Z) && g(Z)(...f), ["prevent"]))
          }, T(g(k)("Retry")), 1)
        ])) : g(J) ? (E(), A(Se, { key: 3 }, [
          v("div", _t, [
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
              [h, g(H)(g(k)("autorefresh"))]
            ])
          ]),
          ce(g(ut), {
            meta: g(J),
            origin: g(pe),
            search: g(ge),
            onGridData: g(Q)
          }, null, 8, ["meta", "origin", "search", "onGridData"]),
          v("div", It, [
            v("div", Rt, [
              v("h1", null, T(g(H)(g(k)("launch tasks"))), 1)
            ])
          ]),
          ee.value ? (E(), A("div", Ft, [
            v("div", zt, T(g(k)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (E(), A("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: d[1] || (d[1] = (...f) => g(G) && g(G)(...f)),
            onChange: d[2] || (d[2] = (...f) => g(W) && g(W)(...f)),
            onInput: d[3] || (d[3] = (...f) => g(j) && g(j)(...f)),
            onSubmit: d[4] || (d[4] = (...f) => g(Y) && g(Y)(...f)),
            onDragover: d[5] || (d[5] = (...f) => g(N) && g(N)(...f)),
            onDragenter: d[6] || (d[6] = (...f) => g(X) && g(X)(...f)),
            onDragleave: d[7] || (d[7] = (...f) => g($) && g($)(...f)),
            onDrop: d[8] || (d[8] = (...f) => g(K) && g(K)(...f))
          }, [
            (E(), A(Se, null, ze(["column1", "column2"], (f) => v("div", {
              key: f,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (E(!0), A(Se, null, ze(R.value[f], (C) => (E(), A("div", {
                key: C.name,
                class: "card mb-2 widget",
                "data-widget": C.name
              }, [
                v("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (V) => n(C)
                }, [
                  v("h5", Ot, T(g(H)(C.title)), 1),
                  C.help_url ? (E(), A("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: Re((V) => e(C.help_url), ["stop"])
                  }, null, 8, Pt)) : _("", !0)
                ], 8, Ht),
                Fe(v("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + C.name,
                  innerHTML: C.html
                }, null, 8, jt), [
                  [st, !F[C.name]]
                ])
              ], 8, Mt))), 128))
            ])), 64))
          ], 32))
        ], 64)) : _("", !0),
        ce(Tt, {
          modelValue: g(S).visible,
          "onUpdate:modelValue": d[12] || (d[12] = (f) => g(S).visible = f),
          title: g(S).title,
          message: g(S).message,
          type: g(S).type,
          closable: "",
          scrollable: !1,
          onClose: d[13] || (d[13] = (f) => g(I)(!1))
        }, {
          actions: qe(() => [
            v("div", Nt, [
              g(S).confirmMode ? (E(), A("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: d[9] || (d[9] = (f) => g(I)(!1))
              }, T(g(H)(g(k)("Cancel"))), 1)) : _("", !0),
              g(S).confirmMode ? (E(), A("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: d[10] || (d[10] = (f) => g(I)(!0))
              }, T(g(H)(g(k)("Confirm"))), 1)) : (E(), A("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: d[11] || (d[11] = (f) => g(I)(!1))
              }, T(g(H)(g(k)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, Vt = [
  {
    path: "/execute/",
    name: "execute",
    component: Xt,
    meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" }
  }
], Ut = "execute", Gt = 400, Qt = { app: Ut, order: Gt, routes: Vt };
export {
  Ut as app,
  Qt as default,
  Gt as order,
  Vt as routes
};
