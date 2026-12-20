<!--
  SPDX-FileCopyrightText: 2026 frePPLe bv
  SPDX-License-Identifier: MIT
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
import { capfirst, ttt } from '../i18n.js';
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
