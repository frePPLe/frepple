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
    <div class="row">
      <div class="col-12 mb-3" style="max-width: 900px" role="tablist">
        <div class="card">
          <div class="card-body">
            <div class="float-end">
              <img
                :src="'/static/wizard/img/plan_editor_thumbnail.png'"
                style="width: 150px"
                alt="Plan editor"
              />
            </div>
            <p>
              The production planning module plans sales orders and forecast. It
              generates manufacturing orders, distribution orders and purchase
              orders for all steps in the bill of material.
            </p>
            <p>
              You can review the resource loading, identify bottlenecks causing
              late deliveries and manually adjust the plan. You can monitor the
              progress of the manufacturing orders, distribution orders and
              purchase orders, or export them to your ERP for execution.
            </p>
            <p>
              Let's start simple by inputting a single sales order and its bill
              of material.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!post">
      <div class="row mb-3" v-show="step === 1">
        <div
          class="col-12"
          style="max-width: 900px"
          role="tablist"
          aria-multiselectable="true"
        >
          <div class="card">
            <div class="card-header wizard-1-of-3" role="tab">
              <table style="width: 100%">
                <tr>
                  <td style="width: 33%">Step 1: Create a sales order</td>
                  <td style="width: 33%">Step 2: Define supply path</td>
                  <td style="width: 33%">Step 3: Results</td>
                </tr>
              </table>
            </div>
            <div class="card-body">
              <h2 style="margin-top: 0; margin-bottom: 10px">
                Create a sales order
              </h2>
              <form @submit.prevent="goToStep2">
                <div class="row mb-3" v-for="f in salesFields" :key="f.name">
                  <label
                    class="col-sm-3 col-form-label text-end"
                    :for="'wiz' + f.name"
                    >{{ f.label }} <i class="fa fa-question-circle"></i
                  ></label>
                  <div class="col-sm-9">
                    <input
                      :id="'wiz' + f.name"
                      class="form-control"
                      v-model="sales[f.name]"
                      :type="f.type || 'text'"
                      :required="true"
                      :placeholder="f.placeholder"
                      :min="f.min"
                    />
                  </div>
                </div>
                <div class="row justify-content-center">
                  <div class="col-auto">
                    <input
                      type="submit"
                      class="btn btn-primary mx-auto"
                      value="Create sales order"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div class="row" v-show="step === 2">
        <div
          class="col-12"
          style="max-width: 900px"
          role="tablist"
          aria-multiselectable="true"
        >
          <div class="card">
            <div class="card-header wizard-2-of-3" role="tab">
              <table style="width: 100%">
                <tr>
                  <td style="width: 33%">
                    <a
                      href="#"
                      class="text-decoration-underline"
                      @click.prevent="step = 1"
                      >Step 1: Create a sales order</a
                    >
                  </td>
                  <td style="width: 33%">Step 2: Define supply path</td>
                  <td style="width: 33%">Step 3: Results</td>
                </tr>
              </table>
            </div>
            <div class="card-body">
              <div v-if="supplyPathKnown" id="supply_path_known">
                <h2>
                  The supply path for this sales order is already defined.
                </h2>
                <p>You can skip this step and move on to the results.</p>
                <div class="mx-auto">
                  <button
                    type="button"
                    class="btn btn-primary mx-auto"
                    @click="createSupplyPath"
                    :disabled="submitting"
                  >
                    Go to results
                  </button>
                </div>
              </div>
              <div v-else>
                <h2>
                  The supply path defines all activities to deliver this sales
                  order.
                </h2>
                <p>
                  It can contain multiple levels in the bill of material and
                  bill of distribution.
                </p>
                <div class="row mt-3 justify-content-evenly" id="supply">
                  <div
                    v-for="(card, idx) in supplyCards"
                    :key="card.id"
                    class="supply mb-3"
                  >
                    <h2>
                      Question {{ idx + 1 }}: How do you replenish item "<span
                        class="item"
                        >{{ card.item }}</span
                      >" in location "<span class="location">{{
                        card.location
                      }}</span
                      >"?
                    </h2>
                    <div class="accordion" :id="'accordion' + idx">
                      <div class="accordion-item">
                        <h2 class="accordion-header">
                          <button
                            class="accordion-button"
                            type="button"
                            data-bs-toggle="collapse"
                            :data-bs-target="'#collapse' + idx + '-buy'"
                          >
                            Choice 1: I buy this item
                          </button>
                        </h2>
                        <div
                          :id="'collapse' + idx + '-buy'"
                          class="accordion-collapse collapse"
                          :data-bs-parent="'#accordion' + idx"
                        >
                          <div class="accordion-body">
                            <p>
                              Define the supplier and lead time for purchasing
                              this item.
                            </p>
                            <form @submit.prevent>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Supplier <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    class="form-control"
                                    v-model="card.buy.supplier"
                                    required
                                    placeholder="supplier name"
                                  />
                                </div>
                              </div>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Lead time
                                  <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    type="number"
                                    class="form-control"
                                    v-model="card.buy.leadtime"
                                    required
                                    min="0"
                                    placeholder="lead time (in days)"
                                  />
                                </div>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                      <div class="accordion-item">
                        <h2 class="accordion-header">
                          <button
                            class="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            :data-bs-target="'#collapse' + idx + '-produce'"
                          >
                            Choice 2: I produce this item
                          </button>
                        </h2>
                        <div
                          :id="'collapse' + idx + '-produce'"
                          class="accordion-collapse collapse"
                          :data-bs-parent="'#accordion' + idx"
                        >
                          <div class="accordion-body">
                            <p>
                              Define the time, resource and materials to produce
                              this item.
                            </p>
                            <form @submit.prevent>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Operation name
                                  <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    class="form-control"
                                    v-model="card.make.operation"
                                    required
                                    placeholder="operation name"
                                  />
                                </div>
                              </div>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Fixed time
                                  <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    class="form-control"
                                    v-model="card.make.duration"
                                    required
                                    placeholder="operation fixed time, formatted as dd hh:mm:ss"
                                  />
                                </div>
                              </div>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Time per piece
                                  <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    class="form-control"
                                    v-model="card.make.durationper"
                                    required
                                    placeholder="operation time per piece, formatted as dd hh:mm:ss"
                                  />
                                </div>
                              </div>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Resource <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    class="form-control"
                                    v-model="card.make.resource"
                                    placeholder="resource name"
                                  />
                                </div>
                              </div>
                              <div
                                v-for="(c, ci) in card.make.consumed"
                                :key="ci"
                                class="row mb-3"
                              >
                                <label
                                  v-if="ci === 0"
                                  class="col-sm-3 col-form-label text-end"
                                  >Consumed items
                                  <i class="fa fa-question-circle"></i
                                ></label>
                                <div
                                  :class="
                                    ci === 0 ? 'col-sm-6' : 'offset-3 col-sm-6'
                                  "
                                >
                                  <input
                                    class="form-control"
                                    v-model="c.item"
                                    placeholder="component or subassembly item name"
                                    @change="onConsumedChange(card, c)"
                                  />
                                </div>
                                <div class="col-sm-3">
                                  <input
                                    type="number"
                                    class="form-control"
                                    v-model="c.quantity"
                                    min="0"
                                    placeholder="consumed quantity"
                                  />
                                </div>
                              </div>
                              <div class="ms-auto col-sm-1 text-center">
                                <button
                                  class="btn btn-sm btn-primary"
                                  type="button"
                                  @click="
                                    card.make.consumed.push({
                                      item: '',
                                      quantity: '',
                                    })
                                  "
                                >
                                  <i class="fa fa-plus"></i>
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                      <div class="accordion-item">
                        <h2 class="accordion-header">
                          <button
                            class="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            :data-bs-target="'#collapse' + idx + '-ship'"
                          >
                            Choice 3: I ship this item from another location
                          </button>
                        </h2>
                        <div
                          :id="'collapse' + idx + '-ship'"
                          class="accordion-collapse collapse"
                          :data-bs-parent="'#accordion' + idx"
                        >
                          <div class="accordion-body">
                            <p>
                              Define the origin location that can ship material
                              to this location.
                            </p>
                            <form @submit.prevent>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Source location
                                  <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    class="form-control"
                                    v-model="card.ship.origin"
                                    required
                                    placeholder="source location name"
                                    @change="onShipOriginChange(card)"
                                  />
                                </div>
                              </div>
                              <div class="row mb-3">
                                <label class="col-sm-3 col-form-label text-end"
                                  >Transport time
                                  <i class="fa fa-question-circle"></i
                                ></label>
                                <div class="col-sm-9">
                                  <input
                                    type="number"
                                    class="form-control"
                                    v-model="card.ship.leadtime"
                                    required
                                    min="0"
                                    placeholder="transport time (in days)"
                                  />
                                </div>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="row mt-3 justify-content-evenly">
                  <div class="col-auto">
                    <button
                      type="button"
                      class="btn btn-primary w-auto createsupplypath"
                      @click="createSupplyPath"
                      :disabled="submitting"
                    >
                      <i
                        v-if="submitting"
                        class="fa fa-spinner fa-spin me-1"
                      ></i
                      >Create supply path
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="row mb-3">
      <div
        class="col-12"
        style="max-width: 900px"
        role="tablist"
        aria-multiselectable="true"
      >
        <div class="card" id="wizard-2">
          <div class="card-header wizard-3-of-3" role="tab">
            <h5 class="card-title">
              <table style="width: 100%">
                <tr>
                  <td style="width: 33%">
                    <a
                      class="text-decoration-underline"
                      :href="prefix + '/wizard/quickstart/production/'"
                      @click.prevent="reset"
                      >Step 1: Create a sales order</a
                    >
                  </td>
                  <td style="width: 33%">Step 2: Define supply path</td>
                  <td style="width: 33%">Step 3: Results</td>
                </tr>
              </table>
            </h5>
          </div>
          <div class="card-body">
            <p>
              Here is the production plan for your sales order
              {{ post.salesorder }}:
            </p>
            <div class="row justify-content-evenly">
              <div class="col-auto mb-3" style="max-width: 130px">
                <p>
                  <a
                    target="_blank"
                    rel="noopener"
                    :href="
                      prefix +
                      '/demandpegging/' +
                      encodeURIComponent(post.salesorder) +
                      '/?noautofilter'
                    "
                    ><img
                      :src="'/static/wizard/img/delivery_plan_thumbnail.png'"
                      style="width: 100%"
                      alt="Sales order delivery plan"
                    /><br /><b>Sales order delivery plan</b></a
                  >
                </p>
              </div>
              <div class="col-auto mb-3" style="max-width: 130px">
                <p>
                  <a
                    target="_blank"
                    rel="noopener"
                    :href="
                      prefix +
                      '/supplypath/demand/' +
                      encodeURIComponent(post.salesorder) +
                      '/?noautofilter'
                    "
                    ><img
                      :src="'/static/wizard/img/supply_path_thumbnail.png'"
                      style="width: 100%"
                      alt="Sales order supply path"
                    /><br /><b>Sales order supply path</b></a
                  >
                </p>
              </div>
              <div class="col-auto mb-3" style="max-width: 130px">
                <a
                  target="_blank"
                  rel="noopener"
                  :href="prefix + '/buffer/?noautofilter'"
                  ><img
                    :src="'/static/wizard/img/inventory_report_thumbnail.png'"
                    style="width: 100%"
                    alt="Inventory report"
                  /><br /><b>Inventory report</b></a
                >
              </div>
              <div class="col-auto mb-3" style="max-width: 130px">
                <p>
                  <a
                    target="_blank"
                    rel="noopener"
                    :href="prefix + '/resource/?noautofilter'"
                    ><img
                      :src="'/static/wizard/img/resource_report_thumbnail.png'"
                      style="width: 100%"
                      alt="Resource report"
                    /><br /><b>Resource report</b></a
                  >
                </p>
              </div>
            </div>
            <div>
              <p>Check out what we did with your input data:</p>
              <ul>
                <li
                  v-for="(msg, i) in post.messages || []"
                  :key="i"
                  style="list-style-type: square"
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
                      :href="prefix + '/wizard/quickstart/production/'"
                      @click.prevent="reset"
                      >Repeat these steps</a
                    >
                    for another sales order.
                  </p>
                </li>
                <li class="disc">
                  <p>
                    <a
                      rel="noopener"
                      class="text-decoration-underline"
                      :href="prefix + '/wizard/load/production/'"
                      target="_blank"
                      >Learn how to load Excel spreadsheets</a
                    >
                    to repeat this calculation for many sales orders.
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
import { apiFetch, useSpaStore } from '@spa';

const store = useSpaStore();
const prefix = store.prefix || '';
const step = ref(1);
const post = ref(null);
const submitting = ref(false);
const supplyPathKnown = ref(false);
const supplyCards = ref([]);

const sales = reactive({
  name: '',
  item: '',
  location: '',
  customer: '',
  quantity: 1,
  due: new Date().toISOString().slice(0, 10),
});
const salesFields = [
  { name: 'name', label: 'Name', placeholder: 'unique sales order name' },
  { name: 'item', label: 'Item', placeholder: 'item name' },
  { name: 'location', label: 'Location', placeholder: 'location name' },
  { name: 'customer', label: 'Customer', placeholder: 'customer name' },
  {
    name: 'quantity',
    label: 'Quantity',
    placeholder: 'quantity',
    type: 'number',
    min: 1,
  },
  { name: 'due', label: 'Due date', placeholder: 'due date', type: 'date' },
];

let cardId = 0;

function newCard(item, location) {
  return {
    id: ++cardId,
    item,
    location,
    buy: { supplier: '', leadtime: '' },
    make: {
      operation: `make ${item} @ ${location}`,
      duration: '',
      durationper: '',
      resource: '',
      consumed: [{ item: '', quantity: '' }],
    },
    ship: { origin: '', leadtime: '' },
  };
}

function getCookie(name) {
  const m = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return m ? decodeURIComponent(m.pop()) : '';
}

async function checkItemLocation(item, location) {
  try {
    const resp = await fetch(
      `${prefix}/wizard/supplypath/?item=${encodeURIComponent(item)}&location=${encodeURIComponent(location)}`,
      {
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      },
    );
    return await resp.json();
  } catch {
    return [];
  }
}

async function goToStep2() {
  step.value = 2;
  if (supplyCards.value.length === 0) {
    const data = await checkItemLocation(sales.item, sales.location);
    if (Array.isArray(data) && data.length) supplyPathKnown.value = true;
    else supplyCards.value.push(newCard(sales.item, sales.location));
  }
}

async function onConsumedChange(card, c) {
  if (c.item && card.location) {
    const data = await checkItemLocation(c.item, card.location);
    if (
      Array.isArray(data) &&
      !data.length &&
      !supplyCards.value.some(
        (x) => x.item === c.item && x.location === card.location,
      )
    ) {
      supplyCards.value.push(newCard(c.item, card.location));
    }
  }
}

async function onShipOriginChange(card) {
  if (card.ship.origin && card.item) {
    const data = await checkItemLocation(card.item, card.ship.origin);
    if (
      Array.isArray(data) &&
      !data.length &&
      !supplyCards.value.some(
        (x) => x.item === card.item && x.location === card.ship.origin,
      )
    ) {
      supplyCards.value.push(newCard(card.item, card.ship.origin));
    }
  }
}

async function createSupplyPath() {
  submitting.value = true;
  try {
    const payload = { ...sales };
    payload.supply = [];
    if (!supplyPathKnown.value) {
      for (const card of supplyCards.value) {
        const idx = supplyCards.value.indexOf(card);
        const buyOpen = document
          .getElementById(`collapse${idx}-buy`)
          ?.classList.contains('show');
        const makeOpen = document
          .getElementById(`collapse${idx}-produce`)
          ?.classList.contains('show');
        const shipOpen = document
          .getElementById(`collapse${idx}-ship`)
          ?.classList.contains('show');
        if (buyOpen) {
          payload.supply.push({
            type: 'PO',
            item: card.item,
            location: card.location,
            supplier: card.buy.supplier,
            leadtime: card.buy.leadtime,
          });
        } else if (makeOpen) {
          const m = {
            type: 'MO',
            item: card.item,
            location: card.location,
            operation: card.make.operation,
            duration: card.make.duration,
            durationper: card.make.durationper,
            resource: card.make.resource,
          };
          card.make.consumed.forEach((c, ci) => {
            m[`consumeditem-${ci}`] = c.item;
            m[`consumedquantity-${ci}`] = c.quantity;
          });
          payload.supply.push(m);
        } else if (shipOpen) {
          payload.supply.push({
            type: 'DO',
            item: card.item,
            location: card.location,
            origin: card.ship.origin,
            leadtime: card.ship.leadtime,
          });
        } else {
          throw new Error('Select a supply option for each item');
        }
      }
    }
    const resp = await fetch(prefix + '/wizard/quickstart/production/', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/json',
        'X-CSRFToken': getCookie('csrftoken'),
      },
      body: JSON.stringify(payload),
    });
    if (!resp.ok) throw new Error(await resp.text());
    await load();
  } catch (e) {
    window.alert(e.message || 'Error');
  } finally {
    submitting.value = false;
  }
}

async function load() {
  const data = await apiFetch('/wizard/quickstart/production/', {}, store);
  post.value = data.post || null;
}

function reset() {
  post.value = null;
  step.value = 1;
  supplyPathKnown.value = false;
  supplyCards.value = [];
  sales.name = '';
  sales.item = '';
  sales.location = '';
  sales.customer = '';
  sales.quantity = 1;
  sales.due = new Date().toISOString().slice(0, 10);
}

onMounted(load);
</script>
