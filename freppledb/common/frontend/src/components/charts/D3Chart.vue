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

<!--
  Slots available for override (each renders default content unless replaced):
  - `default`: Content rendered inside the chart container.
  Slot props: none are bound today; views forward `scope` empty for future use.
-->
<template>
  <div ref="el" class="d3-chart" :style="style">
    <!-- Slotted chart containers (e.g. a focus/context pair). Renderers
         resolve them via querySelector; single-chart renderers draw into
         el. -->
    <slot />
    <div v-if="error" class="alert alert-warning m-2" role="alert">
      {{ ttt('Chart could not be rendered.') }}
    </div>
  </div>
</template>

<script setup>
import { watch } from 'vue';
import { useD3Chart } from '../../composables/useD3Chart.js';
import { ttt } from '../../i18n.js';

// Declarative wrapper around useD3Chart: the composable owns the renderer
// lifecycle (template ref, ResizeObserver, update, destroy), this component
// exposes it as props/events. Renderer contract: see d3/lifecycle.js.
const props = defineProps({
  // Factory receiving injected { d3, graph } plus rendererOptions.
  factory: { type: Function, required: true },
  rendererOptions: { type: Object, default: () => ({}) },
  data: { type: null, default: null },
  autoResize: { type: Boolean, default: true },
  style: { type: [Object, String], default: undefined },
  // Optional context passed to mount() for multi-root charts (e.g. calendar).
  mountArgs: { type: null, default: null },
});

const emit = defineEmits(['mounted', 'updated', 'error', 'ready']);

const { el, renderer, error, mount, update, remount } = useD3Chart({
  factory: (options) => props.factory(options),
  rendererOptions: () => props.rendererOptions,
  data: () => props.data,
  mountArgs: () => props.mountArgs,
  autoResize: props.autoResize,
  onMount: (context) => {
    emit('mounted', context);
    emit('ready', context);
  },
  onUpdate: (context) => emit('updated', context),
});

watch(error, (e) => {
  if (e) emit('error', e);
});

defineExpose({ el, renderer, mount, update, remount });
</script>
