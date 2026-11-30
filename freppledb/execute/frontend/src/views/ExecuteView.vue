<!--
  Copyright (C) 2026 by frePPLe bv

  Permission is hereby granted, free of charge, to any person obtaining
  a copy of this software and associated documentation files (the
  "Software"), to deal in the Software without restriction, including
  without limitation the rights to use, copy, modify, merge, publish,
  distribute, sublicense, and/or sell copies of the Software, and to
  permit persons to whom the Software is furnished to do so, subject to
  the following conditions:

  The above copyright notice and this permission notice shall be
  included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
  EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
  LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
  OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
  WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
-->

<template>
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <not-found v-else-if="isNotFound" />
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ t('Failed to load this report.') }}
      <a
        href=""
        class="text-decoration-underline ms-2"
        @click.prevent="reload"
        >{{ t('Retry') }}</a
      >
    </div>
    <template v-else-if="meta">
      <div class="d-flex justify-content-end mb-1">
        <button
          class="btn btn-sm btn-primary"
          id="autorefresh"
          type="button"
          v-tooltip="capfirst(t('autorefresh'))"
          @click="toggleRefresh"
        >
          <span
            class="fa"
            :class="refreshing ? 'fa-pause' : 'fa-refresh'"
          ></span>
        </button>
      </div>

      <frepple-grid
        :meta="meta"
        :origin="origin"
        :search="search"
        @grid-data="onGridData"
      />

      <div class="row" id="tasks">
        <div class="col">
          <h1>{{ capfirst(t('launch tasks')) }}</h1>
        </div>
      </div>
      <div v-if="noPermissions" class="row mb-2" id="commandlist">
        <div class="col-12">
          {{ t("Sorry, You don't have any execute permissions...") }}
        </div>
      </div>
      <div
        v-else
        class="row mb-2"
        id="commandlist"
        @click="onCommandClick"
        @change="onCommandChange"
        @input="onCommandInput"
        @submit="onCommandSubmit"
        @dragover="onCommandDragOver"
        @dragenter="onCommandDragEnter"
        @dragleave="onCommandDragLeave"
        @drop="onCommandDrop"
      >
        <div
          v-for="col in ['column1', 'column2']"
          :key="col"
          class="col-lg-6 col-12 widget-list"
        >
          <div
            v-for="cmd in commands[col]"
            :key="cmd.name"
            class="card mb-2 widget"
            :data-widget="cmd.name"
          >
            <div
              class="card-header d-flex align-items-center"
              role="button"
              @click="toggleCmd(cmd)"
            >
              <h5 class="fs-5 me-auto card-title">{{ capfirst(cmd.title) }}</h5>
              <span
                v-if="cmd.help_url"
                class="fa fa-question align-middle w-auto me-2"
                @click.stop="openHelp(cmd.help_url)"
              ></span>
            </div>
            <div
              v-show="!cmdCollapsed[cmd.name]"
              class="card-body collapse show"
              :data-task="'#' + cmd.name"
              v-html="cmd.html"
            ></div>
          </div>
        </div>
      </div>
    </template>

    <InfoDialog
      v-model="dialog.visible"
      :title="dialog.title"
      :message="dialog.message"
      :type="dialog.type"
      closable
      :scrollable="false"
      @close="closeDialog(false)"
    >
      <template #actions>
        <div class="d-flex gap-2 w-100">
          <button
            v-if="dialog.confirmMode"
            type="button"
            class="btn btn-secondary flex-fill"
            @click="closeDialog(false)"
          >
            {{ capfirst(t('Cancel')) }}
          </button>
          <button
            v-if="dialog.confirmMode"
            type="button"
            class="btn btn-danger flex-fill"
            @click="closeDialog(true)"
          >
            {{ capfirst(t('Confirm')) }}
          </button>
          <button
            v-else
            type="button"
            class="btn btn-primary flex-fill"
            @click="closeDialog(false)"
          >
            {{ capfirst(t('Close')) }}
          </button>
        </div>
      </template>
    </InfoDialog>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, provide, reactive, ref } from 'vue';
import {
  apiFetch,
  capfirst,
  FormatterCreatorKey,
  FreppleGrid,
  NotFound,
  t,
  useReportScreen,
  useSpaStore,
} from '@spa';
import { useExecuteCommands } from '../composables/useExecuteCommands';

function tr(text) {
  return window.gettext ? window.gettext(text) : text;
}

function status(cellvalue, options, rowdata) {
  const cancelBtn =
    "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" +
    rowdata.id +
    ")'>" +
    tr('Cancel') +
    '</button>';
  if (cellvalue === 'Failed')
    return (
      "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" +
      tr('failed') +
      '</span>'
    );
  if (cellvalue === 'Waiting')
    return tr('waiting') + '&nbsp;&nbsp;' + cancelBtn;
  if (cellvalue === 'Done') return tr('done');
  if (cellvalue === 'Canceled') return tr('canceled');
  if (rowdata.cancelable === 'True' || rowdata.cancelable === true)
    return cellvalue + '&nbsp;&nbsp;' + cancelBtn;
  return cellvalue;
}

function deletebutton(url) {
  window.jQuery.ajax({
    url: url,
    type: 'POST',
    error: window.ajaxerror || function () {},
  });
}

function logbutton(cellvalue, options, rowdata) {
  if (typeof cellvalue === 'undefined' || cellvalue === null) return '';
  const taskid = rowdata.id;
  const btn =
    "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  if (rowdata.name === 'backup')
    return (
      '<a ' +
      btn +
      ' href="' +
      window.url_prefix +
      '/execute/logdownload/' +
      taskid +
      '/">' +
      tr('download') +
      '</a>&nbsp;<a ' +
      btn +
      ' onclick="deletebutton(\'' +
      window.url_prefix +
      '/execute/logdelete/' +
      taskid +
      '/\')">' +
      tr('Delete') +
      '</a>'
    );
  return (
    '<a ' +
    btn +
    ' href="' +
    window.url_prefix +
    '/execute/logfrepple/' +
    taskid +
    '/">' +
    tr('view') +
    '</a>'
  );
}

function cancelTask(id) {
  const msg = window.interpolate
    ? window.interpolate(tr('You are about to cancel task %s'), [id])
    : tr('You are about to cancel task') + ' ' + id;
  if (!window.confirm(msg)) return;
  window.jQuery.ajax({
    url: window.url_prefix + '/execute/cancel/' + id + '/',
    type: 'POST',
    success: () =>
      window.jQuery('#grid').trigger('reloadGrid', [{ current: true }]),
    error: (result) => {
      if (result.status === 401) window.location.reload();
      else window.alert(result.responseText);
    },
  });
}

function createExecuteFormatters() {
  return { globals: { status, logbutton, cancelTask, deletebutton } };
}

import InfoDialog from '@spa/common/components/InfoDialog.vue';

// Cell formatters owned by the execute app (status/log/cancel buttons),
// provided for the generic grid (single-use module, kept out of the view).
provide(FormatterCreatorKey, createExecuteFormatters);

const store = useSpaStore();
const {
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
} = useExecuteCommands({
  onDataChanged: refreshGrid,
  onCommandsChanged: loadCommands,
});

// The execute screen shows a grid: the metadata and the preferences of the
// report are resolved by the shared report screen.
const { meta, loading, error, isNotFound, reload, origin, search } =
  useReportScreen(['grid']);

const commands = ref({ column1: [], column2: [] });
const cmdCollapsed = reactive({});
const refreshing = ref(true);
const noPermissions = ref(false);
let timer = null;

async function loadCommands() {
  try {
    const data = await apiFetch('/spa/api/execute/', {}, store);
    commands.value = {
      column1: data.column1 || [],
      column2: data.column2 || [],
    };
    setModelDependencies(data.models || {});
    noPermissions.value =
      commands.value.column1.length === 0 &&
      commands.value.column2.length === 0;
    for (const col of ['column1', 'column2'])
      for (const cmd of commands.value[col])
        // Initialize once: background refreshes must not collapse a card the user expanded.
        if (!(cmd.name in cmdCollapsed))
          cmdCollapsed[cmd.name] = !!cmd.collapsed;
  } catch {
    /* the launch-task section is best-effort */
  }
}

function toggleCmd(cmd) {
  cmdCollapsed[cmd.name] = !cmdCollapsed[cmd.name];
}

function openHelp(helpUrl) {
  window.open('/static/doc/' + helpUrl);
}

function refreshGrid() {
  if (window.jQuery('#grid').length)
    window.jQuery('#grid').trigger('reloadGrid', [{ current: true }]);
}

function startRefresh() {
  stopRefresh();
  timer = setInterval(refreshGrid, 5000);
  refreshing.value = true;
}

function stopRefresh() {
  if (timer) clearInterval(timer);
  timer = null;
  refreshing.value = false;
}

function toggleRefresh() {
  if (refreshing.value) stopRefresh();
  else startRefresh();
}

onMounted(async () => {
  await loadCommands();
  startRefresh();
});

onBeforeUnmount(stopRefresh);
</script>
