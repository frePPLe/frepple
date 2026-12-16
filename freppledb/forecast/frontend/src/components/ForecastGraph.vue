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
import { ref, watch, onMounted, onUnmounted, nextTick, computed } from 'vue';
import { useForecastsStore } from '@/stores/forecastsStore.js';
import { useI18n } from 'vue-i18n';
import d3 from 'd3';
import { createGraphTooltipHelper } from '@common/utils.js';

const { t: ttt } = useI18n({
  useScope: 'global', // This is crucial for reactivity
  inheritLocale: true,
});

const store = useForecastsStore();
const graphContainer = ref(null);

// Create a computed property that tracks both buckets and bucketChanges
const graphData = computed(() => {
  const buckets = store.buckets;
  // eslint-disable-next-line
  const changes = store.bucketChanges; // just to make sure changes are caught

  return buckets;
});

const rows = store.tableRows;
const tooltip = createGraphTooltipHelper(d3);

// Window resize handler
let resizeTimeout = null;
const handleResize = () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    render();
  }, 100);
};

// Get first bucket based on rows configuration
const getFirstBucket = () => {
  if (!graphData.value || graphData.value.length === 0) return null;

  let nyearsago;
  if (
    rows.includes('orderstotal3ago') ||
    rows.includes('ordersadjustment3ago') ||
    rows.includes('ordersadjustmentvalue3ago') ||
    rows.includes('ordersadjustmentvalue3ago')
  ) {
    // Show all buckets
    return graphData.value[0].bucket;
  } else if (
    rows.includes('orderstotal2ago') ||
    rows.includes('ordersadjustment2ago') ||
    rows.includes('ordersadjustmentvalue2ago') ||
    rows.includes('ordersadjustmentvalue2ago')
  ) {
    nyearsago = 2;
  } else if (
    rows.includes('orderstotal1ago') ||
    rows.includes('ordersadjustment1ago') ||
    rows.includes('ordersadjustmentvalue1ago') ||
    rows.includes('ordersadjustmentvalue1ago')
  ) {
    nyearsago = 1;
  } else {
    // Show only future periods - assuming currentbucket is available globally
    return window.currentbucket || graphData.value[0].bucket;
  }

  // First find the index of the current bucket
  let currentfcstbucket = null;
  for (const item of graphData.value) {
    if (item.bucket === (window.currentbucket || graphData.value[0].bucket)) {
      currentfcstbucket = item;
      break;
    }
  }

  if (!currentfcstbucket) return graphData.value[0].bucket;

  const startdate = new Date(currentfcstbucket.startdate);
  const enddate = new Date(currentfcstbucket.enddate);
  // Get the date right in the middle between start and end date and remove 365*nyearsago milliseconds
  const middledate = new Date(
    -365 * 24 * 3600 * 1000 * nyearsago +
      Math.round(
        startdate.getTime() + (enddate.getTime() - startdate.getTime()) / 2.0,
      ),
  );

  for (const item of graphData.value) {
    const bucketStart = new Date(item.startdate.substring(0, 10));
    const bucketEnd = new Date(item.enddate.substring(0, 10));
    if (middledate >= bucketStart && middledate < bucketEnd) {
      return item.bucket;
    }
  }

  return graphData.value[0].bucket;
};

const formatNumber = (value) => {
  if (window.grid && window.grid.formatNumber) {
    return window.grid.formatNumber(value);
  }
  return value?.toLocaleString() || '';
};

const showTooltip = (content, ev) => {
  tooltip.showTooltip(content, ev || d3.event);
};

const hideTooltip = (ev) => {
  tooltip.hideTooltip(ev || d3.event);
};

const moveTooltip = (ev) => {
  tooltip.moveTooltip(ev || d3.event);
};

// Main render function
const render = () => {
  if (!graphData.value || !graphContainer.value || graphData.value.length === 0)
    return;

  const margin = {
    top: 0,
    right: 130,
    bottom: 30,
    left: 50,
  };

  const containerWidth = graphContainer.value.clientWidth;
  const containerHeight = graphContainer.value.clientHeight || 400;
  const width = containerWidth - margin.left - margin.right;
  const height = containerHeight - margin.top - margin.bottom;

  if (width <= 0 || height <= 0) return;

  const firstBucket = getFirstBucket();

  // Define X-axis
  const domainX = [];
  let bucketnamelength = 0;
  let forecastcurrentbucket = 0;
  let showBucket = false;
  const filteredGraphData = [];

  graphData.value.forEach((item, i) => {
    if (!showBucket && item.bucket === firstBucket) {
      forecastcurrentbucket -= parseInt(i);
      showBucket = true;
    }
    if (showBucket) {
      domainX.push(item.bucket);
      bucketnamelength = Math.max(item.bucket.length, bucketnamelength);
      filteredGraphData.push(item);
      if (window.currentbucket == item.bucket) {
        forecastcurrentbucket += parseInt(i);
      }
    }
  });

  if (filteredGraphData.length === 0) return;

  const x = d3.scale.ordinal().domain(domainX).rangeRoundBands([0, width], 0);
  const xWidth = x.rangeBand();

  // Define Y-axis
  const y = d3.scale.linear().rangeRound([height, 0]);

  // Clear existing content
  d3.select(graphContainer.value).selectAll('*').remove();

  const svg = d3
    .select(graphContainer.value)
    .append('svg')
    .attr('class', 'graphcell')
    .attr('width', width + margin.left + margin.right)
    .attr('height', height + margin.top + margin.bottom)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  // Get the maxima of the values
  let maxY = 0;
  let minY = 0;

  filteredGraphData.forEach((tmp) => {
    const ordersTotal = tmp.orderstotal || 0;
    const ordersAdjustment = tmp.ordersadjustment || 0;
    const forecastTotal = tmp.forecasttotal || 0;

    if (ordersTotal + ordersAdjustment > maxY) {
      maxY = ordersTotal + ordersAdjustment;
    }
    if (forecastTotal > maxY) {
      maxY = forecastTotal;
    }
    if (ordersTotal < minY) {
      minY = ordersTotal;
    }
    if (forecastTotal < minY) {
      minY = forecastTotal;
    }
  });

  // Update the scale of the Y-axis by looking for the max value
  y.domain([minY, maxY]);
  const Yzero = y(0);

  svg
    .selectAll('g')
    .data(filteredGraphData)
    .enter()
    .append('g')
    .attr('transform', (d) => `translate(${x(d.bucket)},0)`)
    .each(function (d, i) {
      const bucket = d3.select(this);

      // Draw open orders bar
      const ordersOpen = d.ordersopen || 0;
      if (ordersOpen > 0) {
        const myY = y(ordersOpen);
        bucket
          .append('rect')
          .attr('width', xWidth)
          .attr('height', Yzero - myY)
          .attr('x', xWidth / 2)
          .attr('y', myY)
          .style('fill', 'var(--frepple-color-orders-open, #2B95EC)');
      }

      // Draw hovering tooltip
      bucket
        .append('rect')
        .attr('height', height)
        .attr('width', xWidth)
        .attr('fill-opacity', 0)
        .on('mouseenter', function (d) {
          const tooltipContent =
            i >= forecastcurrentbucket
              ? `<div style="text-align:center"><strong>${d.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${ttt('total orders')}</td><td style="text-align:right">${formatNumber(d.orderstotal || 0)}</td></tr>
                 <tr><td>${ttt('open orders')}</td><td style="text-align:right">${formatNumber(d.ordersopen || 0)}</td></tr>
                 <tr><td>${ttt('orders adjustment')}</td><td style="text-align:right">${d.ordersadjustment === null || d.ordersadjustment === undefined ? '' : formatNumber(d.ordersadjustment)}</td></tr>
                 <tr><td>${ttt('forecast baseline')}</td><td style="text-align:right">${formatNumber(d.forecastbaseline || 0)}</td></tr>
                 <tr><td>${ttt('forecast override')}</td><td style="text-align:right">${!Object.prototype.hasOwnProperty.call(d, 'forecastoverride') || d.forecastoverride === null || d.forecastoverride === undefined ? '' : formatNumber(d.forecastoverride)}</td></tr>
                 <tr><td>${ttt('forecast total')}</td><td style="text-align:right">${formatNumber(d.forecasttotal || 0)}</td></tr>
                 <tr><td>${ttt('forecast net')}</td><td style="text-align:right">${formatNumber(d.forecastnet || 0)}</td></tr>
                 <tr><td>${ttt('forecast consumed')}</td><td style="text-align:right">${formatNumber(d.forecastconsumed || 0)}</td></tr>
               </table>`
              : `<div style="text-align:center"><strong>${d.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${ttt('total orders')}</td><td style="text-align:right">${formatNumber(d.orderstotal || 0)}</td></tr>
                 <tr><td>${ttt('open orders')}</td><td style="text-align:right">${formatNumber(d.ordersopen || 0)}</td></tr>
                 <tr><td>${ttt('orders adjustment')}</td><td style="text-align:right">${d.ordersadjustment === null || d.ordersadjustment === undefined ? '' : formatNumber(d.ordersadjustment)}</td></tr>
                 <tr><td>${ttt('past forecast')}</td><td style="text-align:right">${formatNumber(d.forecasttotal || 0)}</td></tr>
               </table>`;

          showTooltip(tooltipContent, d3.event);
        })
        .on('mouseleave', function () {
          hideTooltip(d3.event);
        })
        .on('mousemove', function () {
          moveTooltip(d3.event);
        });
    });

  // Create D3 lines - orders
  let line = d3.svg
    .line()
    .x((d) => x(d.bucket) + xWidth / 2)
    .y((d) => y(Math.max(0, (d.orderstotal || 0) + (d.ordersadjustment || 0))));

  svg
    .append('svg:path')
    .attr('class', 'graphline')
    .attr('stroke', 'var(--frepple-color-orders-total, #8BBA00)')
    .attr('d', line(filteredGraphData));

  // Create D3 lines - total forecast
  line = d3.svg
    .line()
    .x((d) => x(d.bucket) + xWidth / 2)
    .y((d, i) => y(i >= forecastcurrentbucket ? d.forecasttotal || 0 : 0));

  svg
    .append('svg:path')
    .attr('class', 'graphline')
    .attr('stroke', 'var(--frepple-color-forecast, #FF0000)')
    .attr('d', line(filteredGraphData));

  // Create D3 lines - past forecast
  line = d3.svg
    .line()
    .x((d) => x(d.bucket) + xWidth / 2)
    .y((d, i) => y(i < forecastcurrentbucket ? d.forecasttotal || 0 : 0));

  svg
    .append('svg:path')
    .attr('class', 'graphline')
    .attr('stroke', 'var(--frepple-color-forecast-past, #FF7B00)')
    .attr('d', line(filteredGraphData));

  // Display Y-Axis
  const yAxis = d3.svg
    .axis()
    .scale(y)
    .orient('left')
    .tickFormat(d3.format('s'));

  svg.append('g').attr('class', 'y axis').call(yAxis);

  // Display X-axis for a single forecast
  const nth = Math.ceil(
    (filteredGraphData.length / width) * bucketnamelength * 10,
  );
  const myticks = [];

  filteredGraphData.forEach((item, i) => {
    if (i % nth === 0) {
      myticks.push(item.bucket);
    }
  });

  const xAxis = d3.svg.axis().scale(x).tickValues(myticks).orient('bottom');

  svg
    .append('g')
    .attr('class', 'x axis')
    .attr('transform', `translate(0,${height})`)
    .call(xAxis);

  // Display legend
  const legend = svg.append('g');
  const codes = [
    [ttt('open orders'), 'var(--frepple-color-orders-open, #2B95EC)', 1],
    [ttt('total orders'), 'var(--frepple-color-orders-total, #8BBA00)', 0],
    [ttt('forecast total'), 'var(--frepple-color-forecast, #FF0000)', 5],
    [ttt('past forecast'), 'var(--frepple-color-forecast-past, #FF7B00)', 6],
  ];

  let visible = 0;
  codes.forEach((code) => {
    legend
      .append('rect')
      .attr('x', width + 82)
      .attr('width', 18)
      .attr('height', 18)
      .style('fill', code[1])
      .attr('transform', `translate(0,${visible * 20 + 10})`);

    legend
      .append('text')
      .attr('x', width + 76)
      .attr('y', 9)
      .attr('dy', '.35em')
      .style('text-anchor', 'end')
      .text(code[0])
      .attr('transform', `translate(0,${visible * 20 + 10})`);

    visible += 1;
  });
};

// Watch for data changes from store.buckets and store.bucketChanges
watch(
  graphData,
  () => {
    nextTick(() => {
      render();
    });
  },
  { deep: true },
);

// Watch for window resize
onMounted(() => {
  window.addEventListener('resize', handleResize);
  nextTick(() => {
    render();
  });
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (resizeTimeout) {
    clearTimeout(resizeTimeout);
  }
});
</script>

<template>
  <div class="row mb-3">
    <div class="col">
      <div
        id="forecastgraph"
        ref="graphContainer"
        style="height: 250px"
        class="forecast-graph-container"
      ></div>
    </div>
  </div>
</template>
