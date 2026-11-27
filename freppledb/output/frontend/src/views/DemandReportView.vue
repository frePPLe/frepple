/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

<template>
  <!--
    Demand pivot screen: /demand/.
    Owned by the output app: both demand renderers are imported here and
    the backend's choice (meta.renderer) is honored by a named function,
    so the route table only names this view.
  -->
  <pivot-report-view>
    <template #toolicons="scope"><slot name="toolicons" v-bind="scope" /></template>
    <template #toolicons-extra="scope"><slot name="toolicons-extra" v-bind="scope" /></template>
  </pivot-report-view>
</template>

<script setup>
import { provide } from 'vue'
import { PivotReportView, PivotRendererKey } from '@spa'
import { createDemandRenderer } from '../charts/pivot/demand.js'
import { createDemandForecastRenderer } from '../charts/pivot/demandForecast.js'

// The demand report serves two Django renderers (with/without forecast);
// the server picks via meta.renderer.
function createDemandPivotRenderer(options, meta) {
  if (meta && meta.renderer === 'demand_forecast') {
    return createDemandForecastRenderer(options)
  }
  return createDemandRenderer(options)
}

provide(PivotRendererKey, createDemandPivotRenderer)
</script>
