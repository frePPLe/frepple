/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

// D3, imported from the pnpm package (`d3@3.5.17`).
//
// This is the only module that names the dependency. Screens and renderers
// import it from here (relatively inside the spa frontend, from `@spa` in the
// app packages): d3 is a plain module, not a global. The bundle interop that
// makes d3 v3 usable as an ES module lives in
// freppledb/common/frontend/d3Interop.js.
//
// d3 v3 is kept on purpose: the chart code is written against its API
// (d3.scale.ordinal, d3.svg.axis, d3.event, ...).
import d3 from 'd3';

export default d3;
export { d3 };
