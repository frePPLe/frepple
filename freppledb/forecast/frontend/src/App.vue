<!--
  SPDX-FileCopyrightText: 2025 Frepple bv
  SPDX-License-Identifier: MIT
-->

<script setup>
import { computed } from 'vue';
import { useForecastsStore } from './stores/forecastsStore.js';
import ForecastSelection from '@/components/ForecastSelection.vue';
import ForcastDetails from '@/components/ForcastDetails.vue';
import ErrorDialog from '@common/components/ErrorDialog.vue';
import { useI18n } from 'vue-i18n';

const { t: ttt } = useI18n();
const store = useForecastsStore();

const showErrorDialog = computed({
  get: () => !!store.error && store.error.showError,
  set: (value) => {
    if (!value) {
      store.error = {
        showError: false,
        message: '',
        details: '',
        type: 'error',
        title: '',
      };
    }
  },
});

// const globalVar = inject('getURLprefix');
</script>

<template>
  <main>
    <div>
      <div class="row mb-3">
        <ForecastSelection />
      </div>
      <div class="row mb-3">
        <ForcastDetails />
      </div>
      <ErrorDialog
        v-model="showErrorDialog"
        :title="store.error?.title || ttt('Error')"
        :message="store.error?.message || ''"
        :details="store.error?.details || ''"
        :type="store.error?.type || 'error'"
        :show-details="!!store.error?.details"
      />
    </div>
  </main>
</template>
