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

<script setup lang="js">
import { computed, onMounted, onUnmounted, watch, ref, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { useOperationplansStore } from '@input/stores/operationplansStore.js';
import {
  numberFormat,
  debounce,
  adminEscape,
  createGraphTooltipHelper,
} from '@common/utils.js';
import d3 from 'd3';

const tooltip = createGraphTooltipHelper(d3);

const { t: ttt } = useI18n({
  useScope: 'global',
  inheritLocale: true,
});

const store = useOperationplansStore();

const props = defineProps({
  widget: {
    type: Array,
    default: () => [],
  },
});

const graphContainer = ref(null);
let resizeObserver = null;
const isCollapsed = computed(() => props.widget[1]?.collapsed ?? false);

const handleToggle = () => {
  if (props.widget?.[0]) {
    document.getElementById('app').dispatchEvent(
      new CustomEvent('widget-toggle', {
        detail: { widget: props.widget[0], state: !isCollapsed.value },
      }),
    );
  }
};

const inventoryReport = computed(() => {
  return store.operationplan?.inventoryreport || [];
});

const hasInventoryReport = computed(() => {
  return inventoryReport.value.length > 0;
});

// Get URL prefix
const urlPrefix = computed(() => window.url_prefix || '');

// Draw the D3 inventory graph
function drawGraph() {
  if (!graphContainer.value) return;

  // Clear the existing SVG. This also runs when the current selection has no
  // inventory report, so a graph of a previously selected operationplan is
  // not left behind on the screen.
  d3.select(graphContainer.value).select('svg').remove();

  if (!hasInventoryReport.value) return;
  const timebuckets = inventoryReport.value;

  // Calculate dimensions
  const margin = { top: 10, right: 10, bottom: 30, left: 40 };
  const rect = graphContainer.value.getBoundingClientRect();
  const width = Math.max((rect.width || 600) - margin.left - margin.right, 0);
  const height = (rect.height || 400) - margin.top - margin.bottom;

  // Build X-axis domain
  const domain_x = [];
  let bucketnamelength = 0;
  for (const bucket of timebuckets) {
    domain_x.push(bucket[0]);
    bucketnamelength = Math.max(bucket[0].length, bucketnamelength);
  }

  const x = d3.scale.ordinal().domain(domain_x).rangeRoundBands([0, width], 0);
  const x_width = x.rangeBand();

  // Build data and find min/max
  let max_y = 0;
  let min_y = 0;
  const data = [];

  for (const bctk of timebuckets) {
    data.push({
      bucket: bctk[0],
      startinv: bctk[4],
      safetystock: bctk[5],
      consumed_total: bctk[6],
      consumed_proposed: bctk[7],
      consumed_confirmed: bctk[8],
      produced_total: bctk[9],
      produced_proposed: bctk[10],
      produced_confirmed: bctk[11],
      endinv: bctk[12],
      buffer: store.operationplan?.buffer,
      startdate: bctk[1],
      enddate: bctk[2],
    });

    // Find min and max (skip first 4 elements)
    const slicedbucket = bctk.slice(4);
    const tmp_min = Math.min(...slicedbucket);
    const tmp_max = Math.max(...slicedbucket);
    if (tmp_min < min_y) min_y = tmp_min;
    if (tmp_max > max_y) max_y = tmp_max;
  }

  // Create Y-axis
  const y = d3.scale.linear().domain([min_y, max_y]).rangeRound([height, 0]);
  const y_zero = y(0);

  // Create SVG
  const svg = d3
    .select(graphContainer.value)
    .append('svg')
    .attr('class', 'graphcell')
    .attr('width', width + margin.left + margin.right)
    .attr('height', height + margin.top + margin.bottom)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  // Draw bars for each bucket
  svg
    .selectAll('g')
    .data(data)
    .enter()
    .append('g')
    .attr('transform', (d) => `translate(${x(d.bucket)},0)`)
    .each(function (d) {
      const bucket = d3.select(this);

      // Draw produced bars
      if (d.produced_total > 0) {
        const y_top = y(d.produced_total);
        const y_top_low = y(d.produced_confirmed);

        if (d.produced_confirmed > 0) {
          bucket
            .append('rect')
            .attr('width', x_width / 2)
            .attr('height', y_zero - y_top_low)
            .attr('x', x_width / 2)
            .attr('y', y_top_low)
            .style('fill', 'var(--frepple-color-produced-confirmed, #113C5E)');
        }

        if (d.produced_proposed > 0) {
          bucket
            .append('rect')
            .attr('width', x_width / 2)
            .attr('height', y_top_low - y_top)
            .attr('x', x_width / 2)
            .attr('y', y_top)
            .style('fill', 'var(--frepple-color-produced, #2B95EC)');
        }
      }

      // Draw consumed bars
      if (d.consumed_total > 0) {
        const y_top = y(d.consumed_total);
        const y_top_low = y(d.consumed_confirmed);

        if (d.consumed_confirmed > 0) {
          bucket
            .append('rect')
            .attr('width', x_width / 2)
            .attr('height', y_zero - y_top_low)
            .attr('y', y_top_low)
            .style('fill', 'var(--frepple-color-consumed-confirmed, #7B5E08)');
        }

        if (d.consumed_proposed > 0) {
          bucket
            .append('rect')
            .attr('width', x_width / 2)
            .attr('height', y_top_low - y_top)
            .attr('y', y_top)
            .style('fill', 'var(--frepple-color-consumed, #F6BD0F)');
        }
      }

      // Draw background rectangle with gradient for safety stock visualization
      bucket
        .append('rect')
        .attr('height', height)
        .attr('width', x_width)
        .attr('fill-opacity', (d) => {
          if (
            d.startinv >= 0 &&
            (d.startinv >= d.safetystock || d.safetystock === 0)
          ) {
            return 0;
          }
          return 0.2;
        })
        .attr('fill', (d) => {
          let gradient_idx;
          if (d.startinv < 0) {
            gradient_idx = 0;
          } else if (d.startinv >= d.safetystock || d.safetystock === 0) {
            return null;
          } else {
            gradient_idx = Math.round((d.startinv / d.safetystock) * 165);
          }

          // Create gradient if it doesn't exist
          const gradId = `gradient_${gradient_idx}`;
          let grad = d3.select(`#${gradId}`);
          if (grad.empty()) {
            const newgrad = d3
              .select('#gradients')
              .append('linearGradient')
              .attr('id', gradId)
              .attr('x1', 0)
              .attr('x2', 0)
              .attr('y1', 0)
              .attr('y2', 1);

            newgrad
              .append('stop')
              .attr('offset', '0%')
              .attr('stop-color', `rgb(255,${gradient_idx},0)`)
              .attr('stop-opacity', 0);
            newgrad
              .append('stop')
              .attr('offset', '40%')
              .attr('stop-color', `rgb(255,${gradient_idx},0)`)
              .attr('stop-opacity', 1);
            newgrad
              .append('stop')
              .attr('offset', '60%')
              .attr('stop-color', `rgb(255,${gradient_idx},0)`)
              .attr('stop-opacity', 1);
            newgrad
              .append('stop')
              .attr('offset', '100%')
              .attr('stop-color', `rgb(255,${gradient_idx},0)`)
              .attr('stop-opacity', 0);
          }
          return `url(#${gradId})`;
        })
        .on('click', (d) => {
          if (
            d3.event.defaultPrevented ||
            (d.produced_total === 0 && d.consumed_total === 0)
          )
            return;
          tooltip.hideTooltip(d3.event);
          window.location = `${urlPrefix.value}/data/input/operationplanmaterial/buffer/${adminEscape(d.buffer)}/?noautofilter&flowdate__gte=${d.startdate}&flowdate__lt=${d.enddate}`;
          d3.event.stopPropagation();
        })
        .on('mouseenter', (d) => {
          const tiptext = `
            <div style="text-align:center; font-weight:bold">${d.bucket}</div>
            <table>
              <tr><td class="text-capitalize pe-3">${ttt('start inventory')}</td><td class="text-end">${numberFormat(d.startinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${ttt('produced total')}</td><td class="text-end">+&nbsp;${numberFormat(d.produced_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${ttt('produced proposed')}</td><td class="text-end">${numberFormat(d.produced_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${ttt('produced confirmed')}</td><td class="text-end">${numberFormat(d.produced_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${ttt('consumed total')}</td><td class="text-end">-&nbsp;${numberFormat(d.consumed_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${ttt('consumed proposed')}</td><td class="text-end">${numberFormat(d.consumed_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${ttt('consumed confirmed')}</td><td class="text-end">${numberFormat(d.consumed_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${ttt('end inventory')}</td><td class="text-end">=&nbsp;${numberFormat(d.endinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${ttt('safety stock')}</td><td class="text-end">${numberFormat(d.safetystock)}</td></tr>
            </table>
          `;
          tooltip.showTooltip(tiptext, d3.event);
        })
        .on('mouseleave', () => {
          tooltip.hideTooltip(d3.event);
        })
        .on('mousemove', () => {
          tooltip.moveTooltip(d3.event);
        });
    });

  // Draw Y-axis
  const yAxis = d3.svg
    .axis()
    .scale(y)
    .orient('left')
    .tickFormat(d3.format('s'));
  svg.append('g').attr('class', 'y axis').call(yAxis);

  // Draw zero line if needed
  if (min_y < 0 && max_y > 0) {
    svg
      .append('line')
      .attr('x1', 0)
      .attr('x2', width)
      .attr('y1', y(0))
      .attr('y2', y(0))
      .attr('stroke-width', 1)
      .attr('stroke', 'black')
      .attr('shape-rendering', 'crispEdges');
  }

  // Draw start inventory line
  const line = d3.svg
    .line()
    .x((d) => x(d.bucket) + x_width / 2)
    .y((d) => y(d.startinv));
  svg
    .append('path')
    .attr('class', 'graphline')
    .attr('stroke', 'var(--frepple-color-inventory, #8BBA00)')
    .attr('d', line(data));

  // Draw safety stock line
  const safetyLine = d3.svg
    .line()
    .x((d) => x(d.bucket) + x_width / 2)
    .y((d) => y(d.safetystock));
  svg
    .append('path')
    .attr('class', 'graphline')
    .attr('stroke', 'var(--frepple-color-safetystock, #FF0000)')
    .attr('d', safetyLine(data));

  // Draw X-axis
  const nth = Math.ceil((timebuckets.length / width) * bucketnamelength * 10);
  const myticks = [];
  for (let i = 0; i < timebuckets.length; i++) {
    if (i % nth === 0) myticks.push(timebuckets[i][0]);
  }
  const xAxis = d3.svg.axis().scale(x).tickValues(myticks).orient('bottom');
  svg
    .append('g')
    .attr('class', 'x axis')
    .attr('transform', `translate(0,${height})`)
    .call(xAxis);
}

const debouncedDrawGraph = debounce(drawGraph, 150);

// Watch for changes and redraw.
//
// The operationplan id can't be used as the trigger: the operationplan detail
// payload identifies the plan by "reference" and Operationplan defaults id to
// -1, so watching the id never fires once the card is mounted and the graph
// keeps showing the first selected plan. The reference and the number of
// buckets are what actually change on every new selection.
watch(
  () => [store.operationplan?.reference, inventoryReport.value.length],
  async () => {
    await nextTick();
    drawGraph();
  },
);

onMounted(async () => {
  // Draw initial graph
  if (graphContainer.value) {
    // The widget body also changes size without the data changing (expanding
    // the card, resizing the window, a scrollbar appearing), so a resize has
    // to redraw as well. Guard the lookup: observing null would throw and skip
    // the initial draw below.
    const widgetElement = document.getElementById('widget_inventorygraph');
    if (widgetElement) {
      resizeObserver = new ResizeObserver((entries) => {
        const { width, height } = entries[0].contentRect;
        if (width > 0 && height > 0) debouncedDrawGraph();
      });
      resizeObserver.observe(widgetElement);
    }
    await nextTick();
    drawGraph();
  }
});

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect();
});
</script>

<template>
  <div id="card_inventorygraph">
    <div
      class="card-header d-flex align-items-center"
      @click="handleToggle"
      data-bs-toggle="collapse"
      data-bs-target="#widget_inventorygraph"
      aria-expanded="false"
      aria-controls="widget_inventorygraph"
    >
      <h5 class="card-title text-capitalize fs-5 me-auto">
        {{ ttt('inventory') }}
      </h5>
      <span class="fa fa-arrows align-middle w-auto widget-handle"></span>
    </div>

    <div
      id="widget_inventorygraph"
      class="card-body collapse overflow-hidden"
      :class="{ show: !isCollapsed }"
    >
      <table class="table table-sm table-borderless">
        <tbody>
          <tr>
            <td role="gridcell" aria-describedby="grid_graph">
              <div
                ref="graphContainer"
                class="graph overflow-hidden w-100"
              ></div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
