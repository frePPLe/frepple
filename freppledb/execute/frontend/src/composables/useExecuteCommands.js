/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

/*
 * Delegated interactions for the legacy launch-task command bodies.
 *
 * The command cards are server-rendered HTML injected with v-html, so their
 * inline <script> tags never run. This composable handles their interactions
 * with event delegation from #commandlist (ReportManagerView pattern):
 * vanilla DOM only, no jQuery. Confirmations and errors use the shared
 * InfoDialog component instead of the legacy #popup helpers.
 */

import { reactive } from 'vue';
import { apiFetch, apiGet, apiPost, getCsrfToken, useSpaStore } from '@spa';
import { interpolate, ttt } from '@spa/common/vueI18n.js';

let modelDependencies = {};

function closestCard(target) {
  return target && target.closest ? target.closest('#commandlist .card') : null;
}

function fixtureSelected(name) {
  const label = document.querySelector('#entity span');
  if (label) label.textContent = name;
  const hidden = document.getElementById('loaddatafile');
  if (hidden) hidden.value = name;
}

function weekstartSelected(text, index) {
  const label = document.querySelector('#weekstart1 span');
  if (label) label.textContent = text;
  const hidden = document.getElementById('weekstart');
  if (hidden) hidden.value = String(index);
}

function syncExportWorkbook(target, card) {
  if (target.classList.contains('chck_all')) {
    const name = target.getAttribute('name');
    const tables =
      name === 'alldata' ? 'data' : name === 'alladmin' ? 'admin' : null;
    if (!tables) return false;
    card
      .querySelectorAll(`.chck_entity[data-tables="${tables}"]`)
      .forEach((cb) => {
        cb.checked = target.checked;
      });
    return true;
  }
  if (target.classList.contains('chck_entity')) {
    const tables = target.getAttribute('data-tables');
    const entities = [
      ...card.querySelectorAll(`.chck_entity[data-tables="${tables}"]`),
    ];
    const all = card.querySelector(
      `.chck_all[name="${tables === 'data' ? 'alldata' : 'alladmin'}"]`,
    );
    if (all)
      all.checked = entities.length > 0 && entities.every((cb) => cb.checked);
    return true;
  }
  return false;
}

function updateEraseButton(card) {
  const erase = card.querySelector('#erase');
  if (!erase) return;
  const anyChecked =
    card.querySelector(".empty_entity[data-tables='data']:checked") ||
    card.querySelector(".empty_entity[data-tables='admin']:checked") ||
    card.querySelector(".empty_entity[data-tables='archive']:checked");
  erase.disabled = !anyChecked;
}

function checkChildren(card, value, seen = new Set()) {
  if (seen.has(value)) return;
  seen.add(value);
  const children = modelDependencies[value] || [];
  if (!children.length) return;
  const matched = [
    ...card.querySelectorAll(".empty_entity[data-tables='data']"),
  ].filter((cb) => children.indexOf(cb.value) >= 0);
  matched.forEach((cb) => {
    cb.checked = true;
  });
  matched.forEach((cb) => checkChildren(card, cb.value, seen));
}

function syncEmpty(target, card) {
  if (target.classList.contains('empty_all')) {
    const name = target.getAttribute('name');
    const tables =
      name === 'alldata'
        ? 'data'
        : name === 'alladmin'
          ? 'admin'
          : name === 'allhistory'
            ? 'archive'
            : null;
    if (!tables) return false;
    card
      .querySelectorAll(`.empty_entity[data-tables="${tables}"]`)
      .forEach((cb) => {
        cb.checked = target.checked;
      });
    updateEraseButton(card);
    return true;
  }
  if (target.classList.contains('empty_entity')) {
    const tables = target.getAttribute('data-tables');
    const allName =
      tables === 'data'
        ? 'alldata'
        : tables === 'admin'
          ? 'alladmin'
          : 'allhistory';
    const entities = [
      ...card.querySelectorAll(`.empty_entity[data-tables="${tables}"]`),
    ];
    const all = card.querySelector(`.empty_all[name="${allName}"]`);
    if (all)
      all.checked = entities.length > 0 && entities.every((cb) => cb.checked);
    if (target.checked && tables === 'data') {
      const id = target.getAttribute('id') || '';
      checkChildren(card, id.substring(6));
    }
    updateEraseButton(card);
    return true;
  }
  return false;
}

const emailPattern = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;

function validateEmailReport(card) {
  const files = [...card.querySelectorAll('[data-email-file]')];
  const names = files
    .filter((cb) => cb.checked)
    .map((cb) => cb.getAttribute('data-email-file'));
  const hidden = card.querySelector('#report');
  if (hidden) hidden.value = names.join(',');
  const emails = card.querySelector('#emails');
  const button = card.querySelector('#emailreport');
  if (!emails || !button) return;
  const ok = emails.value !== '' && emailPattern.test(emails.value);
  emails.setAttribute(
    'data-bs-title',
    ok ? emails.dataset.msgEmpty || '' : emails.dataset.msgInvalid || '',
  );
  const tooltipApi = window.bootstrap && window.bootstrap.Tooltip;
  if (tooltipApi) {
    try {
      if (!ok) {
        const tt = tooltipApi.getInstance(emails);
        if (tt) tt.dispose();
        tooltipApi.getOrCreateInstance(emails).show();
      } else {
        const tt = tooltipApi.getInstance(emails);
        if (tt) tt.hide();
      }
    } catch {
      /* best effort: the tooltip is a hint, validation is the contract */
    }
  }
  button.disabled = !(names.length > 0 && ok);
}

function syncEmailReport(target, card) {
  if (!card.querySelector('#emails')) return false;
  const files = card.querySelectorAll('[data-email-file]');
  if (!files.length) return false;
  if (target.id === 'allcheckboxes') {
    files.forEach((cb) => {
      cb.checked = target.checked;
    });
  } else if (target.hasAttribute('data-email-file')) {
    const all = card.querySelector('#allcheckboxes');
    if (all) all.checked = [...files].every((cb) => cb.checked);
  } else {
    return false;
  }
  validateEmailReport(card);
  return true;
}

function syncUploadReport(target, card) {
  if (!card.querySelector('#upload_report')) return false;
  const files = card.querySelectorAll('[data-upload-file]');
  if (!files.length) return false;
  if (target.id === 'upload_allcheckboxes') {
    files.forEach((cb) => {
      cb.checked = target.checked;
    });
  } else if (!target.hasAttribute('data-upload-file')) {
    return false;
  } else {
    const all = card.querySelector('#upload_allcheckboxes');
    if (all) all.checked = [...files].every((cb) => cb.checked);
  }
  const names = [...files]
    .filter((cb) => cb.checked)
    .map((cb) => cb.getAttribute('data-upload-file'));
  const hidden = card.querySelector('#upload_report');
  if (hidden) hidden.value = names.join(',');
  const button = card.querySelector('#uploadreport');
  if (button) button.disabled = names.length === 0;
  return true;
}

function showScenarioToast(message) {
  const toast = document.getElementById('scenariotoast');
  if (!toast) return;
  // Positioning is set inline: the toast node is server-rendered HTML and
  // per-app stylesheets are not loaded by the SPA shell, so a <style>
  // block would never apply. Restores the legacy execute.html placement.
  toast.style.position = 'absolute';
  toast.style.left = '50%';
  toast.style.zIndex = '1';
  const span = toast.querySelector('span');
  if (span) span.textContent = message;
  const toastApi = window.bootstrap && window.bootstrap.Toast;
  if (toastApi) {
    try {
      toastApi.getOrCreateInstance(toast, { delay: 5000 }).show();
    } catch {
      /* best effort */
    }
  }
}

function scenarioBase(scenario) {
  return !scenario || scenario === 'default' ? '' : `/${scenario}`;
}

function scenarioPost(path, fields) {
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null) body.append(key, value);
  }
  return fetch(path, {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'X-Requested-With': 'XMLHttpRequest',
      'X-CSRFToken': getCsrfToken(),
    },
    body,
  });
}

async function handleScenarioAction(action, store, onCommandsChanged) {
  const prefix = (store && store.prefix) || '';
  const response = await scenarioPost(
    `${prefix}/execute/scenario_${action}/`,
    {},
  ).catch(() => null);
  if (response && response.status === 401) {
    window.location.reload();
    return;
  }
  if (response && response.ok) {
    showScenarioToast(`Launched ${action} scenario task`);
    if (onCommandsChanged) onCommandsChanged();
    queueScenarioRefresh(store);
  } else {
    showScenarioToast(`An error occurred while ${action}ing scenario`);
  }
}

// Background scenario tasks (copy/promote/release) are tracked here until
// the execute grid — which refreshes on its own 5s cycle and reports each
// load through onGridData — shows them finished. No extra timers.
const scenarioTaskTTL = 30 * 60 * 1000;
const pendingScenarioTasks = new Map();
const statusFetchInFlight = new Set();
let pendingScenarioRefresh = 0;

async function refreshScenarioList(store) {
  try {
    const data = await apiGet('/spa/api/bootstrap/', store);
    if (data && data.scenario) {
      store.scenario = data.scenario;
      return true;
    }
  } catch {
    /* best effort: the next grid cycle retries */
  }
  return false;
}

function queueScenarioRefresh(store, cycles = 3) {
  // The web server can lag behind database changes: retry a few times,
  // driven by the grid's own refresh events (see onGridData).
  pendingScenarioRefresh = cycles;
  refreshScenarioList(store).catch(() => {});
}

async function fetchTaskStatus(base, taskid) {
  // Exact task state from the database the task runs in. Used only when
  // the task's row is missing from the current grid page.
  try {
    const response = await fetch(
      `${base || ''}/execute/api/status/?id=${encodeURIComponent(taskid)}`,
      {
        method: 'GET',
        credentials: 'same-origin',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRFToken': getCsrfToken(),
        },
      },
    );
    if (!response.ok) return { httpError: response.status };
    const data = await response.json();
    return (data && (data[taskid] || data[String(taskid)])) || null;
  } catch {
    return null;
  }
}

async function launchScenarioTask(base, fields) {
  // Same wrapTask work as the launch URL, but the api endpoint answers
  // {"taskid"} instead of a redirect so the grid can track completion.
  let response = null;
  try {
    response = await scenarioPost(`${base}/execute/api/scenario_copy/`, fields);
  } catch {
    return { error: 'Request failed' };
  }
  if (response.status === 401) {
    window.location.reload();
    return { error: 'Session expired' };
  }
  try {
    const data = await response.json();
    if (data && data.taskid) return { taskid: data.taskid };
    if (data && data.message) return { message: data.message };
  } catch {
    /* non-JSON: nothing trackable */
  }
  return {};
}

function downloadFromFolder(store, folder, filename) {
  const prefix = (store && store.prefix) || '';
  const url =
    filename === undefined
      ? `${prefix}/execute/downloadfromfolder/${folder}/`
      : `${prefix}/execute/downloadfromfolder/${folder}/${encodeURIComponent(filename)}/`;
  window.open(url, '_blank');
}

export function useExecuteCommands(options = {}) {
  const store = useSpaStore();
  const { onDataChanged, onCommandsChanged } = options;

  const dialog = reactive({
    visible: false,
    title: '',
    message: '',
    type: 'info',
    confirmMode: false,
    resolve: null,
  });

  function alertDialog(title, message, type = 'error') {
    dialog.title = title;
    dialog.message = message;
    dialog.type = type;
    dialog.confirmMode = false;
    dialog.resolve = null;
    dialog.visible = true;
  }

  function confirmDialog(title, message) {
    return new Promise((resolve) => {
      dialog.title = title;
      dialog.message = message;
      dialog.type = 'warning';
      dialog.confirmMode = true;
      dialog.resolve = resolve;
      dialog.visible = true;
    });
  }

  function closeDialog(confirmed) {
    dialog.visible = false;
    if (dialog.resolve) {
      const resolve = dialog.resolve;
      dialog.resolve = null;
      resolve(!!confirmed);
    }
  }

  async function finalizeScenarioTasks(completed) {
    try {
      if (onCommandsChanged) await onCommandsChanged();
    } catch {
      /* best effort: the toast below still informs the user */
    }
    await refreshScenarioList(store);
    for (const item of completed) {
      if (item.status === 'Done') {
        showScenarioToast(
          item.destination
            ? `${item.verb} finished: ${item.destination}`
            : `${item.verb} finished`,
        );
      } else {
        alertDialog(ttt('Error'), item.message || `${item.verb} failed`, 'error');
      }
    }
  }

  function trackScenarioTask(taskid, meta) {
    if (taskid) {
      pendingScenarioTasks.set(taskid, { ...meta, launchedAt: Date.now() });
      return true;
    }
    return false;
  }

  function onGridData(data) {
    if (pendingScenarioRefresh > 0) {
      // Bounded catch-up for add/delete/release: the web server can lag
      // behind database changes. Refresh both the navbar list and the
      // command cards (status texts live in the card HTML). Consumed by
      // the grid's own refresh events.
      pendingScenarioRefresh -= 1;
      try {
        if (onCommandsChanged) onCommandsChanged();
      } catch {
        /* best effort: the bootstrap refresh below still runs */
      }
      refreshScenarioList(store).catch(() => {});
    }
    if (pendingScenarioTasks.size === 0) return;
    const now = Date.now();
    for (const [taskid, meta] of [...pendingScenarioTasks]) {
      if (now - meta.launchedAt > scenarioTaskTTL)
        pendingScenarioTasks.delete(taskid);
    }
    if (pendingScenarioTasks.size === 0) return;
    const rows = (data && data.rows) || [];
    const lastCompleted = (data && data.lastcompleted) || 0;
    const done = [];
    for (const [taskid, meta] of [...pendingScenarioTasks]) {
      const row = rows.find((r) => String(r.id) === String(taskid));
      const status = row && row.status;
      if (status === 'Done' || status === 'Failed' || status === 'Canceled') {
        done.push({ taskid, status, message: row.message, ...meta });
      } else if (
        !row &&
        lastCompleted &&
        Number(taskid) === Number(lastCompleted)
      ) {
        // This task itself is the newest completed one: certain, even
        // though its row aged off the current grid page.
        done.push({ taskid, status: 'Done', ...meta });
      } else if (!row && !statusFetchInFlight.has(taskid)) {
        // Row not on this page and completion order is inconclusive:
        // ask the task endpoint directly (same DB the task runs in).
        statusFetchInFlight.add(taskid);
        fetchTaskStatus(meta.base, taskid).then(
          (result) => {
            statusFetchInFlight.delete(taskid);
            if (!pendingScenarioTasks.has(taskid)) return;
            if (!result) return;
            if (result.httpError === 401) {
              window.location.reload();
              return;
            }
            if (result.httpError) {
              // Access to the task database is gone (e.g. released
              // scenario): stop tracking, one final refresh for the
              // current database.
              pendingScenarioTasks.delete(taskid);
              if (onCommandsChanged) onCommandsChanged();
              refreshScenarioList(store).catch(() => {});
              return;
            }
            if (
              result.status === 'Done' ||
              result.status === 'Failed' ||
              result.status === 'Canceled'
            ) {
              pendingScenarioTasks.delete(taskid);
              finalizeScenarioTasks([
                {
                  taskid,
                  status: result.status,
                  message: result.message,
                  ...meta,
                },
              ]);
            }
          },
          () => statusFetchInFlight.delete(taskid),
        );
      }
    }
    if (!done.length) return;
    for (const item of done) pendingScenarioTasks.delete(item.taskid);
    finalizeScenarioTasks(done);
  }

  function importWorkbookConfig() {
    const prefix = (store && store.prefix) || '';
    return {
      url: `${prefix}/execute/launch/importworkbook/`,
      success(data) {
        const el = document.getElementById('uploadResponse');
        if (el) {
          el.innerHTML = data;
          if (el.getAttribute('data-scrolled') !== 'true') {
            el.scrollTop = el.scrollHeight - el.clientHeight;
          }
        }
        const cancel = document.getElementById('cancelbutton');
        if (cancel) cancel.textContent = ttt('Close');
        const importButton = document.getElementById('importbutton');
        if (importButton) importButton.style.display = 'none';
        const cog = document.getElementById('animatedcog');
        if (cog) cog.style.visibility = 'hidden';
        const cancelImport = document.getElementById('cancelimportbutton');
        if (cancelImport) cancelImport.style.display = 'none';
        const copy = document.getElementById('copytoclipboard');
        if (
          copy &&
          document.queryCommandSupported &&
          document.queryCommandSupported('copy')
        ) {
          copy.style.display = '';
        }
        if (onDataChanged) onDataChanged();
      },
      xhrFields: {
        onprogress(e) {
          const el = document.getElementById('uploadResponse');
          if (!el || !e.currentTarget) return;
          el.innerHTML = e.currentTarget.response;
          const bars = el.querySelectorAll('.recordcount');
          const progress = bars[bars.length - 1];
          const cnts = el.querySelectorAll('[data-cnt]');
          const last = cnts[cnts.length - 1];
          if (progress && last) {
            progress.textContent = interpolate(
              ttt('%s records processed'),
              [last.getAttribute('data-cnt')],
            );
          }
          if (el.getAttribute('data-scrolled') !== 'true') {
            el.setAttribute('data-scrolled', el.scrollHeight - el.clientHeight);
            el.scrollTop = el.scrollHeight - el.clientHeight;
          }
        },
      },
      error(result) {
        if (result && result.status == 401) {
          window.location.reload();
          return;
        }
        const cancelImport = document.getElementById('cancelimportbutton');
        if (cancelImport) cancelImport.style.display = 'none';
        const copy = document.getElementById('copytoclipboard');
        if (copy) copy.style.display = '';
        const cog = document.getElementById('animatedcog');
        if (cog) cog.style.visibility = 'hidden';
        const el = document.getElementById('uploadResponse');
        if (el) el.scrollTop = el.scrollHeight;
      },
    };
  }

  async function uploadImportFiles(card, files) {
    if (!files || !files.length) return;
    const form = card.querySelector('#fileuploadform');
    const label = card.querySelector('#fileuploadlabel');
    const msg1 = card.querySelector('#fileuploadmsg1');
    const msg2 = card.querySelector('#fileuploadmsg2');
    const msg3 = card.querySelector('#fileuploadmsg3');
    const data = new FormData(form || undefined);
    if (form) {
      const fileInput = form.querySelector('#fileupload');
      if (fileInput && fileInput.files && fileInput.files.length)
        data.delete('fileupload');
    }
    for (const file of files) data.append(file.name, file);
    if (label) label.classList.add('d-none');
    if (files.length === 1 && msg1) {
      const span = msg1.querySelector('span');
      if (span)
        span.textContent = interpolate(ttt('Uploading file %s'), [
          files[0].name,
        ]);
      msg1.classList.remove('d-none');
    } else if (msg2) {
      const span = msg2.querySelector('span');
      if (span)
        span.textContent = interpolate(ttt('Uploading %s files'), [
          files.length,
        ]);
      msg2.classList.remove('d-none');
    }
    try {
      const prefix = (store && store.prefix) || '';
      const response = await fetch(`${prefix}/execute/uploadtofolder/0/`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'X-CSRFToken': getCsrfToken() },
        body: data,
      });
      if (!response.ok) {
        const text = await response.text().catch(() => '');
        throw new Error(text || `Request failed (${response.status})`);
      }
      window.location.reload();
    } catch (e) {
      if (msg1) msg1.classList.add('d-none');
      if (msg2) msg2.classList.add('d-none');
      if (msg3) {
        const span = msg3.querySelector('span');
        if (span) span.innerHTML = (e && e.message) || '';
        msg3.classList.remove('d-none');
      }
      if (label) label.classList.remove('d-none');
    }
  }

  function toggleExportPanel(el, card) {
    const row = el.closest('.row');
    const name = row && row.getAttribute('data-file');
    if (!name) return;
    card
      .querySelectorAll(`[data-file="${CSS.escape(name)}"]`)
      .forEach((panel) => panel.classList.toggle('d-none'));
  }

  function updateExportTypeOptions(col) {
    const extensionBtn = col.querySelector('.add-export-extension');
    const typeBtn = col.querySelector('.add-export-type');
    if (!extensionBtn || !typeBtn) return;
    const extension = extensionBtn.textContent.trim();
    const hideReport = extension === '.json' || extension === '.json.gz';
    const reportItem = typeBtn.nextElementSibling
      ? typeBtn.nextElementSibling.querySelector('[data-value="report"]')
      : null;
    const reportRow = reportItem && reportItem.closest('li');
    if (reportRow) reportRow.classList.toggle('d-none', hideReport);
    if (hideReport && typeBtn.getAttribute('data-value') === 'report') {
      typeBtn.textContent = 'SQL query';
      typeBtn.setAttribute('data-value', 'sql');
      changeExportType(typeBtn);
    }
  }

  function changeExportType(el) {
    const type = el.getAttribute('data-value');
    const col = el.closest('.col');
    if (!col) return;
    col.querySelectorAll('.optional').forEach((panel) => {
      panel.classList.toggle(
        'd-none',
        panel.getAttribute('data-type') !== type,
      );
    });
  }

  function setDropdownValue(item) {
    const dropdown = item.closest('.dropdown');
    const button = dropdown && dropdown.querySelector('.dropdown-toggle');
    if (!button) return null;
    button.textContent = item.textContent;
    button.setAttribute('data-value', item.getAttribute('data-value'));
    return button;
  }

  function getButtonValue(scope, selector) {
    const button = scope.querySelector(selector);
    return button ? button.getAttribute('data-value') : null;
  }

  async function saveExport(el) {
    const myform = el.closest('.row');
    if (!myform) return;
    const nameInput = myform.querySelector('.add-export-name');
    const extensionBtn = myform.querySelector('.add-export-extension');
    const data = {
      name:
        (nameInput ? nameInput.value : '') +
        (extensionBtn ? extensionBtn.textContent : ''),
      type: getButtonValue(myform, '.add-export-type'),
    };
    if (myform.getAttribute('data-file') !== 'adding-a-new-export') {
      data.currentname = myform.getAttribute('data-file');
    }
    if (data.type === 'sql') {
      const sql = myform.querySelector('.add-export-sql');
      data.sql = sql ? sql.value : '';
    } else if (data.type === 'report') {
      data.report = getButtonValue(myform, '.add-export-report');
      data.bucket = getButtonValue(myform, '.add-export-bucket');
      const horizon = myform.querySelector('.add-export-horizon');
      data.horizon = horizon ? horizon.value : '';
      data.horizonbucket = getButtonValue(myform, '.add-export-horizonbucket');
    } else if (data.type === 'customreport') {
      data.report = getButtonValue(myform, '.add-export-customreport');
    }
    try {
      await apiPost('/execute/exports/', data, store);
      window.location.reload();
    } catch (e) {
      alertDialog(
        ttt('Error'),
        (e && e.detail) || String((e && e.message) || e),
        'error',
      );
    }
  }

  async function deleteExportDefinition(el) {
    const row = el.closest('.row');
    const name = row && row.getAttribute('data-file');
    if (!name) return;
    try {
      await apiPost('/execute/exports/', { delete: name }, store);
      window.location.reload();
    } catch (e) {
      alertDialog(
        ttt('Error'),
        (e && e.detail) || String((e && e.message) || e),
        'error',
      );
    }
  }

  async function deleteExportFile(folder, filename) {
    const all = filename === undefined;
    const confirmed = await confirmDialog(
      ttt('Delete file'),
      all
        ? ttt('You are about to delete all files')
        : interpolate(ttt('You are about to delete file %s'), [filename]),
    );
    if (!confirmed) return;
    try {
      const prefix = (store && store.prefix) || '';
      const target = all ? 'AllFiles' : filename;
      const response = await fetch(
        `${prefix}/execute/deletefromfolder/${folder}/${encodeURIComponent(target)}/`,
        {
          method: 'DELETE',
          credentials: 'same-origin',
          headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-CSRFToken': getCsrfToken(),
          },
        },
      );
      if (response.status === 401) {
        window.location.reload();
        return;
      }
      if (!response.ok) throw new Error(await response.text().catch(() => ''));
      window.location.reload();
    } catch {
      /* the page keeps its state; the files are untouched */
    }
  }

  function parseStartTimes(value) {
    return String(value || '')
      .split(' ')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const match = part.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
        if (!match) return -1;
        return (
          Number(match[1]) * 3600 +
          Number(match[2]) * 60 +
          Number(match[3] || 0)
        );
      })
      .filter((seconds) => seconds >= 0 && seconds < 86400)
      .sort((a, b) => a - b);
  }

  function collectScheduleData(form) {
    const valueOf = (selector) => {
      const el = form.querySelector(selector);
      return el ? el.value : '';
    };
    const checkedOf = (selector) => {
      const el = form.querySelector(selector);
      return el ? el.checked : false;
    };
    const tasks = [...form.querySelectorAll('.data-task')].flatMap((row) => {
      const nameEl = row.querySelector("[data-field='task-name']");
      const name = nameEl && nameEl.getAttribute('data-value');
      if (!name) return [];
      const argsEl = row.querySelector("[data-field='task-arguments']");
      const abortEl = row.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name,
          arguments: argsEl ? argsEl.value : '',
          abort_on_failure: abortEl ? abortEl.checked : false,
        },
      ];
    });
    const timezoneEl = form.querySelector("[data-field='task-timezone']");
    return {
      name: valueOf("[data-field='name']"),
      oldname: form.getAttribute('data-schedule-name') || '',
      email_failure: valueOf("[data-field='email_failure']"),
      email_success: valueOf("[data-field='email_success']"),
      timezone: timezoneEl ? timezoneEl.textContent.trim() : '',
      data: {
        starttime: parseStartTimes(valueOf("[data-field='starttime']")),
        monday: checkedOf("[data-field='monday']"),
        tuesday: checkedOf("[data-field='tuesday']"),
        wednesday: checkedOf("[data-field='wednesday']"),
        thursday: checkedOf("[data-field='thursday']"),
        friday: checkedOf("[data-field='friday']"),
        saturday: checkedOf("[data-field='saturday']"),
        sunday: checkedOf("[data-field='sunday']"),
        tasks,
      },
    };
  }

  async function saveScheduledTask(el, card) {
    const form = el.closest('[data-schedule-name]');
    if (!form) return;
    const payload = collectScheduleData(form);
    try {
      const nextRunResponse = await apiPost(
        '/execute/scheduletasks/',
        payload,
        store,
      );
      const nextRun =
        typeof nextRunResponse === 'string' ? nextRunResponse : '';
      if (payload.oldname === '') {
        // New schedule: its summary row is created only now, after a
        // positive response. Never touch previousElementSibling here: for
        // an add-flow form it is an unrelated (hidden) panel, not a header.
        const template = card.querySelector('#scheduledtask_headertemplate');
        if (template) {
          const newrow = template.cloneNode(true);
          newrow.removeAttribute('id');
          newrow.setAttribute('data-schedule-name', payload.name);
          const nameEl = newrow.querySelector("[data-field='name']");
          if (nameEl) nameEl.textContent = payload.name;
          const nextEl = newrow.querySelector("[data-field='next-run']");
          if (nextEl) nextEl.textContent = nextRun;
          const scheduleInput = newrow.querySelector("input[name='schedule']");
          if (scheduleInput) scheduleInput.value = payload.name;
          form.parentElement.insertBefore(newrow, form);
          newrow.classList.remove('d-none');
        }
      } else {
        const header = form.previousElementSibling;
        if (header) {
          const nameEl = header.querySelector("[data-field='name']");
          if (nameEl) nameEl.textContent = payload.name;
          const nextEl = header.querySelector("[data-field='next-run']");
          if (nextEl) nextEl.textContent = nextRun;
          const scheduleInput = header.querySelector("input[name='schedule']");
          if (scheduleInput) scheduleInput.value = payload.name;
          header.setAttribute('data-schedule-name', payload.name);
          header.classList.remove('d-none');
        }
      }
      form.setAttribute('data-schedule-name', payload.name);
      form.classList.add('d-none');
    } catch (e) {
      if (e && e.status === 401) {
        window.location.reload();
        return;
      }
      alertDialog(
        ttt('Error'),
        (e && e.detail) || String((e && e.message) || e),
        'error',
      );
    }
  }

  function onCommandClick(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    const fixtureLink = target.closest('#entityul a');
    if (fixtureLink) {
      fixtureSelected(fixtureLink.textContent.trim());
      return;
    }
    const weekLink = target.closest('#weekstartul a');
    if (weekLink) {
      const li = weekLink.parentElement;
      const siblings =
        li && li.parentElement ? [...li.parentElement.children] : [];
      weekstartSelected(weekLink.textContent.trim(), siblings.indexOf(li));
      return;
    }
    const dropdownItem = target.closest('[data-action="set-dropdown-value"]');
    if (dropdownItem) {
      event.preventDefault();
      setDropdownValue(dropdownItem);
      return;
    }
    const exportTypeItem = target.closest('[data-action="set-export-type"]');
    if (exportTypeItem) {
      event.preventDefault();
      const button = setDropdownValue(exportTypeItem);
      if (button) changeExportType(button);
      return;
    }
    const exportExtensionItem = target.closest(
      '[data-action="set-export-extension"]',
    );
    if (exportExtensionItem) {
      event.preventDefault();
      const card = closestCard(exportExtensionItem);
      const col = exportExtensionItem.closest('.col');
      const extensionBtn = col && col.querySelector('.add-export-extension');
      if (extensionBtn) {
        extensionBtn.textContent =
          exportExtensionItem.getAttribute('data-extension');
      }
      if (col) updateExportTypeOptions(col);
      else if (card) {
        card.querySelectorAll('.col').forEach(updateExportTypeOptions);
      }
      return;
    }
    const importButton = target.closest('[data-action="import-workbook"]');
    if (importButton) {
      event.preventDefault();
      if (window.import_show) {
        window.import_show(
          importButton.getAttribute('data-title') || '',
          null,
          true,
          importWorkbookConfig(),
        );
      }
      return;
    }
    const toggleExport = target.closest('[data-action="toggle-export"]');
    if (toggleExport) {
      const card = closestCard(toggleExport);
      if (card) toggleExportPanel(toggleExport, card);
      return;
    }
    const saveExportBtn = target.closest('[data-action="save-export"]');
    if (saveExportBtn) {
      event.preventDefault();
      if (closestCard(saveExportBtn)) saveExport(saveExportBtn);
      return;
    }
    const deleteExportBtn = target.closest('[data-action="delete-export"]');
    if (deleteExportBtn) {
      event.preventDefault();
      deleteExportDefinition(deleteExportBtn);
      return;
    }
    const downloadExportBtn = target.closest('[data-action="download-export"]');
    if (downloadExportBtn) {
      downloadFromFolder(
        store,
        downloadExportBtn.getAttribute('data-folder') || '1',
        downloadExportBtn.getAttribute('data-file') || undefined,
      );
      return;
    }
    const deleteExportFileBtn = target.closest(
      '[data-action="delete-export-file"]',
    );
    if (deleteExportFileBtn) {
      const all = deleteExportFileBtn.hasAttribute('data-all');
      deleteExportFile(
        deleteExportFileBtn.getAttribute('data-folder') || '1',
        all ? undefined : deleteExportFileBtn.getAttribute('data-file'),
      );
      return;
    }
    const downloadImportBtn = target.closest('[data-action="download-import"]');
    if (downloadImportBtn) {
      downloadFromFolder(
        store,
        downloadImportBtn.getAttribute('data-folder') || '0',
        downloadImportBtn.getAttribute('data-file') || undefined,
      );
      return;
    }
    const deleteImportBtn = target.closest('[data-action="delete-import"]');
    if (deleteImportBtn) {
      const all = deleteImportBtn.hasAttribute('data-all');
      const filename = all
        ? undefined
        : deleteImportBtn.getAttribute('data-file');
      const message = all
        ? ttt('You are about to delete all files')
        : interpolate(ttt('You are about to delete file %s'), [
            filename || '',
          ]);
      confirmDialog(ttt('Delete file'), message).then((confirmed) => {
        if (!confirmed) return;
        const prefix = (store && store.prefix) || '';
        const target_ = all ? 'AllFiles' : filename;
        fetch(
          `${prefix}/execute/deletefromfolder/${deleteImportBtn.getAttribute('data-folder') || '0'}/${encodeURIComponent(target_)}/`,
          {
            method: 'DELETE',
            credentials: 'same-origin',
            headers: {
              'X-Requested-With': 'XMLHttpRequest',
              'X-CSRFToken': getCsrfToken(),
            },
          },
        ).then(
          (response) => {
            if (response.status === 401) window.location.reload();
            else window.location.reload();
          },
          () => {},
        );
      });
      return;
    }
    const editScheduleBtn = target.closest('[data-action="edit-schedule"]');
    if (editScheduleBtn) {
      event.preventDefault();
      const header = editScheduleBtn.closest('[data-schedule-name]');
      if (header) {
        header.classList.add('d-none');
        if (header.nextElementSibling)
          header.nextElementSibling.classList.remove('d-none');
      }
      return;
    }
    const closeScheduleBtn = target.closest('[data-action="close-schedule"]');
    if (closeScheduleBtn) {
      event.preventDefault();
      const form = closeScheduleBtn.closest('[data-schedule-name]');
      if (!form) return;
      if (
        !form.getAttribute('data-schedule-name') &&
        !form.getAttribute('id')
      ) {
        // Unsaved add-flow form: remove it without a trace, no backend call.
        form.remove();
      } else if (form.getAttribute('data-schedule-name')) {
        form.classList.add('d-none');
        if (form.previousElementSibling) {
          form.previousElementSibling.classList.remove('d-none');
        }
      }
      return;
    }
    const deleteScheduleBtn = target.closest('[data-action="delete-schedule"]');
    if (deleteScheduleBtn) {
      event.preventDefault();
      const form = deleteScheduleBtn.closest('[data-schedule-name]');
      if (!form) return;
      const name = form.getAttribute('data-schedule-name') || '';
      apiFetch(
        '/execute/scheduletasks/',
        { method: 'DELETE', body: JSON.stringify({ name }) },
        store,
      ).then(
        () => {
          if (form.previousElementSibling) form.previousElementSibling.remove();
          form.remove();
        },
        (e) => {
          if (e && e.status === 401) {
            window.location.reload();
            return;
          }
          alertDialog(
            ttt('Error'),
            (e && e.detail) || String((e && e.message) || e),
            'error',
          );
        },
      );
      return;
    }
    const addScheduleBtn = target.closest('[data-action="add-schedule"]');
    if (addScheduleBtn) {
      event.preventDefault();
      const card = closestCard(addScheduleBtn);
      const template = card && card.querySelector('#scheduledtask_template');
      const row = addScheduleBtn.closest('.row');
      if (template && row) {
        const clone = template.cloneNode(true);
        clone.removeAttribute('id');
        row.parentElement.insertBefore(clone, row);
        clone.classList.remove('d-none');
      }
      return;
    }
    const deleteTaskBtn = target.closest('[data-action="delete-task"]');
    if (deleteTaskBtn) {
      event.preventDefault();
      const row = deleteTaskBtn.closest('.data-task');
      if (row) row.remove();
      return;
    }
    const moveTaskBtn =
      target.closest('[data-action="move-task-down"]') ||
      target.closest('[data-action="move-task-up"]');
    if (moveTaskBtn) {
      event.preventDefault();
      const row = moveTaskBtn.closest('.data-task');
      if (!row) return;
      if (
        moveTaskBtn.hasAttribute('data-action') &&
        moveTaskBtn.getAttribute('data-action') === 'move-task-down'
      ) {
        if (row.nextElementSibling) row.nextElementSibling.after(row);
      } else if (row.previousElementSibling) {
        row.previousElementSibling.before(row);
      }
      return;
    }
    const addTaskBtn = target.closest('[data-action="add-task"]');
    if (addTaskBtn) {
      event.preventDefault();
      const card = closestCard(addTaskBtn);
      const template =
        card && card.querySelector('#scheduledtask_tasktemplate');
      const row = addTaskBtn.closest('.row');
      if (template && row) {
        const clone = template.cloneNode(true);
        clone.removeAttribute('id');
        row.parentElement.insertBefore(clone, row);
        clone.classList.remove('d-none');
      }
      return;
    }
    const saveScheduleBtn = target.closest('[data-action="save-schedule"]');
    if (saveScheduleBtn) {
      event.preventDefault();
      const card = closestCard(saveScheduleBtn);
      if (card) saveScheduledTask(saveScheduleBtn, card);
      return;
    }
    const copyLink = target.closest('.scenariocopy');
    if (copyLink) {
      event.preventDefault();
      const source = copyLink.getAttribute('data-source');
      const destination = copyLink.getAttribute('data-bs-target');
      const base = scenarioBase(source);
      launchScenarioTask(base, {
        copy: 1,
        source,
        destination,
        dumpfile: copyLink.getAttribute('dumpfile'),
      }).then((result) => {
        showScenarioToast('Launched copy task');
        if (result && result.taskid) {
          trackScenarioTask(result.taskid, { verb: 'Copy', destination, base });
        } else if (onCommandsChanged) {
          onCommandsChanged();
        }
      });
      return;
    }
    const releaseLink = target.closest('.scenariorelease');
    if (releaseLink) {
      event.preventDefault();
      const released = releaseLink.getAttribute('data-bs-target');
      const targetBase = scenarioBase(released);
      // A release frees the scenario and revokes access to its database
      // (including the task row itself), so the task cannot be polled for
      // completion: refresh on a bounded schedule instead.
      launchScenarioTask(targetBase, {
        release: 1,
        database: released,
      }).then((result) => {
        if (result && result.error && result.error !== 'Session expired') {
          alertDialog(ttt('Error'), result.error, 'error');
          return;
        }
        showScenarioToast('Launched releasing task');
        if (targetBase === (store.prefix || '')) {
          window.location.href = '/';
        } else {
          if (onCommandsChanged) onCommandsChanged();
          queueScenarioRefresh(store, 12);
        }
      });
      return;
    }
    const promoteLink = target.closest('.scenariopromote');
    if (promoteLink) {
      event.preventDefault();
      const source = promoteLink.getAttribute('data-source');
      const destination = promoteLink.getAttribute('data-bs-target');
      const base = scenarioBase(source);
      launchScenarioTask(base, {
        promote: 1,
        source,
        destination,
      }).then((result) => {
        showScenarioToast('Launched promotion task');
        if (result && result.taskid) {
          trackScenarioTask(result.taskid, {
            verb: 'Promote',
            destination,
            base,
          });
        } else if (onCommandsChanged) {
          onCommandsChanged();
        }
      });
      return;
    }
    const themeLink = target.closest('.scenario_theme');
    if (themeLink) {
      event.preventDefault();
      const card = closestCard(themeLink);
      const scenario = themeLink.closest('[data-bs-target]');
      const scenarioName = scenario && scenario.getAttribute('data-bs-target');
      apiFetch(
        '/execute/launch/scenario_copy/',
        {
          method: 'POST',
          body: new URLSearchParams({
            scenario: scenarioName || '',
            theme: themeLink.getAttribute('data-theme') || '',
          }),
        },
        store,
      ).then(
        () => {
          if (card) {
            const button = card.querySelector(
              `[data-bs-target="${scenarioName}"] .dropdown-toggle`,
            );
            if (button)
              button.textContent = themeLink.getAttribute('data-theme');
          }
          if (store.database === scenarioName) window.location.reload();
        },
        () => {},
      );
      return;
    }
    if (target.closest('#addScenarioBtn')) {
      event.preventDefault();
      handleScenarioAction('add', store, onCommandsChanged);
      return;
    }
    if (target.closest('#removeScenarioBtn')) {
      event.preventDefault();
      handleScenarioAction('delete', store, onCommandsChanged);
    }
  }

  function onCommandChange(event) {
    const target = event.target;
    if (!target) return;
    if (target.id === 'loaddatacb2') {
      const hidden = document.getElementById('emptyvar');
      if (hidden) hidden.value = target.checked;
      return;
    }
    if (target.id === 'loaddatacb1') {
      const hidden = document.getElementById('regeneratevar');
      if (hidden) hidden.value = target.checked;
      return;
    }
    if (target.id === 'fileupload') {
      const card = closestCard(target);
      if (card) uploadImportFiles(card, target.files);
      return;
    }
    if (target.classList && target.classList.contains('scenariolabel')) {
      apiFetch(
        '/execute/launch/scenario_copy/',
        {
          method: 'POST',
          body: new URLSearchParams({
            update: 1,
            scenario: target.getAttribute('data-bs-target') || '',
            description: target.value || '',
          }),
        },
        store,
      ).catch(() => {});
      return;
    }
    const card = closestCard(target);
    if (!card) return;
    if (syncExportWorkbook(target, card)) return;
    if (syncEmpty(target, card)) return;
    if (syncEmailReport(target, card)) return;
    syncUploadReport(target, card);
  }

  function onCommandInput(event) {
    const target = event.target;
    if (!target || target.id !== 'emails') return;
    const card = closestCard(target);
    if (card && card.querySelector('[data-email-file]'))
      validateEmailReport(card);
  }

  function onCommandSubmit(event) {
    const form = event.target;
    if (!form || form.tagName !== 'FORM') return;
    // Inline onsubmit guards (e.g. the empty-dataset check) already vetoed.
    if (event.defaultPrevented) return;
    // The workbook export returns a spreadsheet file: only a native submit
    // triggers the browser download.
    if (form.action.includes('/execute/launch/exportworkbook/')) return;
    event.preventDefault();
    fetch(form.action, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-CSRFToken': getCsrfToken(),
      },
      body: new FormData(form, event.submitter || undefined),
    })
      .then(async (response) => {
        if (response.status === 401) {
          window.location.reload();
          return;
        }
        if (!response.ok) {
          throw new Error(
            await response
              .text()
              .catch(() => `Request failed (${response.status})`),
          );
        }
        if (onDataChanged) onDataChanged();
        if (onCommandsChanged) onCommandsChanged();
      })
      .catch((e) =>
        alertDialog(ttt('Error'), (e && e.message) || String(e), 'error'),
      );
  }

  function onCommandDragOver(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    if (target.closest('.drophere')) event.preventDefault();
  }

  function onCommandDragEnter(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    const zone = target.closest('.drophere');
    if (!zone) return;
    event.preventDefault();
    const highlight = zone.querySelector('#addfiles2import');
    if (highlight) highlight.classList.add('bg-info');
  }

  function onCommandDragLeave(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    const zone = target.closest('.drophere');
    if (!zone) return;
    const highlight = zone.querySelector('#addfiles2import');
    if (highlight) highlight.classList.remove('bg-info');
  }

  function onCommandDrop(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    const zone = target.closest('.drophere');
    if (!zone) return;
    event.preventDefault();
    event.stopPropagation();
    const card = closestCard(zone);
    const highlight = zone.querySelector('#addfiles2import');
    if (highlight) highlight.classList.remove('bg-info');
    if (card && event.dataTransfer && event.dataTransfer.files) {
      uploadImportFiles(card, event.dataTransfer.files);
    }
  }

  function setModelDependencies(deps) {
    modelDependencies = deps && typeof deps === 'object' ? deps : {};
  }

  return {
    dialog,
    closeDialog,
    onCommandClick,
    onCommandChange,
    onCommandInput,
    onCommandSubmit,
    onGridData,
    onCommandDragOver,
    onCommandDragEnter,
    onCommandDragLeave,
    onCommandDrop,
    setModelDependencies,
  };
}
