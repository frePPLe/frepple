<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<template>
  <!-- The help url is uniform across all supply-path/where-used reports and
    lives here; the title and post_title stay on backend meta because they
    are dynamic (object type + name, upstream vs downstream). -->
  <frepple-grid
    :meta="meta"
    :origin="origin"
    :search="search"
    help-url="user-interface/plan-analysis/supply-path-where-used.html"
  >
    <template #before-table>
      <!-- Force-graph host: owned by Vue via template ref. The path renderer
           scopes to this element (mountRoot) instead of getElementById. -->
      <div
        ref="graphHost"
        data-d3-path
        id="svggraph"
        :style="{
          clear: 'both',
          height: graphHeight + 'px',
          overflow: 'hidden',
        }"
      ></div>
      <div style="text-align: center">
        <span
          id="graph-resize-handle"
          class="fa fa-bars handle"
          style="touch-action: none"
          @pointerdown="startResize"
        ></span>
      </div>
      <!-- Instant node tooltip, positioned by the path renderer (classic
           parity: the markup lived in the legacy input/path.html template). -->
      <div id="buffer-tooltip" class="card p-2"></div>
    </template>
  </frepple-grid>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { FreppleGrid } from '@spa';

defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
});

// Template ref owns the D3 force-graph container. FreppleGrid passes its own
// root to the tree renderer; this ref documents ownership and keeps the
// legacy id for classic CSS compat.
const graphHost = ref(null);

// The classic page opens the graph at 345px, shrunk for short windows, and
// lets the user drag the bottom handle (path.html graph resizing).
const MIN_HEIGHT = 100;

function defaultHeight() {
  if (typeof window === 'undefined') return 345;
  return Math.max(MIN_HEIGHT, Math.min(345, window.innerHeight - 340));
}

const graphHeight = ref(defaultHeight());
let resizing = false;
let resizeStartY = 0;
let resizeStartHeight = 0;

function startResize(e) {
  resizing = true;
  resizeStartY = e.clientY;
  resizeStartHeight = graphHeight.value;
  try {
    e.target.setPointerCapture(e.pointerId);
  } catch {
    /* ignore */
  }
  e.preventDefault();
}

function handleResizeMove(e) {
  if (!resizing) return;
  const next = resizeStartHeight + (e.clientY - resizeStartY);
  graphHeight.value = Math.max(MIN_HEIGHT, next);
  nextTick(() => {
    const $ = window.jQuery;
    let gridheight = $(window).height() - $('#content-main').offset().top - 40;
    if (gridheight < 200) gridheight = 200;
    $('#grid').setGridHeight(gridheight);
  });
}

function handleResizeEnd() {
  resizing = false;
}

function clampToViewport() {
  if (graphHeight.value > window.innerHeight - 350)
    graphHeight.value = Math.max(MIN_HEIGHT, window.innerHeight - 350);
}

onMounted(() => {
  window.addEventListener('pointermove', handleResizeMove);
  window.addEventListener('pointerup', handleResizeEnd);
  window.addEventListener('resize', clampToViewport);
});

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', handleResizeMove);
  window.removeEventListener('pointerup', handleResizeEnd);
  window.removeEventListener('resize', clampToViewport);
});
</script>
