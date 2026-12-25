<!--
  SPDX-FileCopyrightText: 2025 Frepple bv
  SPDX-License-Identifier: MIT
-->

<script setup>
import { computed } from 'vue';
import { useOperationplansStore } from './stores/operationplansStore.js';
import OperationplanDetails from '@/components/OperationplanDetails.vue';
import ErrorDialog from '@common/components/ErrorDialog.vue';

const store = useOperationplansStore();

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
</script>

<template>
  <main>
    <div>
      <div class="mb-3">
        <operationplan-details />
      </div>
      <ErrorDialog
        v-model="showErrorDialog"
        :title="store.error?.title || 'Error'"
        :message="store.error?.message || ''"
        :details="store.error?.details || ''"
        :type="store.error?.type || 'error'"
        :show-details="!!store.error?.details"
      />
    </div>
  </main>
</template>
