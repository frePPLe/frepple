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
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <not-found v-else-if="isNotFound" />
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ ttt('Failed to load this report.') }}
      <a
        href=""
        class="text-decoration-underline ms-2"
        @click.prevent="reload"
        >{{ ttt('Retry') }}</a
      >
    </div>
    <operation-plan-view
      v-else-if="meta"
      :meta="meta"
      :origin="origin"
      :search="search"
    />
  </div>
</template>

<script setup>
import OperationPlanView from './OperationPlanView.vue';
import { useReportScreen, NotFound } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';

// The operationplan family: purchase orders, manufacturing orders, work
// orders, distribution orders and the operationplan detail screens.
const { meta, loading, error, isNotFound, reload, origin, search } =
  useReportScreen(['operationplan']);
</script>
