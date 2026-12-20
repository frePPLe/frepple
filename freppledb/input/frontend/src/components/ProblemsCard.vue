<!--
  SPDX-FileCopyrightText: 2025 frePPLe bv
  SPDX-License-Identifier: MIT
-->

<script setup lang="js">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useOperationplansStore } from '@input/stores/operationplansStore.js';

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

const problems = computed(() => {
  return store.operationplan?.problems || [];
});

const hasProblems = computed(() => {
  return problems.value.length > 0;
});

const info = computed(() => {
  return store.operationplan?.info || '';
});

const infoLines = computed(() => {
  if (!info.value) return [];
  return info.value.split('\n').filter((line) => line.trim() !== '');
});

const hasInfo = computed(() => {
  return infoLines.value.length > 0;
});

const hasProblemsOrInfo = computed(() => {
  return hasProblems.value || hasInfo.value;
});
</script>

<template>
  <div>
    <div
      class="card-header d-flex align-items-center"
      @click="handleToggle"
      data-bs-toggle="collapse"
      data-bs-target="#widget_problems"
      aria-expanded="false"
      aria-controls="widget_problems"
    >
      <h5 class="card-title text-capitalize fs-5 me-auto">
        {{ ttt('problems') }}
      </h5>
      <span class="fa fa-arrows align-middle w-auto widget-handle"></span>
    </div>

    <div
      id="widget_problems"
      class="card-body collapse"
      :class="{ show: !isCollapsed }"
    >
      <table class="table table-sm table-hover table-borderless">
        <thead>
          <tr>
            <td>
              <b class="text-capitalize">{{ ttt('name') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('start') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('end') }}</b>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!hasProblemsOrInfo">
            <td colspan="3">{{ ttt('no problems') }}</td>
          </tr>

          <!-- Display problems -->
          <tr v-for="(problem, index) in problems" :key="`problem-${index}`">
            <td>{{ problem.description }}</td>
            <td>{{ problem.start }}</td>
            <td>{{ problem.end }}</td>
          </tr>

          <!-- Display info lines -->
          <tr v-for="(infoLine, index) in infoLines" :key="`info-${index}`">
            <td colspan="3">{{ infoLine }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
