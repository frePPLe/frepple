/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

const { defineConfig } = require('@vue/cli-service');
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: 'freppledb',
  outputDir: 'freppledb/common/static/js/vuejs',
  assetsDir: 'freppledb/common/static',
  runtimeCompiler: true,
});
