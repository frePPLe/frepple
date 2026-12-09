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
  <div
    class="card"
    :class="{
      'calendar-event-inner':
        (mode === 'calendarweek' || mode === 'calendarday') &&
        calendarmode === 'duration',
      active: !!opplan.selected,
      dirty: !!opplan.dirty,
    }"
    :style="{ 'overflow-y': 'hidden', 'background-color': opplan.color }"
    :data-reference="opplan.id || opplan.reference"
    :draggable="editable"
  >
    <!-- Purchase order -->
    <div v-if="type === 'PO'">
      <p>
        <span
          v-if="opplan.dirty && !opplan.selected"
          class="badge bg-danger float-end"
          >{{ t('unsaved') }}</span
        >
        <i v-if="isStart(opplan, dt)" class="fa fa-step-backward"></i>&nbsp;
        <i
          class="fa fa-shopping-cart"
          data-bs-toggle="tooltip"
          data-bs-html="true"
          :title="t('Purchase Order')"
        ></i
        >&nbsp;
        <strong>{{
          opplan.operationplan__reference || opplan.reference
        }}</strong
        >&nbsp;
        <i v-if="isEnd(opplan, dt)" class="fa fa-step-forward"></i>&nbsp;
        <i
          v-if="!showStatusButtons"
          :class="statusIconClass"
          aria-hidden="true"
        ></i>
        <span v-if="showStatusButtons" class="btn-group" role="group">
          <template v-for="st in statuses" :key="st">
            <button
              v-if="!hasOperationplanStatus"
              type="button"
              class="btn btn-sm btn-primary"
              :class="{ active: opplan.status === st }"
              data-bs-toggle="tooltip"
              data-bs-html="true"
              :title="t(st)"
              @click.stop="setStatus('status', opplan.status, st)"
            >
              <i :class="statusButtonIcon(st)"></i>
            </button>
            <button
              v-else
              type="button"
              class="btn btn-sm btn-primary"
              :class="{ active: opplan.operationplan__status === st }"
              data-bs-toggle="tooltip"
              data-bs-html="true"
              :title="t(st)"
              @click.stop="
                setStatus(
                  'operationplan__status',
                  opplan.operationplan__status,
                  st,
                )
              "
            >
              <i :class="statusButtonIcon(st)"></i>
            </button>
          </template>
        </span>
      </p>
      <p>
        {{ opplan.item__name || opplan.item }}&nbsp;
        <a :href="link('item', opplan.item__name || opplan.item)" @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p
        v-if="
          opplan.item__description || opplan.operationplan__item__description
        "
      >
        {{
          opplan.item__description || opplan.operationplan__item__description
        }}&nbsp;
      </p>
      <p>
        {{ opplan.location }}&nbsp;
        <a :href="link('location', opplan.location)" @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p>
        {{ opplan.operationplan__supplier || opplan.supplier }}&nbsp;
        <a :href="link('supplier', opplan.supplier)" @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <card-field
        field="quantity"
        kind="quantity"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="startdate"
        kind="date"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="enddate"
        kind="date"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="remark"
        kind="remark"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
    </div>

    <!-- Distribution order -->
    <div v-else-if="type === 'DO'">
      <p>
        <span
          v-if="opplan.dirty && !opplan.selected"
          class="badge bg-danger float-end"
          >{{ t('unsaved') }}</span
        >
        <i v-if="isStart(opplan, dt)" class="fa fa-step-backward"></i>&nbsp;
        <i
          class="fa fa-truck"
          data-bs-toggle="tooltip"
          data-bs-html="true"
          :title="t('Distribution Order')"
        ></i
        >&nbsp;
        <strong>{{
          opplan.operationplan__reference || opplan.reference
        }}</strong
        >&nbsp;
        <i v-if="isEnd(opplan, dt)" class="fa fa-step-forward"></i>&nbsp;
        <i
          v-if="!showStatusButtons"
          :class="statusIconClass"
          aria-hidden="true"
        ></i>
        <span v-if="showStatusButtons" class="btn-group" role="group">
          <template v-for="st in statuses" :key="st">
            <button
              v-if="!hasOperationplanStatus"
              type="button"
              class="btn btn-sm btn-primary"
              :class="{ active: opplan.status === st }"
              :title="t(st)"
              @click.stop="setStatus('status', opplan.status, st)"
            >
              <i :class="statusButtonIcon(st)"></i>
            </button>
            <button
              v-else
              type="button"
              class="btn btn-sm btn-primary"
              :class="{ active: opplan.operationplan__status === st }"
              :title="t(st)"
              @click.stop="
                setStatus(
                  'operationplan__status',
                  opplan.operationplan__status,
                  st,
                )
              "
            >
              <i :class="statusButtonIcon(st)"></i>
            </button>
          </template>
        </span>
      </p>
      <p>
        {{ opplan.item__name || opplan.item }}&nbsp;
        <a :href="link('item', opplan.item__name || opplan.item)" @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p
        v-if="
          opplan.item__description || opplan.operationplan__item__description
        "
      >
        {{
          opplan.item__description || opplan.operationplan__item__description
        }}&nbsp;
      </p>
      <p>
        {{ opplan.operationplan__origin || opplan.origin }}&nbsp;
        <a
          :href="
            link('location', opplan.operationplan__origin || opplan.origin)
          "
          @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p>
        {{
          opplan.destination ||
          opplan.operationplan__destination ||
          opplan.operationplan__location ||
          opplan.location
        }}&nbsp;
        <a
          :href="
            link(
              'location',
              opplan.destination ||
                opplan.operationplan__destination ||
                opplan.operationplan__location ||
                opplan.location,
            )
          "
          @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <card-field
        field="quantity"
        kind="quantity"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="startdate"
        kind="date"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="enddate"
        kind="date"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="remark"
        kind="remark"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
    </div>

    <!-- Manufacturing / work order -->
    <div v-else-if="type === 'MO' || type === 'WO'">
      <p>
        <span
          v-if="opplan.dirty && !opplan.selected"
          class="badge bg-danger float-end"
          >{{ t('unsaved') }}</span
        >
        <i v-if="isStart(opplan, dt)" class="fa fa-step-backward"></i>&nbsp;
        <i
          class="fa fa-wrench"
          data-bs-toggle="tooltip"
          data-bs-html="true"
          :title="t('Manufacturing Order')"
        ></i
        >&nbsp;
        <strong>{{
          opplan.operationplan__reference || opplan.reference
        }}</strong
        >&nbsp;
        <i v-if="isEnd(opplan, dt)" class="fa fa-step-forward"></i>&nbsp;
        <i
          v-if="!showStatusButtons"
          :class="statusIconClass"
          aria-hidden="true"
        ></i>
        <span v-if="showStatusButtons" class="btn-group" role="group">
          <template v-for="st in statuses" :key="st">
            <button
              v-if="!hasOperationplanStatus"
              type="button"
              class="btn btn-sm btn-primary"
              :class="{ active: opplan.status === st }"
              :title="t(st)"
              @click.stop="setStatus('status', opplan.status, st)"
            >
              <i :class="statusButtonIcon(st)"></i>
            </button>
            <button
              v-else
              type="button"
              class="btn btn-sm btn-primary"
              :class="{ active: opplan.operationplan__status === st }"
              :title="t(st)"
              @click.stop="
                setStatus(
                  'operationplan__status',
                  opplan.operationplan__status,
                  st,
                )
              "
            >
              <i :class="statusButtonIcon(st)"></i>
            </button>
          </template>
        </span>
      </p>
      <p v-if="opplan.item__name || opplan.operationplan__item__name">
        {{ opplan.item__name || opplan.operationplan__item__name }}&nbsp;
        <a
          :href="
            link('item', opplan.item__name || opplan.operationplan__item__name)
          "
          @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p
        v-if="
          opplan.item__description || opplan.operationplan__item__description
        "
      >
        {{
          opplan.item__description || opplan.operationplan__item__description
        }}&nbsp;
      </p>
      <p>
        {{
          opplan.operationplan__name ||
          opplan.operationplan__operation__name ||
          opplan.operation
        }}&nbsp;
        <a
          :href="
            link(
              'operation',
              opplan.operationplan__name ||
                opplan.operationplan__operation__name ||
                opplan.operation,
            )
          "
          @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p
        v-if="
          opplan.operation__description ||
          opplan.operationplan__operation__description
        "
      >
        {{
          opplan.operation__description ||
          opplan.operationplan__operation__description
        }}&nbsp;
      </p>
      <card-field
        field="quantity"
        kind="quantity"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="quantity_completed"
        kind="quantity"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="startdate"
        kind="datetime"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="enddate"
        kind="datetime"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
      <card-field
        field="remark"
        kind="remark"
        :opplan="opplan"
        :editable="editable"
        :change-card="changeCard"
      />
    </div>

    <!-- Stock -->
    <div v-else-if="type === 'STCK'" data-no-drag>
      <p>
        <i
          class="fa fa-box"
          data-bs-toggle="tooltip"
          data-bs-html="true"
          :title="t('Stock')"
        ></i
        >&nbsp; <strong>{{ opplan.item__name }} @ {{ opplan.location }}</strong
        >&nbsp;
        <a
          :href="
            link(
              'buffer',
              (opplan.item__name || opplan.item) + ' @ ' + opplan.location,
            )
          "
          @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p
        v-if="
          opplan.item__description || opplan.operationplan__item__description
        "
      >
        {{
          opplan.item__description || opplan.operationplan__item__description
        }}&nbsp;
      </p>
      <p>
        {{ formatNumber(opplan.operationplan__quantity || opplan.quantity) }}
      </p>
    </div>

    <!-- Delivery -->
    <div v-else-if="type === 'DLVR'" data-no-drag>
      <p>
        <i
          class="fa fa-truck"
          data-bs-toggle="tooltip"
          data-bs-html="true"
          :title="t('Delivery')"
        ></i
        >&nbsp;
        <strong>{{
          opplan.demands && opplan.demands[0] ? opplan.demands[0][1] : ''
        }}</strong>
      </p>
      <p v-if="opplan.item__name">
        {{ opplan.item }}&nbsp;
        <a :href="link('item', opplan.item__name)" @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p
        v-if="
          opplan.item__description || opplan.operationplan__item__description
        "
      >
        {{
          opplan.item__description || opplan.operationplan__item__description
        }}&nbsp;
      </p>
      <p>
        {{ opplan.location }}&nbsp;
        <a :href="link('location', opplan.location)" @click.stop
          ><i class="fa fa-caret-right"></i
        ></a>
      </p>
      <p>{{ formatDate(opplan.operationplan__enddate || opplan.enddate) }}</p>
      <p>
        {{ formatNumber(opplan.operationplan__quantity || opplan.quantity) }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import CardField from './CardField.vue';
import {
  formatDate,
  formatNumber,
  isStart as isStartFn,
  isEnd as isEndFn,
} from './calendarUtils.js';
import { t as translate } from '@spa';

const props = defineProps({
  opplan: { type: Object, required: true },
  mode: { type: String, default: 'calendarmonth' },
  calendarmode: { type: String, default: 'duration' },
  editable: { type: Boolean, default: false },
  dt: { type: Object, required: true },
  changeCard: { type: Function, required: true },
});

const statuses = ['proposed', 'approved', 'confirmed', 'completed', 'closed'];

const type = computed(
  () => props.opplan.type || props.opplan.operationplan__type,
);
const hasOperationplanStatus = computed(() =>
  Object.prototype.hasOwnProperty.call(props.opplan, 'operationplan__status'),
);
const showStatusButtons = computed(
  () => props.editable && !!props.opplan.selected,
);

function t(s) {
  return translate(s);
}

function isStart(opplan, dt) {
  return isStartFn(opplan, dt);
}

function isEnd(opplan, dt) {
  return isEndFn(opplan, dt);
}

function statusButtonIcon(s) {
  switch (s) {
    case 'approved':
      return 'fa fa-unlock-alt';
    case 'confirmed':
      return 'fa fa-lock';
    case 'completed':
      return 'fa fa-check';
    case 'closed':
      return 'fa fa-times';
    default:
      return 'fa fa-unlock';
  }
}

const statusIconClass = computed(() =>
  statusButtonIcon(props.opplan.status || props.opplan.operationplan__status),
);

function adminEscape(v) {
  if (
    typeof window !== 'undefined' &&
    typeof window.admin_escape === 'function'
  ) {
    return window.admin_escape(v);
  }
  return encodeURIComponent(v == null ? '' : v);
}

function link(model, name) {
  const prefix = (typeof window !== 'undefined' && window.url_prefix) || '';
  return `${prefix}/detail/input/${model}/${adminEscape(name)}/`;
}

function setStatus(field, oldvalue, newvalue) {
  props.changeCard(props.opplan, field, oldvalue, newvalue);
}
</script>
