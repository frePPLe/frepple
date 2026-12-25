<!--
  SPDX-FileCopyrightText: 2025 Frepple bv
  SPDX-License-Identifier: MIT
-->

<script setup>
import { useI18n } from 'vue-i18n';
import { useOperationplansStore } from '@input/stores/operationplansStore.js';
import { numberFormat } from '@common/utils.js';
import { computed } from 'vue';

const { t: ttt } = useI18n({
  useScope: 'global', // This is crucial for reactivity
  inheritLocale: true,
});

const store = useOperationplansStore();

const currentOperationplan = store.operationplan;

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

const filteredUpstream = computed(() => {
  if (!store.operationplan['upstreamoperationplans']) return [];
  return store.operationplan.upstreamoperationplans.filter(
    (peg) => peg[11] !== 2,
  );
});

const urlPrefix = computed(() => window.url_prefix || '');

function buildPrefixedUrl(url, reference = null) {
  if (reference === null || reference === undefined || reference === '') {
    return `${urlPrefix.value}${url}`;
  }

  const encodedReference = encodeURIComponent(reference);
  const suffix = url.endsWith('/') && !url.includes('?') ? '/' : '';

  return `${urlPrefix.value}${url}${encodedReference}${suffix}`;
}
</script>

<template>
  <div>
    <div
      class="card-header d-flex align-items-center"
      data-bs-toggle="collapse"
      @click="handleToggle"
      data-bs-target="#widget_upstream"
      aria-expanded="false"
      aria-controls="widget_upstream"
    >
      <h5 class="card-title fs-5 me-auto text-capitalize">
        {{ ttt('upstream operations') }}
      </h5>
      <span class="fa fa-arrows align-middle w-auto widget-handle"></span>
    </div>
    <div
      id="widget_upstream"
      class="card-body collapse"
      :class="{ show: !isCollapsed }"
      style="max-height: 15em; overflow-y: auto; overflow-x: hidden"
    >
      <table class="table table-sm table-hover table-borderless">
        <thead>
          <tr>
            <td>
              <b class="text-capitalize">{{ ttt('level') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('reference') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('type') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('operation') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('status') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('item') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('location') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('start date') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('end date') }}</b>
            </td>
            <td>
              <b class="text-capitalize">{{ ttt('quantity') }}</b>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!currentOperationplan.upstreamoperationplans">
            <td colspan="8">{{ ttt('no upstream information') }}</td>
          </tr>
          <tr v-for="(peg, key) in filteredUpstream" :key="key">
            <td>
              <span
                v-if="peg[11] == 0"
                class="fa fa-fw fa-caret-right"
                @click="store.expandOrCollapse(key, 'upstream')"
              ></span>
              <span
                v-if="peg[11] == 1"
                class="fa fa-fw fa-caret-down"
                @click="store.expandOrCollapse(key, 'upstream')"
              ></span>
              <span v-if="peg[11] == 3" class="fa fa-fw fa-circle-thin"></span>
              &nbsp;{{ peg[0] }}
            </td>

            <td v-if="peg[2] === 'MO'">
              {{ peg[1] }}
              <a
                :href="
                  buildPrefixedUrl(
                    '/data/input/manufacturingorder/?noautofilter&parentreference=',
                    peg[1],
                  )
                "
              >
                <span class="fa fa-caret-right"></span>
              </a>
            </td>
            <td v-if="peg[2] === 'WO'">
              {{ peg[1] }}
              <a
                :href="
                  buildPrefixedUrl(
                    '/data/input/workorder/?noautofilter&parentreference=',
                    peg[1],
                  )
                "
              >
                <span class="fa fa-caret-right"></span>
              </a>
            </td>
            <td v-if="peg[2] === 'DO'">
              {{ peg[1] }}
              <a
                :href="
                  buildPrefixedUrl(
                    '/data/input/distributionorder/?noautofilter&parentreference=',
                    peg[1],
                  )
                "
              >
                <span class="fa fa-caret-right"></span>
              </a>
            </td>
            <td v-if="peg[2] === 'PO'">
              {{ peg[1] }}
              <a
                :href="
                  buildPrefixedUrl(
                    '/data/input/purchaseorder/?noautofilter&parentreference=',
                    peg[1],
                  )
                "
              >
                <span class="fa fa-caret-right"></span>
              </a>
            </td>
            <td v-if="peg[2] === 'STCK'">{{ peg[1] }}</td>

            <td>{{ peg[2] }}</td>

            <td v-if="['MO', 'WO'].includes(peg[2])">
              {{ peg[3] }}
              <a
                :href="buildPrefixedUrl('/detail/input/operation/', peg[3])"
                role="input/operation"
              >
                <span class="fa fa-caret-right"></span>
              </a>
            </td>
            <td v-if="!['MO', 'WO'].includes(peg[2])">{{ peg[3] }}</td>

            <td>{{ peg[4] }}</td>

            <td>
              {{ peg[5] }}
              <a
                v-if="peg[5]"
                :href="buildPrefixedUrl('/detail/input/item/', peg[5])"
                role="input/item"
                @click="store.opendetail(event)"
              >
                <span class="fa fa-caret-right"></span>
              </a>
            </td>

            <td>
              {{ peg[6] }}
              <a
                v-if="peg[6]"
                :href="buildPrefixedUrl('/detail/input/location/', peg[6])"
                role="input/location"
                @click="store.opendetail(event)"
              >
                <span class="fa fa-caret-right"></span>
              </a>
            </td>

            <td>{{ peg[7] }}</td>
            <td>{{ peg[8] }}</td>
            <td>{{ numberFormat(peg[9]) }} / {{ numberFormat(peg[10]) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
