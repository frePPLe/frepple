<!--
  Copyright (C) 2025 by frePPLe bv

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

<script setup>
import { computed } from 'vue';
import { useForecastsStore } from './stores/forecastsStore.js';
import ForecastSelection from '@/components/ForecastSelection.vue';
import ForcastDetails from '@/components/ForcastDetails.vue';
import ErrorDialog from '@common/components/ErrorDialog.vue';
import { useI18n } from 'vue-i18n';

const { t: ttt } = useI18n();
const store = useForecastsStore();

const showErrorDialog = computed({
  get: () => !!store.error && store.error.showError,
  set: (value) => {
    if (!value) {
      store.error = {
        showError: false,
        message: '',
        details: '',
        type: 'error',
        title: '',
      };
    }
  },
});

// const globalVar = inject('getURLprefix');
</script>

<template>
  <main>
    <div>
      <div class="row mb-3">
        <ForecastSelection />
      </div>
      <div class="row mb-3">
        <ForcastDetails />
      </div>
      <ErrorDialog
        v-model="showErrorDialog"
        :title="store.error?.title || ttt('Error')"
        :message="store.error?.message || ''"
        :details="store.error?.details || ''"
        :type="store.error?.type || 'error'"
        :show-details="!!store.error?.details"
      />
    </div>
  </main>
</template>

<style>
/*
 * Styles of the forecast editor table.
 *
 * They used to live inline in the classic forecast.html page and then in
 * assets/editor.css. The editor is mounted both by that classic page and
 * by the SPA shell (ForecastEditorView.vue injects the built main.css),
 * so the styles live with the bundle root: the classic page and the SPA
 * view pick up the same built file either way.
 * Unscoped (not `scoped`): the table markup is rendered by child
 * components of this tree, which a scoped selector cannot reach.
 */

#forecasttable thead th {
  background-color: #aaa;
  height: 22px;
  border: 1px solid #bbb;
  border-top: 0;
  border-bottom: 0;
}

#forecasttable tbody tr {
  height: 21px;
}

#forecasttable tbody tr td {
  padding-top: 0px;
  padding-bottom: 0px;
  padding-right: 3px;
  padding-left: 3px;
  width: 79px;
  border: 1px solid #bbb;
  border-top: 0;
  border-bottom: 0;
}

#forecasttable tbody tr td input {
  width: 75px;
  text-align: center;
  font-size: 11px;
}

#forecasttabletags tbody tr {
  height: 21px;
}

#forecasttabletags tbody tr td {
  padding-top: 0px;
  padding-bottom: 0px;
}

tbody tr td {
  border-top: none !important;
}

#forecasttable input[type='number'] {
  -moz-appearance: textfield;
}

.evtitemrow,
.evtcustrow,
.evtlocatrow {
  padding-left: 15px;
  padding-bottom: 3px;
}

.numbervaluesfirst {
  overflow: hidden;
  float: right;
  padding-right: 10px;
  padding-left: 10px;
  white-space: nowrap;
}

.numbervaluesmiddle {
  min-width: 70px;
  overflow: hidden;
  float: right;
  padding-right: 10px;
  white-space: nowrap;
}

.numbervalues {
  min-width: 70px;
  overflow: hidden;
  float: right;
  padding-right: 10px;
  white-space: nowrap;
}

.numbervalueslast {
  min-width: 70px;
  overflow: hidden;
  float: right;
  padding-right: 10px;
  white-space: nowrap;
}

.evtitemrow .fa,
.evtcustrow .fa,
.evtlocatrow .fa {
  float: left;
}

.fa-warning.text-danger {
  color: #8a6d3b !important;
}
</style>
