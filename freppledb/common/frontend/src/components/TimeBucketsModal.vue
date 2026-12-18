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
  <InfoDialog
    v-model="visible"
    :title="capfirst(ttt('time buckets'))"
    closable
    :scrollable="false"
    @close="close"
  >
    <template #content>
      <div class="row" style="padding-bottom: 15px">
        <div class="col">
          {{ capfirst(ttt('bucket size')) }}&nbsp;&nbsp;
          <div class="dropdown" style="display: inline">
            <button
              class="form-control d-inline w-auto dropdown-toggle"
              type="button"
              id="horizonbuckets1"
              data-bs-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="true"
            >
              {{ horizonbuckets }}&nbsp;&nbsp;<span class="caret"></span>
            </button>
            <ul class="dropdown-menu" id="horizonbucketsul">
              <li v-for="bucket in buckets" :key="bucket">
                <a
                  class="dropdown-item"
                  href="#"
                  @click.prevent="horizonbuckets = bucket"
                  >{{ ttt(bucket) }}</a
                >
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="row mb-3">
        <div class="col">
          <input
            type="radio"
            class="ms-0 form-check-input align-text-bottom"
            name="horizontype"
            value="0"
            :checked="!horizontype"
            @change="horizontype = false"
          />
          &nbsp;&nbsp;{{ capfirst(ttt('from')) }}&nbsp;
          <input
            name="horizonstart"
            type="date"
            class="form-control w-auto d-inline"
            v-model="horizonstart"
          />
          &nbsp;{{ ttt('till') }}&nbsp;
          <input
            name="horizonend"
            type="date"
            class="form-control w-auto d-inline"
            v-model="horizonend"
          />
        </div>
      </div>

      <div class="row">
        <div class="col">
          <input
            type="radio"
            class="ms-0 form-check-input align-text-bottom"
            name="horizontype"
            value="1"
            :checked="horizontype"
            @change="horizontype = true"
          />&nbsp;&nbsp; {{ capfirst(ttt('from')) }}
          <input
            style="width: 4.5em"
            name="horizonbefore"
            type="number"
            class="form-control d-inline arrows ps-2 pe-2"
            min="0"
            max="99"
            v-model.number="horizonbefore"
          />&nbsp;
          {{ ttt('before till') }}
          <input
            style="width: 4.5em"
            name="horizonlength"
            type="number"
            class="form-control d-inline arrows ps-2 pe-2"
            min="1"
            max="99"
            v-model.number="horizonlength"
          />&nbsp;
          <div class="dropdown" style="display: inline">
            <button
              style="padding-left: 6px; padding-right: 6px"
              class="form-control w-auto d-inline dropdown-toggle"
              type="button"
              id="horizonunit1"
              data-bs-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
            >
              {{ unitLabel }}
            </button>
            <ul class="dropdown-menu" id="horizonunitul" style="top: auto">
              <li>
                <a
                  class="dropdown-item"
                  href="#"
                  @click.prevent="horizonunit = 'day'"
                  >{{ ttt('days') }}</a
                >
              </li>
              <li>
                <a
                  class="dropdown-item"
                  href="#"
                  @click.prevent="horizonunit = 'week'"
                  >{{ ttt('weeks') }}</a
                >
              </li>
              <li>
                <a
                  class="dropdown-item"
                  href="#"
                  @click.prevent="horizonunit = 'month'"
                  >{{ ttt('months') }}</a
                >
              </li>
            </ul>
          </div>
          &nbsp;{{ ttt('after current date') }}
        </div>
      </div>
    </template>
    <template #actions>
      <button type="button" class="btn btn-gray" @click="close">
        {{ capfirst(ttt('Cancel')) }}
      </button>
      <button type="button" class="btn btn-primary" @click="ok">
        {{ ttt('OK') }}
      </button>
    </template>
  </InfoDialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useSpaStore } from '../stores/spaStore';
import { ttt, capfirst } from '../i18n';
import InfoDialog from '@common/components/InfoDialog.vue';

const store = useSpaStore();
const { horizon } = storeToRefs(store);

const visible = computed({
  get: () => store.timeBucketsVisible,
  set: (value) => {
    if (value) store.showTimeBuckets();
    else store.hideTimeBuckets();
  },
});

const buckets = computed(() => horizon.value.buckets || []);
const horizonbuckets = ref(horizon.value.user.horizonbuckets || '');
const horizonstart = ref(horizon.value.user.horizonstart || '');
const horizonend = ref(horizon.value.user.horizonend || '');
const horizontype = ref(!!horizon.value.user.horizontype);
const horizonbefore = ref(horizon.value.user.horizonbefore || 0);
const horizonlength = ref(horizon.value.user.horizonlength || 12);
const horizonunit = ref(horizon.value.user.horizonunit || 'day');

const unitLabel = computed(() => {
  if (horizonunit.value === 'week') return ttt('weeks');
  if (horizonunit.value === 'month') return ttt('months');
  return ttt('days');
});

// Reopening after a cancelled edit has to start from the persisted values,
// not from whatever was typed last time.
function syncFromStore() {
  const u = store.horizon.user || {};
  horizonbuckets.value = u.horizonbuckets || '';
  horizonstart.value = u.horizonstart || '';
  horizonend.value = u.horizonend || '';
  horizontype.value = !!u.horizontype;
  horizonbefore.value = u.horizonbefore ?? 0;
  horizonlength.value = u.horizonlength ?? 12;
  horizonunit.value = u.horizonunit || 'day';
}

watch(visible, (value) => {
  if (value) syncFromStore();
});

watch(
  () => horizon.value.user,
  () => {
    if (visible.value) syncFromStore();
  },
);

function formValues() {
  return {
    horizonbuckets: horizonbuckets.value || buckets.value[0] || '',
    horizonstart: horizonstart.value || '',
    horizonend: horizonend.value || '',
    horizontype: horizontype.value ? '1' : '0',
    horizonbefore: String(horizonbefore.value ?? 0),
    horizonlength: String(horizonlength.value ?? 1),
    horizonunit: horizonunit.value || 'day',
  };
}

function isUnchanged(values) {
  const u = store.horizon.user || {};
  return (
    (values.horizonbuckets || '') === (u.horizonbuckets || '') &&
    (values.horizonstart || '') === (u.horizonstart || '') &&
    (values.horizonend || '') === (u.horizonend || '') &&
    (values.horizontype === '1') === !!u.horizontype &&
    values.horizonbefore === String(u.horizonbefore ?? 0) &&
    values.horizonlength === String(u.horizonlength ?? 1) &&
    values.horizonunit === (u.horizonunit || 'day')
  );
}

function close() {
  store.hideTimeBuckets();
}

async function ok() {
  const values = formValues();
  if (isUnchanged(values)) {
    close();
    return;
  }
  try {
    await store.saveHorizon(values);
  } catch (error) {
    console.error('Failed to save the time horizon', error);
    return;
  }
  close();
  window.location.reload();
}
</script>
