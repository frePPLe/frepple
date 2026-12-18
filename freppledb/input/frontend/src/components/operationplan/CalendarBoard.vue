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
    <div v-if="loading" class="text-center mt-3">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ ttt('Failed to load calendar data.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{
        ttt('Retry')
      }}</a>
    </div>
    <div v-else>
      <!-- Calendar chrome: grouping, navigation, display mode -->
      <div class="row calendar-navbar">
        <div class="col-auto me-auto ver-align-middle">
          <span v-if="hasGrouping">
            <button
              class="dropdown-toggle form-control"
              style="width: auto"
              type="button"
              name="grouping"
              data-bs-toggle="dropdown"
            >
              {{
                grouping
                  ? ttt('Group by') + ' ' + groupingcfg[grouping]
                  : ttt('No grouping')
              }}&nbsp;&nbsp;<i class="caret"></i>
            </button>
            <ul class="dropdown-menu" aria-labelledby="grouping">
              <li>
                <a class="dropdown-item" @click="setGrouping(null)">{{
                  ttt('No grouping')
                }}</a>
              </li>
              <li v-for="(label, name) in groupingcfg" :key="name">
                <a class="dropdown-item" @click="setGrouping(name)"
                  >{{ ttt('Group by') }} {{ label }}</a
                >
              </li>
            </ul>
          </span>
        </div>
        <div class="col-1 hor-align-right ver-align-middle">
          <button
            type="button"
            class="btn btn-primary btn-sm"
            @click="move(-1)"
          >
            <i class="fa fa-chevron-left"></i>
          </button>
        </div>
        <div class="calendar-header col-2">
          {{ title }}
          <span class="badge bg-primary"
            >{{ totalEvents }}
            <span v-if="totalEvents > events.length" style="font-size: 65%"
              >{{ events.length }} {{ ttt('shown') }}</span
            >
          </span>
        </div>
        <div class="col-1 alignleft ver-align-middle">
          <button type="button" class="btn btn-primary btn-sm" @click="move(1)">
            <i class="fa fa-chevron-right"></i>
          </button>
        </div>
        <div class="col-auto ms-auto ver-align-middle">
          <div class="dropdown">
            <button
              class="form-control dropdown-toggle w-auto"
              type="button"
              aria-expanded="false"
              name="calmode"
              data-bs-toggle="dropdown"
            >
              {{ calendarmodes[calendarmode] }}&nbsp;&nbsp;<i class="caret"></i>
            </button>
            <ul class="dropdown-menu" aria-labelledby="calmode">
              <li>
                <a class="dropdown-item" @click="setCalendarMode('start')">{{
                  calendarmodes.start
                }}</a>
              </li>
              <li>
                <a class="dropdown-item" @click="setCalendarMode('end')">{{
                  calendarmodes.end
                }}</a>
              </li>
              <li>
                <a
                  class="dropdown-item"
                  @click="setCalendarMode('start_end')"
                  >{{ calendarmodes.start_end }}</a
                >
              </li>
              <li>
                <a class="dropdown-item" @click="setCalendarMode('duration')">{{
                  calendarmodes.duration
                }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Month view -->
      <div v-if="calendarMode === 'month'">
        <div>
          <table class="table table-bordered table-fixed monthview-datetable">
            <thead>
              <tr>
                <th
                  v-if="grouping && groupingdir !== 'desc'"
                  class="calendar-sort-column"
                  @click="setGroupingDir('desc')"
                >
                  {{ groupingcfg[grouping] }}&nbsp;<i
                    class="fa fa-sort-asc"
                  ></i>
                </th>
                <th
                  v-if="grouping && groupingdir === 'desc'"
                  class="calendar-sort-column"
                  @click="setGroupingDir('asc')"
                >
                  {{ groupingcfg[grouping] }}&nbsp;<i
                    class="fa fa-sort-desc"
                  ></i>
                </th>
                <th
                  v-show="showWeeks"
                  class="calendar-week-column text-center"
                  title="week number"
                >
                  #
                </th>
                <th
                  v-for="(label, i) in monthLabels"
                  :key="i"
                  class="text-center"
                >
                  <small>{{ label }}</small>
                </th>
                <th
                  class="gutter-column"
                  :style="{ width: scrollBarWidth + 'px' }"
                ></th>
              </tr>
            </thead>
          </table>
        </div>
        <div
          id="scrollmonthview"
          class="scrollable"
          :style="{ height: getHeight(45) + 'px' }"
        >
          <table class="table table-bordered table-fixed monthview-datetable">
            <tbody v-for="cat in categories" :key="cat">
              <tr
                v-for="(row, index) in monthRows"
                :key="index"
                :data-row="cat"
              >
                <td v-if="grouping && index === 0" :rowspan="monthRows.length">
                  {{ cat }}
                </td>
                <td v-show="showWeeks" class="calendar-week-column text-center">
                  <small>{{ row.week }}</small>
                </td>
                <td
                  v-for="cell in row.days"
                  :key="cell.key"
                  class="text-center datecell"
                  :class="{ 'calendar-outside': cell.secondary }"
                  :data-date="cell.key"
                  @dragover.prevent
                  @drop="onDrop($event, cell.key)"
                >
                  <div>
                    <p>
                      <strong>{{ cell.label }}</strong>
                    </p>
                    <div
                      v-for="opplan in cardsFor(cell.date, cat)"
                      :key="opplan.id || opplan.reference"
                      class="card-month"
                      @click="selectCard(opplan)"
                      @dragstart="onDragStart($event, opplan, cell.key)"
                    >
                      <calendar-card
                        :opplan="opplan"
                        :mode="calModeName"
                        :calendarmode="calendarmode"
                        :editable="editable"
                        :dt="cell"
                        :change-card="changeCard"
                      />
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Week view -->
      <div v-else-if="calendarMode === 'week'">
        <div>
          <table class="table table-bordered table-fixed weekview-header">
            <thead>
              <tr>
                <th
                  v-if="grouping && groupingdir !== 'desc'"
                  class="calendar-sort-column"
                  @click="setGroupingDir('desc')"
                >
                  {{ groupingcfg[grouping] }}&nbsp;<i
                    class="fa fa-sort-asc"
                  ></i>
                </th>
                <th
                  v-if="grouping && groupingdir === 'desc'"
                  class="calendar-sort-column"
                  @click="setGroupingDir('asc')"
                >
                  {{ groupingcfg[grouping] }}&nbsp;<i
                    class="fa fa-sort-desc"
                  ></i>
                </th>
                <th
                  v-for="cell in weekCells"
                  :key="cell.key"
                  class="text-center weekview-header-label"
                >
                  {{ cell.label }}
                </th>
                <th
                  class="gutter-column"
                  :style="{ width: scrollBarWidth + 'px' }"
                ></th>
              </tr>
            </thead>
          </table>
        </div>
        <div
          id="scrollweekview"
          class="scrollable"
          :style="{ height: getHeight(60) + 'px' }"
        >
          <table class="table table-bordered table-fixed">
            <tbody>
              <tr v-for="cat in categories" :key="cat" :data-row="cat">
                <td v-if="grouping">{{ cat }}</td>
                <td
                  v-for="cell in weekCells"
                  :key="cell.key"
                  class="datecell"
                  :data-date="cell.key"
                  @dragover.prevent
                  @drop="onDrop($event, cell.key)"
                >
                  <div
                    v-for="opplan in cardsFor(cell.date, cat)"
                    :key="opplan.id || opplan.reference"
                    class="card-month"
                    @click="selectCard(opplan)"
                    @dragstart="onDragStart($event, opplan, cell.key)"
                  >
                    <calendar-card
                      :opplan="opplan"
                      :mode="calModeName"
                      :calendarmode="calendarmode"
                      :editable="editable"
                      :dt="cell"
                      :change-card="changeCard"
                    />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Day view -->
      <div v-else>
        <div
          id="scrolldayview"
          class="scrollable"
          :style="{ height: getHeight(25) + 'px' }"
        >
          <table class="table table-bordered table-fixed">
            <tbody>
              <tr v-for="cat in categories" :key="cat" :data-row="cat">
                <td v-if="grouping">{{ cat }}</td>
                <td class="datecell" :data-date="dateKey(dayDate)">
                  <div>
                    <div
                      v-for="opplan in cardsFor(dayDate, cat)"
                      :key="opplan.id || opplan.reference"
                      class="card-month"
                      @click="selectCard(opplan)"
                    >
                      <calendar-card
                        :opplan="opplan"
                        :mode="calModeName"
                        :calendarmode="calendarmode"
                        :editable="editable"
                        :dt="{ date: dayDate }"
                        :change-card="changeCard"
                      />
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { operationplanService } from '@input/services/operationplanService.js';
import {
  getPreference,
  setPreferences,
  refreshFromDataResponse,
} from '@input/services/preferences.js';
import { ttt } from '@spa/common/vueI18n.js';
import CalendarCard from './CalendarCard.vue';
import {
  calendarTitle,
  dateKey,
  displayEvent,
  formatInventoryStatus,
  getDates,
  getRange,
  isoWeekNumberMonth,
  legacyCalendarParam,
  monthDayLabel,
  moveAnchor,
  overlapsRange,
  sortByStart,
  startOfDay,
  weekHeaderLabel,
  weekdayLabel,
} from './calendarUtils.js';
import { recordChange } from './boardState';

const props = defineProps({
  reportPath: { type: String, required: true },
  search: { type: String, default: '' },
  calendarMode: { type: String, default: 'month' },
  anchorDate: { type: String, default: null },
  defaultCalendarmode: { type: String, default: 'duration' },
  horizonStart: { type: String, default: null },
  horizonEnd: { type: String, default: null },
  editable: { type: Boolean, default: false },
  store: { type: Object, default: null },
  height: { type: Number, default: null },
});

const calModeName = computed(() => 'calendar' + props.calendarMode);
const loading = ref(true);
const error = ref(null);
const events = ref([]);
const totalEvents = ref(0);
const selected = ref(null);
const scrollBarWidth = ref(getScrollBarWidth());
const showWeeks = ref(true);
const groupingcfg = ref({});
const hasGrouping = computed(() => Object.keys(groupingcfg.value).length > 0);

const savedPrefs = (typeof window !== 'undefined' && window.preferences) || {};
const grouping = ref(
  savedPrefs.grouping ?? getPreference('grouping', null) ?? null,
);
const groupingdir = ref(
  savedPrefs.groupingdir || getPreference('groupingdir', 'asc') || 'asc',
);
const calendarmode = ref(
  savedPrefs.calendarmode ||
    getPreference('calendarmode', null) ||
    props.defaultCalendarmode ||
    'duration',
);

const calendarmodes = computed(() => ({
  start: ttt('View start events'),
  end: ttt('View end events'),
  start_end: ttt('View start and end events'),
  duration: ttt('View full duration'),
}));

function initialDate() {
  if (props.anchorDate) {
    const d = new Date(props.anchorDate);
    if (!Number.isNaN(d.getTime())) return startOfDay(d);
  }
  if (typeof window !== 'undefined' && window.currentdate) {
    const d = new Date(window.currentdate);
    if (!Number.isNaN(d.getTime())) return startOfDay(d);
  }
  return startOfDay(new Date());
}

const currentCalendarDate = ref(initialDate());

const range = computed(() =>
  getRange(calModeName.value, currentCalendarDate.value),
);
const title = computed(() => calendarTitle(calModeName.value, range.value));
const dayDate = computed(() => range.value.start);
const monthLabels = computed(() =>
  getDates(range.value.start, 7).map((d) => weekdayLabel(d)),
);
const weekCells = computed(() =>
  getDates(range.value.start, 7).map((d) => ({
    date: d,
    key: dateKey(d),
    label: weekHeaderLabel(d),
  })),
);

const monthRows = computed(() => {
  const days = getDates(range.value.start, 42);
  const startDate = range.value.start;
  const date = startDate.getDate();
  const month = (startDate.getMonth() + (date !== 1 ? 1 : 0)) % 12;
  const cells = days.map((d) => ({
    date: d,
    key: dateKey(d),
    label: monthDayLabel(d),
    secondary: d.getMonth() !== month,
  }));
  const rows = [];
  for (let w = 0; w < 6; w++) {
    const rowDays = cells.slice(w * 7, w * 7 + 7);
    rows.push({ days: rowDays, week: isoWeekNumberMonth(rowDays[3].date) });
  }
  return rows;
});

const overlapping = computed(() =>
  events.value.filter((ev) => overlapsRange(ev, range.value)),
);

const categories = computed(() => {
  if (!grouping.value) return ['dummy'];
  const keys = [];
  for (const ev of overlapping.value) {
    const v = ev[grouping.value];
    if (v !== undefined && !keys.includes(v)) keys.push(v);
  }
  return groupingdir.value === 'desc' ? keys.sort().reverse() : keys.sort();
});

function cardsFor(day, cat) {
  if (!(day instanceof Date)) return [];
  return overlapping.value
    .filter(
      (ev) =>
        (!grouping.value || (ev[grouping.value] || '') === (cat || '')) &&
        displayEvent(ev, day, calendarmode.value, range.value),
    )
    .sort(sortByStart);
}

function getScrollBarWidth() {
  try {
    const outer = document.createElement('div');
    outer.style.visibility = 'hidden';
    outer.style.width = '100px';
    outer.style.msOverflowStyle = 'scrollbar';
    document.body.appendChild(outer);
    const widthNoScroll = outer.offsetWidth;
    outer.style.overflow = 'scroll';
    const inner = document.createElement('div');
    inner.style.width = '100%';
    outer.appendChild(inner);
    const widthWithScroll = inner.offsetWidth;
    outer.parentNode.removeChild(outer);
    return widthNoScroll - widthWithScroll;
  } catch {
    return 0;
  }
}

function getHeight(headerheight) {
  if (props.height) {
    return Math.max(150, props.height - headerheight);
  }
  const prefs = (typeof window !== 'undefined' && window.preferences) || {};
  const $ = typeof window !== 'undefined' ? window.jQuery : undefined;
  if (prefs.details && prefs.details !== 'bottom' && $) {
    const el = $('#content-main');
    return Math.max(
      150,
      $(window).height() - el.offset().top - headerheight - 40,
    );
  } else if (prefs && prefs.height) {
    return prefs.height - headerheight;
  }
  return 220 - headerheight;
}

function backendPath() {
  const base = (props.store && props.store.base) || '/spa';
  const prefix = (props.store && props.store.prefix) || '';
  if (props.reportPath === base || props.reportPath.startsWith(base + '/')) {
    return prefix + props.reportPath.slice(base.length);
  }
  return prefix + props.reportPath;
}

function normalizeRow(x) {
  const row = { ...x };
  row.type =
    row.operationplan__type ||
    row.type ||
    (typeof window !== 'undefined'
      ? window.default_operationplan_type
      : undefined);
  if (Object.prototype.hasOwnProperty.call(row, 'enddate'))
    row.enddate = new Date(row.enddate);
  if (Object.prototype.hasOwnProperty.call(row, 'operationplan__enddate')) {
    row.operationplan__enddate = new Date(row.operationplan__enddate);
    row.enddate = row.operationplan__enddate;
  }
  if (Object.prototype.hasOwnProperty.call(row, 'startdate'))
    row.startdate = new Date(row.startdate);
  if (Object.prototype.hasOwnProperty.call(row, 'operationplan__startdate')) {
    row.operationplan__startdate = new Date(row.operationplan__startdate);
    row.startdate = row.operationplan__startdate;
  }
  if (Object.prototype.hasOwnProperty.call(row, 'quantity'))
    row.quantity = parseFloat(row.quantity);
  if (Object.prototype.hasOwnProperty.call(row, 'operationplan__quantity'))
    row.operationplan__quantity = parseFloat(row.operationplan__quantity);
  if (Object.prototype.hasOwnProperty.call(row, 'quantity_completed'))
    row.quantity_completed = parseFloat(row.quantity_completed);
  if (
    Object.prototype.hasOwnProperty.call(
      row,
      'operationplan__quantity_completed',
    )
  )
    row.operationplan__quantity_completed = parseFloat(
      row.operationplan__quantity_completed,
    );
  if (Object.prototype.hasOwnProperty.call(row, 'operationplan__status'))
    row.status = row.operationplan__status;
  if (Object.prototype.hasOwnProperty.call(row, 'operationplan__origin'))
    row.origin = row.operationplan__origin;
  [row.color, row.inventory_status] = formatInventoryStatus(row);
  if (row.id === undefined && row.operationplan__reference !== undefined)
    row.id = row.operationplan__reference;
  if (row.reference === undefined && row.operationplan__reference !== undefined)
    row.reference = row.operationplan__reference;
  return row;
}

async function load() {
  loading.value = true;
  error.value = null;
  try {
    const raw = props.search || '';
    const params = new URLSearchParams(
      raw.startsWith('?') ? raw.slice(1) : raw,
    );
    params.set('format', 'calendar');
    params.set('calendarstart', legacyCalendarParam(range.value.start));
    params.set('calendarend', legacyCalendarParam(range.value.end));
    const prefs = (typeof window !== 'undefined' && window.preferences) || {};
    if (!params.has('sidx') && prefs.sidx) params.set('sidx', prefs.sidx);
    if (!params.has('sord') && prefs.sord) params.set('sord', prefs.sord);
    if (!params.has('filters')) {
      const f =
        (typeof window !== 'undefined' &&
          (window.thefilter || window.initialfilter)) ||
        null;
      if (f)
        params.set('filters', typeof f === 'string' ? f : JSON.stringify(f));
    }
    const endpoint = `${backendPath()}?${params.toString()}`.replace(/^\//, '');
    const response = await operationplanService.getCalendarData(endpoint);
    const data =
      response && response.responseData ? response.responseData : response;
    const payload = data && data.value !== undefined ? data.value : data;
    const rows = (payload && payload.rows) || [];
    totalEvents.value = (payload && payload.records) || rows.length;
    // Same envelope as table mode: refresh the cached preferences
    // (and menu sync) so changes from other screens show up here.
    refreshFromDataResponse(payload, window.reportkey);
    events.value = rows.map(normalizeRow).filter((r) => r.reference || r.id);
    if (selected.value && !events.value.some((e) => e === selected.value))
      selected.value = null;
  } catch (e) {
    error.value = e;
  } finally {
    loading.value = false;
  }
}

function move(dir) {
  currentCalendarDate.value = moveAnchor(
    calModeName.value,
    currentCalendarDate.value,
    dir,
  );
  load();
}

function setGrouping(g) {
  grouping.value = g;
  setPreferences({ grouping: g });
  load();
}

function setGroupingDir(g) {
  groupingdir.value = g;
  setPreferences({ groupingdir: g });
}

function setCalendarMode(m) {
  calendarmode.value = m;
  setPreferences({ calendarmode: m });
}

function enableSaveUndo() {
  if (typeof document === 'undefined') return;
  const save = document.getElementById('save');
  const undo = document.getElementById('undo');
  if (save) {
    save.classList.remove('btn-primary', 'btn-danger');
    save.classList.add('btn-danger');
    save.disabled = false;
  }
  if (undo) {
    undo.classList.remove('btn-primary', 'btn-danger');
    undo.classList.add('btn-danger');
    undo.disabled = false;
  }
}

function changeCard(opplan, field, oldvalue, newvalue) {
  if (!Object.prototype.hasOwnProperty.call(opplan, field + 'Original')) {
    opplan[field + 'Original'] = oldvalue;
  }
  opplan.dirty = true;
  if (!opplan.__dirty) opplan.__dirty = {};
  opplan.__dirty[field] = true;
  if (newvalue !== undefined) opplan[field] = newvalue;
  const reference = opplan.id || opplan.reference;
  recordChange(reference, field, newvalue, {
    hasOperationplanReference: Object.prototype.hasOwnProperty.call(
      opplan,
      'operationplan__reference',
    ),
  });
  enableSaveUndo();
}

function selectCard(opplan) {
  if (selected.value) {
    if (
      selected.value.reference &&
      selected.value.reference === opplan.reference &&
      opplan.selected
    ) {
      return;
    }
    if (
      selected.value.operationplan__reference &&
      selected.value.operationplan__reference === opplan.reference &&
      opplan.selected
    ) {
      return;
    }
    delete selected.value.selected;
  }
  opplan.selected = true;
  selected.value = opplan;
  const reference = opplan.reference || opplan.id;
  const host =
    typeof document !== 'undefined' ? document.getElementById('app') : null;
  if (host) {
    host.dispatchEvent(
      new CustomEvent('singleSelect', {
        detail: {
          execute: 'displayInfo',
          reference,
          selectedRows: [reference],
          selectedReferences: [reference],
          status: true,
        },
      }),
    );
  }
  for (const id of ['delete_selected', 'copy_selected', 'edit_selected']) {
    const el = document.getElementById(id);
    if (el) el.disabled = false;
  }
}

/* ---- drag and drop (month & week only, editable) ---- */

function onDragStart(e, opplan, dateStr) {
  if (!props.editable || props.calendarMode === 'day') {
    e.preventDefault();
    return;
  }
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('dragstart', dateStr);
  e.dataTransfer.setData(
    'dragreference',
    String(opplan.id || opplan.reference),
  );
  const rowEl =
    e.target && e.target.closest ? e.target.closest('[data-row]') : null;
  e.dataTransfer.setData(
    'dragrow',
    rowEl ? rowEl.getAttribute('data-row') : '',
  );
  e.stopPropagation();
}

function onDrop(e, dateStr) {
  if (!props.editable || props.calendarMode === 'day') return;
  const dragstart = new Date(e.dataTransfer.getData('dragstart'));
  const dragend = new Date(dateStr);
  const dragreference = e.dataTransfer.getData('dragreference');
  const rowDragStart = e.dataTransfer.getData('dragrow');
  const rowEl =
    e.target && e.target.closest ? e.target.closest('[data-row]') : null;
  let rowDragEnd = rowEl ? rowEl.getAttribute('data-row') : rowDragStart;

  if (
    grouping.value === 'resource' &&
    rowDragStart === rowDragEnd &&
    dragstart.getTime() === dragend.getTime()
  ) {
    e.preventDefault();
    return;
  } else if (
    grouping.value !== 'resource' &&
    dragstart.getTime() === dragend.getTime()
  ) {
    e.preventDefault();
    rowDragEnd = rowDragStart;
    return;
  }

  for (const card of events.value) {
    if ((card.id || card.reference) != dragreference) continue;
    const hasPlain = (f) => Object.prototype.hasOwnProperty.call(card, f);
    const isS = isStartLike(card, dragstart);
    const isE = isEndLike(card, dragstart);
    if (isS) {
      if (hasPlain('operationplan__startdate')) {
        changeCard(
          card,
          'operationplan__startdate',
          card.operationplan__startdate,
          dragend,
        );
        card.operationplan__startdate = dragend;
        card.startdate = dragend;
        if (card.operationplan__enddate < dragend)
          card.operationplan__enddate = dragend;
      } else if (hasPlain('startdate')) {
        changeCard(card, 'startdate', card.startdate, dragend);
        card.startdate = dragend;
        if (card.enddate < dragend) card.enddate = dragend;
      }
    } else if (isE) {
      if (hasPlain('operationplan__enddate')) {
        changeCard(
          card,
          'operationplan__enddate',
          card.operationplan__enddate,
          dragend,
        );
        card.operationplan__enddate = dragend;
        card.enddate = dragend;
        if (card.operationplan__startdate > dragend)
          card.operationplan__startdate = dragend;
      } else if (hasPlain('enddate')) {
        changeCard(card, 'enddate', card.enddate, dragend);
        card.enddate = dragend;
        if (card.startdate > dragend) card.startdate = dragend;
      }
    } else {
      const delta = (dragend - dragstart) / 86400000.0;
      if (hasPlain('operationplan__startdate')) {
        const newstart = new Date(card.operationplan__startdate);
        newstart.setDate(card.operationplan__startdate.getDate() + delta);
        changeCard(
          card,
          'operationplan__startdate',
          card.operationplan__startdate,
          newstart,
        );
        card.operationplan__startdate = newstart;
        card.startdate = newstart;
        if (card.operationplan__enddate < newstart)
          card.operationplan__enddate = dragend;
      } else if (hasPlain('startdate')) {
        const newstart = new Date(card.startdate);
        newstart.setDate(card.startdate.getDate() + delta);
        changeCard(card, 'startdate', card.startdate, newstart);
        card.startdate = newstart;
        if (card.enddate < newstart) card.enddate = newstart;
      }
    }
    if (rowDragStart !== rowDragEnd && card.resource == rowDragStart) {
      changeCard(card, 'resource', card.resource, rowDragEnd);
      card.resource = rowDragEnd;
    }
    break;
  }
  e.preventDefault();
}

function isStartLike(card, dt) {
  const d = card.startdate || card.operationplan__startdate;
  if (!d) return false;
  const dd = new Date(d);
  return (
    dd.getFullYear() === dt.getFullYear() &&
    dd.getMonth() === dt.getMonth() &&
    dd.getDate() === dt.getDate()
  );
}

function isEndLike(card, dt) {
  let d = card.enddate || card.operationplan__enddate;
  if (!d) return false;
  d = new Date(d);
  const s = card.startdate || card.operationplan__startdate;
  if (s && d > new Date(s)) d = new Date(d - 1);
  return (
    d.getFullYear() === dt.getFullYear() &&
    d.getMonth() === dt.getMonth() &&
    d.getDate() === dt.getDate()
  );
}

function onReload() {
  load();
}

watch(
  () => props.calendarMode,
  () => {
    currentCalendarDate.value = initialDate();
    load();
  },
);
watch(
  () => props.search,
  () => load(),
);

function onPreferencesSynced(e) {
  const detail = e?.detail;
  if (!detail || detail.preferenceKey !== window.reportkey) return;
  const patch = detail.patch || {};
  const prefs = detail.document || {};
  if (Object.prototype.hasOwnProperty.call(patch, 'grouping')) {
    grouping.value = prefs.grouping ?? null;
  }
  if (Object.prototype.hasOwnProperty.call(patch, 'groupingdir')) {
    groupingdir.value = prefs.groupingdir || 'asc';
  }
  if (Object.prototype.hasOwnProperty.call(patch, 'calendarmode')) {
    calendarmode.value =
      prefs.calendarmode ||
      props.defaultCalendarmode ||
      'duration';
  }
}

onMounted(() => {
  groupingcfg.value =
    (typeof window !== 'undefined' && window.groupingcfg) || {};
  scrollBarWidth.value = getScrollBarWidth();
  window.addEventListener('spa-board-reload', onReload);
  document.addEventListener('preferences:synced', onPreferencesSynced);
  load();
});

onBeforeUnmount(() => {
  window.removeEventListener('spa-board-reload', onReload);
  document.removeEventListener('preferences:synced', onPreferencesSynced);
});
</script>
