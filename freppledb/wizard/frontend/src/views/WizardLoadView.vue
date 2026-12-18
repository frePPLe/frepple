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
  <div class="container-fluid pt-3">
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ ttt('Failed to load wizard.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{
        ttt('Retry')
      }}</a>
    </div>
    <div v-else-if="payload && payload.wizard" class="row">
      <div
        id="tasks"
        class="col-lg-7 order-lg-1 col-sm-12 order-sm-2 mb-3"
        role="tablist"
        aria-multiselectable="true"
      >
        <div
          v-for="step in payload.wizard.steps || []"
          :key="step.index"
          class="card mb-2"
          :id="'wizard-' + step.index"
        >
          <div
            :id="'wizardhead-' + step.index"
            :data-bs-target="'#wizardcontent-' + step.index"
            class="card-header"
            role="tab"
            v-bind="
              step.locked
                ? {
                    'data-bs-toggle': 'tooltip',
                    'data-bs-placement': 'top',
                    title: ttt('Complete the previous step to earn access!'),
                  }
                : { 'data-bs-toggle': 'collapse' }
            "
          >
            <span
              v-if="step.icon"
              style="font-size: 1.5em"
              :class="['fa', step.icon, 'float-end']"
            ></span>
            <h5 class="card-title">
              {{ step.title }}&nbsp;&nbsp;<small
                ><span class="fa fa-plus fa-xs"></span
              ></small>
            </h5>
          </div>
          <div
            v-if="step.content && !step.locked"
            :id="'wizardcontent-' + step.index"
            :aria-labelledby="'wizardhead-' + step.index"
            :class="{ collapse: step.index !== payload.currentstep }"
            role="tabpanel"
          >
            <div class="card-body" v-html="step.content"></div>
          </div>
        </div>
      </div>
      <div
        v-if="payload.mode"
        class="col-lg-5 order-lg-2 col-sm-12 order-sm-1 mb-3"
      >
        <div class="card">
          <div class="card-header">
            <h5 class="card-title">{{ ttt('Your progress') }}</h5>
          </div>
          <div class="card-body">
            <div
              v-if="payload.wizard.mode === 'forecast'"
              v-html="forecastSvg"
            ></div>
            <div v-else v-html="productionSvg"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { apiFetch, useSpaStore } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';
import forecastSvg from '../assets/progress_forecasting.svg?raw';
import productionSvg from '../assets/progress_productionplanning.svg?raw';

const route = useRoute();
const store = useSpaStore();
const loading = ref(true);
const error = ref(false);
const payload = ref(null);

function ensureShowModalImage() {
  if (window.showModalImage) return;
  window.showModalImage = function (event, title) {
    event.preventDefault();
    const img = event.currentTarget?.querySelector('img');
    const src = img?.getAttribute('src');
    if (!src) return;
    let modal = document.getElementById('wizardImageModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'wizardImageModal';
      modal.className = 'modal fade';
      modal.tabIndex = -1;
      modal.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title"></h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body text-center"><img style="max-width:100%" /></div>
          </div>
        </div>`;
      document.body.appendChild(modal);
    }
    modal.querySelector('.modal-title').textContent = title || '';
    modal.querySelector('.modal-body img').setAttribute('src', src);
    if (window.bootstrap?.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modal).show();
    } else {
      modal.style.display = 'block';
      modal.classList.add('show');
    }
  };
}

async function load() {
  loading.value = true;
  error.value = false;
  try {
    ensureShowModalImage();
    const mode = route.params.mode;
    const url = mode
      ? `/spa/api/wizard/load/${encodeURIComponent(mode)}/`
      : '/spa/api/wizard/load/';
    payload.value = await apiFetch(url, {}, store);
    await nextTick();
    runWizardScript();
  } catch {
    error.value = true;
  } finally {
    loading.value = false;
  }
}

function runWizardScript() {
  const script = payload.value?.wizard?.script;
  if (!script) return;
  try {
    // Legacy wizard scripts rely on jQuery/$ globals.
    const fn = new Function(script);
    fn();
  } catch (e) {
    console.error('Wizard script failed', e);
  }
}

watch(() => route.fullPath, load);
onMounted(load);
</script>
