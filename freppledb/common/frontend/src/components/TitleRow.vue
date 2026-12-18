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
  <div class="row mt-3">
    <div class="col">
      <h1>
        {{ heading }}
        <small>
          <slot name="filter"></slot>
          &nbsp;&nbsp;<span id="curerror"></span>
        </small>
      </h1>
    </div>
    <div v-if="helpUrl" class="col-auto d-flex ms-auto align-items-top">
      <h1>
        <a
          class="ms-1"
          :href="`/static/doc/${helpUrl}`"
          target="_blank"
          data-bs-placement="top"
          data-bs-offset="0,7"
          v-tooltip="capfirst(ttt('Help'))"
        >
          <span class="fa fa-question"></span>
        </a>
      </h1>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { capfirst, t as ttt } from '../i18n.js';
import { resolveCanonicalTitle } from '../title.js';

const props = defineProps({
  title: { type: String, required: true },
  post_title: { type: String, default: '' },
  helpUrl: { type: String, default: '' },
});

const heading = computed(
  () =>
    resolveCanonicalTitle(ttt(props.title), ttt(props.post_title)).headingTitle,
);
</script>
