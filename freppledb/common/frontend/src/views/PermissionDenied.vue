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
  OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE
  OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
-->

<!--
  In-shell equivalent of the legacy 403 "Permission denied" page.
  Route guards redirect here when the user lacks the permission or the
  superuser flag a screen requires; the backend still enforces every
  action server-side.
-->
<template>
  <div class="alert alert-danger mt-4" role="alert">
    <h2>{{ capfirst(ttt('Permission denied')) }}</h2>
    <a :href="base + '/'" class="text-decoration-underline">{{
      ttt('Back to dashboard')
    }}</a>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useSpaStore } from '../stores/spaStore';
import { ttt, capfirst } from '../i18n';

const store = useSpaStore();
const base = computed(() => store.base);
</script>
