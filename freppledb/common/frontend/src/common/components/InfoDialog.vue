<!--
  Copyright (C) 2025 by frePPLe bv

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

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s linear;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .modal-dialog,
.modal-fade-leave-active .modal-dialog {
  transition: transform 0.3s ease-out;
}

.modal-fade-enter-from .modal-dialog,
.modal-fade-leave-to .modal-dialog {
  transform: translateY(-50px);
}

.modal-backdrop-fade-enter-active,
.modal-backdrop-fade-leave-active {
  transition: opacity 0.15s linear;
}

.modal-backdrop-fade-enter-from,
.modal-backdrop-fade-leave-to {
  opacity: 0;
}
</style>
