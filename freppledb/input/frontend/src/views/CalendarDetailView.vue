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
  <frepple-grid
    :meta="meta"
    :origin="origin"
    :search="search"
    :post-title="t('detail')"
    help-url="user-interface/plan-analysis/calendar-detail.html"
    :save-callback="refreshAll"
    @grid-ready="onGridReady"
    @row-selected="onRowSelected"
  >
    <template #before-table>
      <div ref="chartHostEl">
        <div class="row">
          <!-- Focus/context charts: owned by Vue via template refs. The renderer
               mounts scoped to these elements instead of getElementById. -->
          <div
            ref="focusGraphEl"
            data-d3-focus
            id="focusgraph"
            style="clear: both; height: 210px; padding: 10px"
          ></div>
        </div>
        <div class="row">
          <div
            ref="contextGraphEl"
            data-d3-context
            id="contextgraph"
            style="clear: both; height: 50px; padding: 10px"
          ></div>
        </div>
      </div>
      <form v-if="hasAddPerm">
        <div
          class="row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly"
          style="max-width: 1400px"
        >
          <div class="col-auto d-flex align-items-center">
            <div class="d-inline-block me-3">
              <button
                type="button"
                class="btn btn-primary d-block"
                id="add_button"
                :disabled="!addValue"
                @click="onAdd"
              >
                {{ capfirst(t('Add')) }}
              </button>
            </div>
            <div class="d-inline-block me-2">
              <input
                type="datetime-local"
                class="form-control w-auto"
                id="add_start_date"
                v-model="addStartDate"
              />
              <div class="mt-1 help-block">{{ capfirst(t('start date')) }}</div>
            </div>
            <div class="d-inline-block me-2">
              <input
                type="datetime-local"
                class="form-control w-auto"
                id="add_end_date"
                v-model="addEndDate"
              />
              <div class="mt-1 help-block">{{ capfirst(t('end date')) }}</div>
            </div>
            <div class="d-inline-block me-2">
              <input
                type="number"
                style="width: 6em"
                class="form-control d-inline"
                id="add_value"
                v-model="addValue"
              />
              <div class="mt-1 help-block">{{ capfirst(t('value')) }}</div>
            </div>
          </div>
          <div class="col-auto d-flex align-items-center">
            <div
              v-for="(d, i) in weekdays"
              :key="d"
              class="d-inline-block"
              style="text-align: center"
            >
              <input
                class="form-check-input"
                type="checkbox"
                :id="'add_' + d"
                v-model="addDays[i]"
              />
              <div class="mt-1 help-block">
                &nbsp;{{ capfirst(t(d)) }}&nbsp;
              </div>
            </div>
          </div>
          <div class="col-auto d-flex align-items-center">
            <div class="d-inline-block ms-2 me-2">
              <input
                type="time"
                class="form-control"
                id="add_start_time"
                v-model="addStartTime"
              />
              <div class="mt-1 help-block">{{ capfirst(t('start time')) }}</div>
            </div>
            <div class="d-inline-block">
              <input
                type="time"
                class="form-control"
                id="add_end_time"
                v-model="addEndTime"
              />
              <div class="mt-1 help-block">{{ capfirst(t('end time')) }}</div>
            </div>
          </div>
        </div>
      </form>
    </template>
  </frepple-grid>
</template>

<script setup>
import { ref, computed } from 'vue';
import {
  FreppleGrid,
  useD3Chart,
  useSpaStore,
  apiFetch,
  t,
  capfirst,
} from '@spa';
import { clearScopedSvgs } from '@spa';

function createCalendarDetailRenderer({
  t = (s) => s,
  onViewChange = null,
  d3: injectedD3 = null,
  graph: injectedGraph = null,
} = {}) {
  let events = [];
  let horizonstart = new Date();
  let horizonend = new Date();
  let viewstart = new Date();
  let viewend = new Date();
  let min_y = 0;
  let max_y = 0;
  let min_x = null;
  let max_x = null;
  let brush = null;
  let zoom = null;
  let zoom_start = null;
  let zoom_end = null;
  let onResize = null;

  let focusRoot = null;
  let contextRoot = null;

  function resolveEl(kind) {
    const root = kind === 'focus' ? focusRoot : contextRoot;
    if (root) {
      // D3Chart wrapper passes the container element; PathView/CalendarDetail
      // template refs pass the exact node. Support both plus mountArgs objects.
      if (root.nodeType === 1) {
        if (
          root.matches?.(
            '#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]',
          )
        )
          return root;
        const sel =
          kind === 'focus'
            ? '#focusgraph,[data-d3-focus]'
            : '#contextgraph,[data-d3-context]';
        const found = root.querySelector?.(sel);
        if (found) return found;
        // Single wrapper element hosting both charts: use it directly.
        return root;
      }
      if (typeof root === 'object' && root.el?.nodeType === 1) return root.el;
    }
    if (typeof document !== 'undefined')
      return document.getElementById(
        kind === 'focus' ? 'focusgraph' : 'contextgraph',
      );
    return null;
  }

  const ctxEl = () => resolveEl('context');
  const focusEl = () => resolveEl('focus');
  const elWidth = (el) => (el ? el.clientWidth : 0);
  const elHeight = (el) => (el ? el.clientHeight : 0);
  const clearEl = (el) => {
    if (el) el.innerHTML = '';
  };

  function parseEvents() {
    for (const e of events) {
      e[0] = new Date(e[0]);
      e[1] = new Date(e[1]);
      if (!min_x) min_x = e[0];
      max_x = e[1];
      if (e[3] < min_y) min_y = e[3];
      if (e[3] > max_y) max_y = e[3];
      if (e[5] < min_y) min_y = e[5];
      if (e[5] > max_y) max_y = e[5];
    }
  }

  function notifyView() {
    if (onViewChange) onViewChange(viewstart, viewend);
  }

  function drawContextGraph() {
    const d = injectedD3;
    if (!d || !d.scale || typeof d.scale.linear !== 'function') return;
    const el = ctxEl();
    const width = elWidth(el);
    const height = elHeight(el);
    clearEl(el);
    const svg = d
      .select(el)
      .append('svg')
      .attr('width', width)
      .attr('height', height);

    const x = d.scale.linear().rangeRound([50, width]).domain([min_x, max_x]);
    const y = d.scale.linear().rangeRound([0, height]).domain([max_y, min_y]);

    const linedata = [];
    let last_y = null;
    let last_x = 0;
    for (const ev of events) {
      if (last_y === null) {
        linedata.push([x(viewstart), y(0)]);
        last_y = y(ev[5]);
        linedata.push([x(viewstart), last_y]);
      }
      const tmp_x = x(ev[1]);
      linedata.push([tmp_x, last_y !== null ? last_y : y(min_y)]);
      last_y = y(ev[3]);
      linedata.push([tmp_x, last_y]);
      last_x = tmp_x;
    }
    linedata.push([last_x, y(0)]);
    linedata.push([x(horizonstart), y(0)]);

    const line = d.svg
      .line()
      .x((p) => p[0])
      .y((p) => p[1]);
    svg
      .append('svg:path')
      .attr('stroke', 'var(--frepple-color-inventory, #8BBA00)')
      .attr('fill', 'var(--frepple-color-inventory, #8BBA00)')
      .attr('stroke-width', 0)
      .attr('d', line(linedata));

    brush = d.svg
      .brush()
      .x(x)
      .extent([viewstart, viewend])
      .on('brush', function () {
        if (brush.empty()) {
          viewstart = new Date(horizonstart.getTime());
          viewend = new Date(horizonend.getTime());
        } else {
          const tmp = brush.extent();
          viewstart = new Date(tmp[0]);
          viewend = new Date(tmp[1]);
        }
        notifyView();
        drawFocusGraph();
      });
    const brushg = svg.append('g').call(brush);
    brushg
      .selectAll('.extent')
      .attr('x', x(viewstart))
      .attr('width', x(viewend) - x(viewstart))
      .attr('y', height / 4)
      .attr('fill', 'gray')
      .attr('opacity', 0.4)
      .attr('height', height / 2);
    brushg
      .selectAll('.resize')
      .append('rect')
      .attr('width', 4)
      .attr('fill', 'gray')
      .attr('transform', 'translate(-2,' + height / 4 + ')')
      .attr('rx', 2)
      .attr('ry', 2)
      .attr('height', height / 2);
  }

  function drawFocusGraph(selectedRowsOverride = null) {
    const d = injectedD3;
    if (!d || !d.scale || typeof d.scale.linear !== 'function') return;
    const el = focusEl();
    const width = elWidth(el);
    const height = elHeight(el);
    const graph = injectedGraph;
    let selectedRows = selectedRowsOverride;
    if (!selectedRows && typeof window !== 'undefined' && window.jQuery) {
      try {
        selectedRows =
          window.jQuery('#grid').jqGrid('getGridParam', 'selarrrow') || [];
      } catch {
        selectedRows = [];
      }
    }
    selectedRows = selectedRows || [];

    clearEl(el);
    const svg = d
      .select(el)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', 'translate(50,10)');

    svg
      .append('defs')
      .append('clipPath')
      .attr('id', 'clip')
      .append('rect')
      .attr('width', width - 50)
      .attr('height', height);

    const x = d.scale
      .linear()
      .rangeRound([0, width - 50])
      .domain([viewstart, viewend]);
    const y = d.scale
      .linear()
      .rangeRound([0, height - 30])
      .domain([max_y, min_y]);

    const linedata = [];
    let last_y = null;
    let last_x = 0;
    for (const ev of events) {
      const tmp_x = x(ev[1]);
      if (last_y === null) {
        linedata.push([x(viewstart), y(0)]);
        last_y = y(ev[5]);
        linedata.push([x(viewstart), last_y]);
      }
      linedata.push([tmp_x, last_y !== null ? last_y : y(min_y)]);
      last_y = y(ev[3]);
      linedata.push([tmp_x, last_y]);
      last_x = tmp_x;
    }
    linedata.push([last_x, y(0)]);
    linedata.push([x(viewstart), y(0)]);
    const line = d.svg
      .line()
      .x((p) => p[0])
      .y((p) => p[1]);
    svg
      .append('svg:path')
      .attr('stroke', '#E68BBA00')
      .attr('stroke-width', 0)
      .attr('fill', 'var(--frepple-color-inventory, #8BBA00)')
      .attr('clip-path', 'url(#clip)')
      .attr('d', line(linedata));

    svg
      .selectAll('g')
      .data(events)
      .enter()
      .append('rect')
      .filter((ev) => ev[1] >= viewstart && ev[0] <= viewend)
      .attr('x', (ev) => x(ev[0]))
      .attr('width', (ev) => x(ev[1]) - x(ev[0]))
      .attr('y', 0)
      .attr('fill', 'black')
      .attr('height', height - 20)
      .attr('opacity', (ev) => (selectedRows.includes('' + ev[4]) ? 0.2 : 0))
      .attr('clip-path', 'url(#clip)')
      .on('mouseenter', function (ev) {
        if (typeof window !== 'undefined' && window.jQuery) {
          try {
            window.jQuery('#grid').jqGrid('resetSelection');
            if (ev[4])
              window.jQuery('#grid').jqGrid('setSelection', ev[4], false);
          } catch {
            /* grid not mounted (D3Chart-only usage) */
          }
        }
        const gettext =
          (typeof window !== 'undefined' && window.gettext) || ((s) => s);
        const datetimeformat =
          typeof window !== 'undefined' ? window.datetimeformat : undefined;
        const moment = typeof window !== 'undefined' ? window.moment : null;
        const fmtDate = (v) =>
          moment ? moment(v).format(datetimeformat) : String(v);
        const interpolate =
          (typeof window !== 'undefined' && window.interpolate) ||
          ((s, args) => args.reduce((acc, a) => acc.replace('%s', a), s));
        if (ev[4])
          graph &&
            graph.showTooltip(
              interpolate(
                gettext(
                  'Between %s<br>and %s<br>the entry %s<br>sets value %s',
                ),
                [fmtDate(ev[0]), fmtDate(ev[1]), ev[4], ev[5]],
              ),
              d.event,
            );
        else
          graph &&
            graph.showTooltip(
              interpolate(
                gettext('Between %s<br>and %s<br>the default value %s is set'),
                [fmtDate(ev[0]), fmtDate(ev[1]), ev[5]],
              ),
              d.event,
            );
      })
      .on('mouseleave', () => graph && graph.hideTooltip(d.event))
      .on('mousemove', () => graph && graph.moveTooltip(d.event));

    const yAxis = d.svg
      .axis()
      .scale(y)
      .orient('left')
      .ticks(4)
      .tickFormat(d.format('s'));
    svg.append('g').attr('class', 'y axis').call(yAxis);

    const ticks = [];
    const tickinterval = Math.max((viewend - viewstart) / 10, 86400000);
    let tick = new Date(viewstart.getTime() + 86400000);
    while (tick < viewend) {
      tick = new Date(tick.getFullYear(), tick.getMonth(), tick.getDate());
      ticks.push(tick);
      tick = new Date(tick.getTime() + tickinterval);
    }
    const xAxis = d.svg
      .axis()
      .scale(x)
      .orient('bottom')
      .tickValues(ticks)
      .tickFormat((val) => {
        const m = typeof window !== 'undefined' ? window.moment : null;
        if (m)
          return m(new Date(val)).format(
            typeof window !== 'undefined' ? window.dateformat : undefined,
          );
        return new Date(val).toLocaleDateString();
      });
    svg
      .append('g')
      .attr('class', 'x axis')
      .attr('transform', 'translate(0,' + (height - 30) + ')')
      .call(xAxis);

    zoom = d.behavior
      .zoom()
      .x(x)
      .on('zoom', function () {
        const initial_range = zoom_end.getTime() - zoom_start.getTime();
        const delta_range = initial_range / d.event.scale - initial_range;
        const translate_range = 0;
        viewstart = new Date(
          zoom_start.getTime() - delta_range / 2 + translate_range,
        );
        viewend = new Date(
          zoom_end.getTime() + delta_range / 2 + translate_range,
        );
        if (viewstart < horizonstart)
          viewstart = new Date(horizonstart.getTime());
        if (viewend > horizonend) viewend = new Date(horizonend.getTime());
        brush.extent([viewstart, viewend]);
        notifyView();
        drawContextGraph();
        drawFocusGraph();
      })
      .on('zoomstart', function () {
        zoom_start = new Date(viewstart.getTime());
        zoom_end = new Date(viewend.getTime());
      });
    svg.call(zoom);
  }

  function redraw() {
    drawContextGraph();
    drawFocusGraph();
  }

  return {
    // Vue-idiomatic mount: D3Chart passes the container element (or an object
    // { focus, context }). Classic pages keep calling init() with globals.
    mount(rootEl, data = null, mountArgs = null) {
      const roots = mountArgs || data;
      if (rootEl) {
        if (rootEl.nodeType === 1) {
          // Single wrapper: host both charts inside it if it has no children ids.
          focusRoot =
            rootEl.querySelector?.('[data-d3-focus],#focusgraph') || rootEl;
          contextRoot =
            rootEl.querySelector?.('[data-d3-context],#contextgraph') || rootEl;
          if (focusRoot === contextRoot && rootEl.childElementCount > 1) {
            focusRoot = rootEl.children[0];
            contextRoot = rootEl.children[1] || rootEl;
          }
        } else if (typeof rootEl === 'object') {
          if (rootEl.focus) focusRoot = rootEl.focus;
          if (rootEl.context) contextRoot = rootEl.context;
          if (rootEl.focusEl) focusRoot = rootEl.focusEl;
          if (rootEl.contextEl) contextRoot = rootEl.contextEl;
        }
      }
      if (roots && typeof roots === 'object') {
        if (roots.focus) focusRoot = roots.focus;
        if (roots.context) contextRoot = roots.context;
        if (roots.events) {
          this.setEvents(roots.events);
          return;
        }
      }
      if (data && data.events) {
        this.setEvents(data.events);
        return;
      }
      redraw();
    },
    update(data) {
      if (data && data.events) this.setEvents(data.events);
      else redraw();
    },
    init(eventsIn, horizonStart, horizonEnd) {
      events = eventsIn || [];
      horizonstart = horizonStart;
      horizonend = horizonEnd;
      viewstart = new Date(horizonstart.getTime());
      viewend = new Date((horizonstart.getTime() + horizonend.getTime()) / 2);
      min_y = 0;
      max_y = 0;
      min_x = null;
      max_x = null;
      parseEvents();
      redraw();
      notifyView();
      onResize = () => redraw();
      try {
        if (typeof window !== 'undefined' && window.jQuery)
          window.jQuery(window).resize(onResize);
        else if (typeof window !== 'undefined')
          window.addEventListener('resize', onResize);
      } catch {
        /* ignore */
      }
      void t;
    },
    drawFocus: drawFocusGraph,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(eventsIn) {
      events = eventsIn || [];
      min_y = 0;
      max_y = 0;
      min_x = null;
      max_x = null;
      parseEvents();
      redraw();
    },
    destroy(rootEl = null) {
      if (onResize) {
        try {
          if (typeof window !== 'undefined' && window.jQuery)
            window.jQuery(window).off('resize', onResize);
          else window.removeEventListener('resize', onResize);
        } catch {
          /* ignore */
        }
        onResize = null;
      }
      try {
        clearScopedSvgs(rootEl || focusRoot);
        clearScopedSvgs(rootEl || contextRoot);
        if (!rootEl) {
          clearScopedSvgs(
            typeof document !== 'undefined'
              ? document.getElementById('focusgraph')
              : null,
          );
          clearScopedSvgs(
            typeof document !== 'undefined'
              ? document.getElementById('contextgraph')
              : null,
          );
        }
      } catch {
        /* ignore */
      }
      focusRoot = null;
      contextRoot = null;
    },
  };
}

const props = defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
});

const store = useSpaStore();
// Template refs own the D3 focus/context containers.
const chartHostEl = ref(null);
const focusGraphEl = ref(null);
const contextGraphEl = ref(null);
const hasAddPerm = computed(
  () => !!(props.meta.permissions && props.meta.permissions.hasaddperm),
);

const weekdays = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];
const addDays = ref(weekdays.map(() => true));
const addStartDate = ref('');
const addEndDate = ref('');
const addValue = ref('');
const addStartTime = ref('00:00:00');
const addEndTime = ref('23:59:59');

function toDate(v, fallback) {
  if (!v) return fallback;
  const d = new Date(typeof v === 'string' ? v.replace(' ', 'T') : v);
  return isNaN(d.getTime()) ? fallback : d;
}

function dayInput(d) {
  const p = (n) => ('0' + n).slice(-2);
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T00:00`;
}

function updateAddForm(viewstart, viewend) {
  addStartDate.value = dayInput(viewstart);
  addEndDate.value = dayInput(viewend);
}

function calendarContext() {
  const extra = props.meta.extra || {};
  return {
    events: extra.events || [],
    horizonStart: toDate(props.meta.report_startdate, new Date()),
    horizonEnd: toDate(props.meta.report_enddate, new Date()),
  };
}

// The charts mount on grid-ready, so the composable does not auto-mount; the
// timeline (events + horizon) is fed through prepare() after the first mount.
const { renderer, mount: mountChart } = useD3Chart({
  el: chartHostEl,
  autoResize: false,
  enabled: false,
  factory: ({ d3: library, graph: helpers }) =>
    createCalendarDetailRenderer({
      t,
      onViewChange: updateAddForm,
      d3: library,
      graph: helpers,
    }),
  mountArgs: () => ({
    focus: focusGraphEl.value,
    context: contextGraphEl.value,
  }),
  prepare: (instance) => {
    const ctx = calendarContext();
    instance.init(ctx.events, ctx.horizonStart, ctx.horizonEnd);
  },
});

function onGridReady() {
  mountChart();
}

function onRowSelected() {
  renderer.value?.drawFocus();
}

/**
 * Refresh all data in place, without a page reload: re-fetch the calendar
 * timeline for the charts and reload the grid. Used after both inline grid
 * edits (Save) and adding a new bucket.
 */
async function refreshAll() {
  try {
    const prefix = store.prefix || '';
    const path =
      prefix && props.origin.startsWith(prefix)
        ? props.origin.slice(prefix.length)
        : props.origin;
    const data = await apiFetch(`${path}?format=events`, {}, store);
    if (renderer.value && data && data.events)
      renderer.value.setEvents(data.events);
  } catch (e) {
    console.error('Failed to refresh calendar events', e);
  }
  if (window.jQuery) window.jQuery('#grid').trigger('reloadGrid');
}

async function onAdd() {
  if (!renderer.value) return;
  const extra = props.meta.extra || {};
  const payload = [
    {
      calendar: extra.calendar,
      startdate: addStartDate.value,
      enddate: addEndDate.value,
      value: addValue.value,
      priority: extra.minpriority,
      monday: addDays.value[0],
      tuesday: addDays.value[1],
      wednesday: addDays.value[2],
      thursday: addDays.value[3],
      friday: addDays.value[4],
      saturday: addDays.value[5],
      sunday: addDays.value[6],
      starttime: addStartTime.value,
      endtime: addEndTime.value,
    },
  ];
  try {
    await apiFetch(
      '/api/input/calendarbucket/',
      {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: { 'Content-Type': 'application/json' },
      },
      store,
    );
    await refreshAll();
  } catch (e) {
    console.error('Failed to add calendar bucket', e);
  }
}
</script>
