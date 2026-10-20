<template>
  <div id="timebuckets" class="modal fade" role="dialog" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content" style="width: 500px">
        <div class="modal-header">
          <h5 class="modal-title">{{ capfirst(t('time buckets')) }}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('Close')"></button>
        </div>
        <div class="modal-body">
          <div class="row" style="padding-bottom: 15px">
            <div class="col">
              {{ capfirst(t('bucket size')) }}&nbsp;&nbsp;
              <div class="dropdown" style="display: inline">
                <button
                  class="form-control d-inline w-auto dropdown-toggle"
                  type="button"
                  id="horizonbuckets1"
                  data-bs-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="true"
                >
                  {{ horizonbuckets }}&nbsp;&nbsp;<span class="caret"></span>
                </button>
                <ul class="dropdown-menu" id="horizonbucketsul">
                  <li v-for="bucket in buckets" :key="bucket">
                    <a class="dropdown-item" href="#" @click.prevent="horizonbuckets = bucket">{{ t(bucket) }}</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="row mb-3">
            <div class="col">
              <input
                type="radio"
                class="ms-0 form-check-input align-text-bottom"
                name="horizontype"
                value="0"
                :checked="!horizontype"
                @change="horizontype = false"
              />
              &nbsp;&nbsp;{{ capfirst(t('from')) }}&nbsp;
              <input
                name="horizonstart"
                type="date"
                class="form-control w-auto d-inline"
                v-model="horizonstart"
              />
              &nbsp;{{ t('till') }}&nbsp;
              <input name="horizonend" type="date" class="form-control w-auto d-inline" v-model="horizonend" />
            </div>
          </div>

          <div class="row">
            <div class="col">
              <input
                type="radio"
                class="ms-0 form-check-input align-text-bottom"
                name="horizontype"
                value="1"
                :checked="horizontype"
                @change="horizontype = true"
              />&nbsp;&nbsp; {{ capfirst(t('from')) }}
              <input
                style="width: 4.5em"
                name="horizonbefore"
                type="number"
                class="form-control d-inline arrows ps-2 pe-2"
                min="0"
                max="99"
                v-model.number="horizonbefore"
              />&nbsp;
              {{ t('before till') }}
              <input
                style="width: 4.5em"
                name="horizonlength"
                type="number"
                class="form-control d-inline arrows ps-2 pe-2"
                min="1"
                max="99"
                v-model.number="horizonlength"
              />&nbsp;
              <div class="dropdown" style="display: inline">
                <button
                  style="padding-left: 6px; padding-right: 6px"
                  class="form-control w-auto d-inline dropdown-toggle"
                  type="button"
                  id="horizonunit1"
                  data-bs-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  {{ unitLabel }}
                </button>
                <ul class="dropdown-menu" id="horizonunitul" style="top: auto">
                  <li><a class="dropdown-item" href="#" @click.prevent="horizonunit = 'day'">{{ t('days') }}</a></li>
                  <li><a class="dropdown-item" href="#" @click.prevent="horizonunit = 'week'">{{ t('weeks') }}</a></li>
                  <li><a class="dropdown-item" href="#" @click.prevent="horizonunit = 'month'">{{ t('months') }}</a></li>
                </ul>
              </div>
              &nbsp;{{ t('after current date') }}
            </div>
          </div>
        </div>
        <div class="modal-footer justify-content-between">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">{{ capfirst(t('Cancel')) }}</button>
          <button type="button" class="btn btn-primary" @click="ok">{{ t('OK') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useBootstrapStore } from '../stores/bootstrap'
import { t, capfirst } from '../i18n'

const store = useBootstrapStore()
const { horizon } = storeToRefs(store)

const buckets = computed(() => horizon.value.buckets || [])
const horizonbuckets = ref(horizon.value.user.horizonbuckets || '')
const horizonstart = ref(horizon.value.user.horizonstart || '')
const horizonend = ref(horizon.value.user.horizonend || '')
const horizontype = ref(!!horizon.value.user.horizontype)
const horizonbefore = ref(horizon.value.user.horizonbefore || 0)
const horizonlength = ref(horizon.value.user.horizonlength || 12)
const horizonunit = ref(horizon.value.user.horizonunit || 'day')

const unitLabel = computed(() => {
  if (horizonunit.value === 'week') return t('weeks')
  if (horizonunit.value === 'month') return t('months')
  return t('days')
})

watch(
  () => horizon.value.user,
  (u) => {
    if (!u) return
    horizonbuckets.value = u.horizonbuckets || horizonbuckets.value
    horizonstart.value = u.horizonstart || horizonstart.value
    horizonend.value = u.horizonend || horizonend.value
    horizontype.value = !!u.horizontype
    horizonbefore.value = u.horizonbefore ?? horizonbefore.value
    horizonlength.value = u.horizonlength ?? horizonlength.value
    horizonunit.value = u.horizonunit || horizonunit.value
  },
)

async function ok() {
  try {
    await store.saveHorizon({
      horizonbuckets: horizonbuckets.value,
      horizonstart: horizonstart.value || '',
      horizonend: horizonend.value || '',
      horizontype: horizontype.value ? '1' : '0',
      horizonbefore: String(horizonbefore.value ?? 0),
      horizonlength: String(horizonlength.value ?? 1),
      horizonunit: horizonunit.value,
    })
  } catch (error) {
    console.error('Failed to save the time horizon', error)
  }
  window.location.reload()
}
</script>
