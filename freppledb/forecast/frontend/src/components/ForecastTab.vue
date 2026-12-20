<!--
  SPDX-FileCopyrightText: 2025 frePPLe bv
  SPDX-License-Identifier: MIT
-->

<script setup lang="js">
import ForecastEditFormCard from '@/components/ForecastEditFormCard.vue';
import ForecastParametersCard from '@/components/ForecastParametersCard.vue';
import ForecastGraph from '@/components/ForecastGraph.vue';
import ForecastTable from '@/components/ForecastTable.vue';
</script>

<template>
  <div>
    <ForecastGraph />
    <ForecastTable />
    <div class="row mb-3" data-ng-show="showtab=='forecast'">
      <div class="col-12 col-lg-auto mb-3">
        <ForecastEditFormCard />
      </div>
      <div class="col-12 col-lg-auto mb-3">
        <ForecastParametersCard />
      </div>
    </div>
  </div>
</template>
