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
  <div class="row">
    <div class="col-12 mb-3" style="max-width: 900px" role="tablist">
      <div class="card">
        <div class="card-body">
          <div class="pull-right">
            <img
              :src="'/static/img/forecast-editor-thumbnail.png'"
              style="width: 150px"
              alt="Forecast Editor"
            />
          </div>
          <p>
            The forecasting module analyzes the sales history (the
            <span style="color: rgb(139, 186, 0)">green line</span> in the
            graph) and computes the estimated sales for the future periods (the
            <span style="color: rgb(255, 0, 0)">red line</span> in the graph).
          </p>
          <p>
            You can review the forecast results, collaborate with your team
            members, adjust the forecast manually and upload your own forecast
            values.
          </p>
          <p>
            Let's start simple by giving us the sales history for a single item
            + location + customer combination.
          </p>
        </div>
      </div>
    </div>
  </div>

  <div v-if="!post" class="row mb-3">
    <div class="col-12" style="max-width: 900px" role="tablist">
      <div class="card">
        <div class="card-header wizard-1-of-2" role="tab">
          <table style="width: 100%">
            <tr>
              <td style="width: 50%">Step 1: Enter sales history</td>
              <td style="width: 50%">Step 2: Results</td>
            </tr>
          </table>
        </div>
        <div class="panel-collapse" role="tabpanel">
          <div class="card-body">
            <h2 style="margin-top: 0; margin-bottom: 10px">
              Enter the sales history of a item + location + customer
              combination
            </h2>
            <form @submit.prevent="submit">
              <div class="row mb-3">
                <label class="col-sm-3 form-label text-end" for="wizarditem"
                  >{{ capfirst(ttt('item')) }}
                  <i class="fa fa-question-circle"></i
                ></label>
                <div class="col-sm-9">
                  <input
                    type="text"
                    class="form-control"
                    id="wizarditem"
                    v-model="form.item"
                    required
                    maxlength="300"
                    :placeholder="capfirst(ttt('item name'))"
                  />
                </div>
              </div>
              <div class="row mb-3">
                <label
                  class="col-sm-3 col-form-label text-end"
                  for="wizardlocation"
                  >{{ capfirst(ttt('location')) }}
                  <i class="fa fa-question-circle"></i
                ></label>
                <div class="col-sm-9">
                  <input
                    type="text"
                    class="form-control"
                    id="wizardlocation"
                    v-model="form.location"
                    required
                    maxlength="300"
                    :placeholder="capfirst(ttt('location name'))"
                  />
                </div>
              </div>
              <div class="row mb-3">
                <label
                  class="col-sm-3 col-form-label text-end"
                  for="wizardcustomer"
                  >{{ capfirst(ttt('customer')) }}
                  <i class="fa fa-question-circle"></i
                ></label>
                <div class="col-sm-9">
                  <input
                    type="text"
                    class="form-control"
                    id="wizardcustomer"
                    v-model="form.customer"
                    required
                    maxlength="300"
                    :placeholder="capfirst(ttt('customer name'))"
                  />
                </div>
              </div>
              <div class="row mb-3">
                <label
                  class="col-sm-3 col-form-label text-end"
                  style="white-space: nowrap"
                  for="wizardhistory"
                  >{{ capfirst(ttt('sales history')) }} ({{ buckets }})
                  <i class="fa fa-question-circle"></i
                ></label>
                <div class="col-sm-9">
                  <input
                    type="text"
                    required
                    class="form-control"
                    id="wizardhistory"
                    v-model="form.history"
                    pattern="[0-9 \t]*"
                    :placeholder="
                      capfirst(ttt('a list of integers:eg 10  20  30'))
                    "
                  />
                </div>
              </div>
              <div class="row mt-3 justify-content-center">
                <div class="col-auto">
                  <button
                    id="submitbutton"
                    type="submit"
                    class="btn btn-primary d-block"
                    :disabled="submitting"
                  >
                    <i v-if="submitting" class="fa fa-spinner fa-spin me-1"></i>
                    {{ capfirst(ttt('generate forecast')) }}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="row">
    <div class="col-12" style="max-width: 900px" role="tablist">
      <div class="card" id="wizard-2">
        <div class="card-header wizard-2-of-2" role="tab">
          <h5 class="card-title">
            <table style="width: 100%">
              <tr>
                <td style="width: 50%">
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/wizard/quickstart/forecast/'"
                    @click.prevent="reset"
                    >Step 1: Enter sales history</a
                  >
                </td>
                <td style="width: 50%">Step 2: Results</td>
              </tr>
            </table>
          </h5>
        </div>
        <div class="panel-collapse" role="tabpanel">
          <div class="card-body">
            <div>
              <p>
                Here are the forecasts for {{ post.item }} -
                {{ post.location }} - {{ post.customer }}:
              </p>
            </div>
            <div class="row justify-content-evenly">
              <div class="col-auto mb-3" style="max-width: 130px">
                <p>
                  <a
                    target="_blank"
                    rel="noopener"
                    :href="
                      prefix +
                      '/forecast/editor/' +
                      encodeURIComponent(post.item) +
                      '/'
                    "
                  >
                    <img
                      :src="'/static/wizard/img/forecast_editor_thumbnail.png'"
                      style="width: 100%"
                      alt="Forecast Editor"
                    /><br />
                    <b>Forecast Editor</b>
                  </a>
                </p>
              </div>
              <div class="col-auto mb-3" style="max-width: 130px">
                <p>
                  <a
                    target="_blank"
                    rel="noopener"
                    :href="
                      prefix +
                      '/forecast/?noautofilter&item=' +
                      encodeURIComponent(post.item) +
                      '&location=' +
                      encodeURIComponent(post.location) +
                      '&customer=' +
                      encodeURIComponent(post.customer)
                    "
                  >
                    <img
                      :src="'/static/wizard/img/forecast_report_thumbnail.png'"
                      style="width: 100%"
                      alt="Forecast report"
                    /><br />
                    <b>Forecast Report</b>
                  </a>
                </p>
              </div>
            </div>
            <div>
              <p>Check out what we did with your input data:</p>
              <ul>
                <li
                  v-for="(msg, i) in post.messages || []"
                  :key="i"
                  class="disc"
                >
                  <p v-html="msg"></p>
                </li>
              </ul>
            </div>
            <div>
              <p>Next actions:</p>
              <ul>
                <li class="disc">
                  <p>
                    <a
                      class="text-decoration-underline"
                      :href="prefix + '/wizard/quickstart/forecast/'"
                      @click.prevent="reset"
                      >Repeat these steps</a
                    >
                    for another item + location + customer.
                  </p>
                </li>
                <li class="disc">
                  <p>
                    <a
                      class="text-decoration-underline"
                      :href="prefix + '/wizard/load/forecast/'"
                      target="_blank"
                      rel="noopener"
                      >Learn how to load Excel spreadsheets</a
                    >
                    to repeat this calculation for many items, locations and
                    customers.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { apiFetch, capfirst, useSpaStore } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';

const store = useSpaStore();
const prefix = store.prefix || '';
const submitting = ref(false);
const post = ref(null);
const buckets = ref('');
const form = reactive({ item: '', location: '', customer: '', history: '' });

async function load() {
  const data = await apiFetch('/wizard/quickstart/forecast/', {}, store);
  buckets.value = data.buckets || '';
  post.value = data.post || null;
}

async function submit() {
  submitting.value = true;
  try {
    const body = new URLSearchParams(form);
    const resp = await fetch(prefix + '/wizard/quickstart/forecast/', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-CSRFToken':
          window.csrftoken ||
          document.querySelector('[name=csrfmiddlewaretoken]')?.value ||
          '',
      },
      body: body.toString(),
    });
    if (resp.redirected) {
      window.location.href = resp.url;
      return;
    }
    const text = await resp.text();
    try {
      const data = JSON.parse(text);
      post.value = data.post || data;
    } catch {
      // fallback: reload to get session-stored post
      await load();
      if (!post.value) window.location.reload();
    }
  } finally {
    submitting.value = false;
  }
}

function reset() {
  post.value = null;
  form.item = '';
  form.location = '';
  form.customer = '';
  form.history = '';
}

onMounted(load);
</script>
