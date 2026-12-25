<!--
  SPDX-FileCopyrightText: 2025 Frepple bv
  SPDX-License-Identifier: MIT
-->

<!--
  Slots available for override (each renders default content unless replaced):
  - `content`: Dialog body content.
  - `actions`: Dialog action buttons.
  Slot props: none are bound today; views forward `scope` empty for future use.
-->
<script setup>
import { computed } from 'vue';

// Props
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Warning',
  },
  message: {
    type: String,
    default: '',
  },
  details: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'info', // 'error', 'warning', 'info'
    validator: (value) => ['error', 'warning', 'info'].includes(value),
  },
  closable: {
    type: Boolean,
    default: false,
  },
  scrollable: {
    type: Boolean,
    default: true,
  },
  centered: {
    type: Boolean,
    default: false,
  },
});

// Emits
const emit = defineEmits(['update:modelValue', 'close']);

// Computed properties
const isVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

// Methods
const closeDialog = () => {
  isVisible.value = false;
  emit('close');
};

const handleBackdropClick = (event) => {
  if (event.target === event.currentTarget) {
    closeDialog();
  }
};
</script>

<template>
  <div>
    <Transition name="modal-fade">
      <div
        v-if="isVisible"
        class="modal fade show"
        style="display: block; z-index: 10000"
        tabindex="-1"
        role="dialog"
        @click="handleBackdropClick"
      >
        <div
          class="modal-dialog"
          :class="{ 'modal-dialog-centered': centered }"
        >
          <div class="modal-content">
            <!-- Modal Header -->
            <div class="modal-header">
              <h5 class="modal-title">{{ title }}</h5>
              <button
                v-if="closable"
                type="button"
                class="btn-close"
                aria-label="Close"
                @click="closeDialog"
              ></button>
            </div>

            <!-- Modal Body -->
            <div
              class="modal-body"
              :style="
                scrollable ? { maxHeight: '350px', overflow: 'auto' } : null
              "
            >
              <div v-if="message" class="mb-3">
                <p class="mb-0">{{ message }}</p>
              </div>

              <!-- Error Details (collapsible) -->
              <div v-if="details" class="mt-3">
                {{ details }}
              </div>

              <!-- Slot for custom content -->
              <slot name="content"></slot>
            </div>

            <!-- Modal Footer -->
            <div class="modal-footer justify-content-between">
              <slot name="actions">
                <div></div>
                <!-- Default actions -->
                <button
                  type="button"
                  class="btn btn-primary"
                  @click="closeDialog"
                >
                  Close
                </button>
              </slot>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Modal backdrop -->
    <Transition name="modal-backdrop-fade">
      <div v-if="isVisible" class="modal-backdrop fade show"></div>
    </Transition>
  </div>
</template>
