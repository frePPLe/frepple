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
import { onBeforeUnmount, onMounted, ref } from 'vue';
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
const MIN_HEIGHT = 150;

function defaultHeight() {
  if (typeof window === 'undefined') return 345;
  return Math.max(MIN_HEIGHT, Math.min(345, window.innerHeight - 340));
}

function maxHeight() {
  if (typeof window === 'undefined') return Infinity;
  return Math.max(MIN_HEIGHT, window.innerHeight - 150);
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
  graphHeight.value = Math.max(MIN_HEIGHT, Math.min(maxHeight(), next));
}

function handleResizeEnd() {
  resizing = false;
}

function clampToViewport() {
  if (graphHeight.value > maxHeight()) graphHeight.value = maxHeight();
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
