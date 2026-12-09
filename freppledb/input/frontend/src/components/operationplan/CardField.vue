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
  <p v-if="visible" :class="{ dirty: isDirty }">
    <template v-if="editable && isSelected">
      <input
        v-if="kind === 'quantity'"
        class="form-control"
        type="number"
        step="0"
        min="0"
        :value="value"
        @focus="oldValue = value"
        @change="onChange($event.target.value)"
      />
      <input
        v-else-if="kind === 'date'"
        class="form-control"
        type="date"
        :value="inputDate(value)"
        @focus="oldValue = value"
        @change="onChange($event.target.value)"
      />
      <input
        v-else-if="kind === 'datetime'"
        class="form-control"
        type="datetime-local"
        :value="inputDate(value)"
        @focus="oldValue = value"
        @change="onChange($event.target.value)"
      />
      <input
        v-else
        class="form-control"
        :value="value"
        @focus="oldValue = value"
        @change="onChange($event.target.value)"
      />
    </template>
    <span v-else>{{ display }}</span>
  </p>
</template>

<script setup>
import { computed, ref } from 'vue';
import { formatDate, formatDateTime, formatNumber } from './calendarUtils.js';

const props = defineProps({
  opplan: { type: Object, required: true },
  field: { type: String, required: true },
  kind: { type: String, default: 'quantity' },
  editable: { type: Boolean, default: false },
  changeCard: { type: Function, required: true },
});

const oldValue = ref(undefined);

const pField = computed(() =>
  Object.prototype.hasOwnProperty.call(
    props.opplan,
    'operationplan__' + props.field,
  )
    ? 'operationplan__' + props.field
    : props.field,
);

const isSelected = computed(() => !!props.opplan.selected);

const isDirty = computed(
  () => !!(props.opplan.__dirty && props.opplan.__dirty[pField.value]),
);

const value = computed(() => props.opplan[pField.value]);

const visible = computed(() => {
  if (props.kind !== 'remark') return true;
  return !!(value.value || (props.editable && isSelected.value));
});

const display = computed(() => {
  if (props.kind === 'quantity') {
    return formatNumber(value.value !== undefined ? value.value : 0);
  }
  if (props.kind === 'datetime') return formatDateTime(value.value);
  return formatDate(value.value);
});

function pad(n) {
  return String(n).padStart(2, '0');
}

function inputDate(d) {
  if (!d) return '';
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return '';
  const datePart = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  if (props.kind === 'date') return datePart;
  return `${datePart}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
}

function onChange(nv) {
  props.changeCard(props.opplan, pField.value, oldValue.value, nv);
}
</script>
