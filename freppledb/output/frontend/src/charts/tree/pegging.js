/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

/*
 * Demand pegging renderer.
 *
 * Port of the formatters and grid hooks from the legacy
 * output/pegging.html template (removed; SPA-native): a jqGrid treeGrid whose
 * 'operationplans' column is rendered as an inline SVG Gantt chart.
 */

export function createPeggingRenderer({ prefix = '', t = (s) => s } = {}) {
  function buildcolor(rowdata) {
    let thenumber = parseInt(rowdata.color);
    if (rowdata.inventory_item || rowdata.leadtime) {
      if (!isNaN(thenumber)) {
        if (thenumber >= 100 && thenumber < 999999) return '#008000';
        if (thenumber === 0) return '#f00';
        if (thenumber === 999999) return 'white';
        thenumber = Math.round((thenumber / 100) * 255);
        return 'rgb(' + 255 + ',' + thenumber + ',' + 0 + ')';
      }
    } else {
      const thedelay = Math.round(parseInt(rowdata.delay) / 8640) / 10;
      if (parseInt(rowdata.criticality) === 999) return '#f00';
      if (thedelay < 0) return '#008000';
      if (thedelay === 0) return '#008000';
      if (thedelay > 0) {
        if (thenumber > 100 || thenumber < 0) return '#f00';
        return (
          'rgb(' +
          255 +
          ',' +
          Math.round((thenumber / 100) * 255) +
          ',' +
          0 +
          ')'
        );
      }
    }
    return 'rgb(111,111,255)';
  }

  function escapeAttribute(val) {
    if (typeof val === 'string' || val instanceof String)
      return val
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
    return val;
  }

  function ganttcell(cellvalue, options, rowdata) {
    const gantt = window.gantt;
    const map = {
      MO: 'manufacturingorder',
      WO: 'workorder',
      PO: 'purchaseorder',
      DO: 'distributionorder',
      DLVR: 'deliveryorder',
    };

    const headerW = window.jQuery('#jqgh_grid_operationplans').width() || 1;
    const scale = headerW / 10000;
    const EPS_DOM = (10000 / headerW) * 0.5;
    const laneRight = [];

    const ops = (rowdata.operationplans || []).slice().sort((a, b) => {
      const as = Number(a.start_ts ?? a.startdate ?? a.x ?? 0);
      const bs = Number(b.start_ts ?? b.startdate ?? b.x ?? 0);
      if (as !== bs) return as - bs;
      const ae = Number(a.end_ts ?? a.enddate ?? (a.x ?? 0) + (a.w ?? 0));
      const be = Number(b.end_ts ?? b.enddate ?? (b.x ?? 0) + (b.w ?? 0));
      if (ae !== be) return ae - be;
      const ax = Number(a.x) || 0;
      const bx = Number(b.x) || 0;
      if (ax !== bx) return ax - bx;
      const aw = Number(a.w) || 0;
      const bw = Number(b.w) || 0;
      if (aw !== bw) return aw - bw;
      return String(a.reference || '').localeCompare(String(b.reference || ''));
    });

    const result = [];
    for (const data of ops) {
      const pxStart = Number(data.x) || 0;
      const pxWidth = Math.max(Number(data.w) || 0, 1);
      const pxEnd = pxStart + pxWidth;

      let row = 0;
      for (; row < laneRight.length; ++row) {
        if (pxStart >= laneRight[row] - EPS_DOM) {
          laneRight[row] = pxEnd;
          break;
        }
      }
      if (row >= laneRight.length) laneRight.push(pxEnd);

      const typePath = map[data.type] || '';
      const href = typePath
        ? `${prefix}/data/input/${typePath}/?reference=${encodeURIComponent(String(data.reference || ''))}`
        : '#';

      let rect =
        `<a href="${href}">` +
        `<rect class="opplan" x="${pxStart}" y="${-row * gantt.rowsize}" ` +
        `fill="${buildcolor(data)}" width="${pxWidth}" height="${gantt.rowsize - 3}"`;
      if (data.status === 'proposed') rect += ' fill-opacity="0.5"';
      for (const [k, v] of Object.entries(data)) {
        if (v == null) continue;
        if (k === 'w' || k === 'x') continue;
        rect += ` data-${k}="${escapeAttribute(String(v))}"`;
      }
      rect += '/></a>';
      result.push(rect);
    }

    result.push(
      `<line x1="${rowdata.due}" y1="${gantt.rowsize}" x2="${rowdata.due}" y2="-${
        laneRight.length * gantt.rowsize
      }" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`,
    );
    result.push(
      `<line x1="${rowdata.current}" y1="${gantt.rowsize}" x2="${rowdata.current}" y2="-${
        laneRight.length * gantt.rowsize
      }" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`,
    );

    return (
      `<svg width="100%" height="${gantt.rowsize * laneRight.length + 3}px">` +
      `<g class="transformer" transform="scale(${scale},1) translate(0, ${
        (laneRight.length - 1) * gantt.rowsize + 3
      })" title="${laneRight.length}">` +
      result.join('\n') +
      `</g></svg>`
    );
  }

  function reslistfmt(cellvalue) {
    if (cellvalue === undefined || cellvalue === '') return '';
    let result = '';
    for (const i in cellvalue)
      result +=
        cellvalue[i] +
        '<a href="' +
        `${prefix}/detail/input/resource/` +
        window.admin_escape(cellvalue[i]) +
        "/\" onclick='event.stopPropagation()'>" +
        "<span class='ps-2 fa fa-caret-right'></span>" +
        '</a><br>';
    return result;
  }

  function buildtooltip() {
    const el = this;
    const attr = (n) => window.jQuery(el).attr('data-' + n);
    const gettext = window.gettext || ((s) => s);
    let extra = '';
    let thedelay = Math.round(parseFloat(parseInt(attr('delay'))) / 8640) / 10;
    if (thedelay < 0.1) thedelay = '' + -thedelay + ' days early';
    else if (thedelay > 0.1) thedelay = '' + thedelay + ' days late';
    else thedelay = 'on time';
    if (attr('description'))
      extra += gettext('description') + ': ' + attr('description') + '<br>';
    if (attr('batch'))
      extra += gettext('batch') + ': ' + attr('batch') + '<br>';
    const type = attr('type');
    const fmtNum = (v) => (window.grid ? window.grid.formatNumber(v) : v);
    const common = (kindLabel) =>
      gettext(kindLabel) +
      '<br>' +
      (attr('operation') ? attr('operation') + '<br>' : '') +
      gettext('reference') +
      ': ' +
      attr('reference') +
      '<br>' +
      extra +
      gettext('start') +
      ': ' +
      attr('startdate') +
      '<br>' +
      gettext('end') +
      ': ' +
      attr('enddate') +
      '<br>' +
      gettext('quantity') +
      ': ' +
      fmtNum(parseFloat(attr('quantity'))) +
      '<br>' +
      (attr('required_quantity') != null
        ? gettext('required quantity') +
          ': ' +
          fmtNum(parseFloat(attr('required_quantity'))) +
          '<br>'
        : '') +
      gettext('criticality') +
      ': ' +
      attr('criticality') +
      '<br>' +
      gettext('delay') +
      ': ' +
      thedelay +
      '<br>' +
      gettext('status') +
      ': ' +
      gettext(attr('status')) +
      '<br>';
    if (type === 'MO') return common('manufacturing order');
    if (type === 'WO') return common('work order');
    if (type === 'PO')
      return common('purchase order').replace(
        '<br>',
        ' ' +
          attr('item') +
          ' @ ' +
          attr('location') +
          '<br>' +
          (attr('supplier')
            ? gettext('supplier') + ': ' + attr('supplier') + '<br>'
            : ''),
      );
    if (type === 'DO')
      return common('distribution order').replace(
        '<br>',
        ' ' +
          attr('item') +
          ' @ ' +
          attr('location') +
          '<br>' +
          (attr('origin')
            ? gettext('origin') + ': ' + attr('origin') + '<br>'
            : ''),
      );
    if (type === 'STCK')
      return (
        gettext('inventory') +
        '<br>' +
        attr('item') +
        ' @ ' +
        attr('location') +
        '<br>' +
        gettext('quantity') +
        ': ' +
        fmtNum(parseFloat(attr('quantity'))) +
        '<br>'
      );
    if (type === 'DLVR')
      return (
        gettext('customer delivery') +
        '<br>' +
        extra +
        attr('item') +
        ' @ ' +
        attr('location') +
        '<br>' +
        gettext('demand') +
        ': ' +
        attr('demand') +
        '<br>' +
        gettext('start') +
        ': ' +
        attr('startdate') +
        '<br>' +
        gettext('end') +
        ': ' +
        attr('enddate') +
        '<br>' +
        gettext('quantity') +
        ': ' +
        fmtNum(parseFloat(attr('quantity'))) +
        '<br>' +
        gettext('criticality') +
        ': ' +
        attr('criticality') +
        '<br>' +
        gettext('delay') +
        ': ' +
        thedelay +
        '<br>' +
        gettext('status') +
        ': ' +
        gettext(attr('status')) +
        '<br>'
      );
    return '';
  }

  return {
    id: 'pegging',
    zoom: true,
    globals: {
      ganttcell,
      reslistfmt,
      buildcolor,
      escapeAttribute,
      buildtooltip,
    },
    init() {
      if (window.gantt && window.gantt.header) window.gantt.header();
      window
        .jQuery('#jqgh_grid_operationplans')
        .css('overflow-x', 'scroll')
        .scroll(() => window.gantt && window.gantt.scroll());
    },
    update(data) {
      window.jQuery('#curerror').html('');
      if (data.rows && data.rows.length === 0) {
        window
          .jQuery('#content-main')
          .replaceWith(
            window
              .jQuery('<h2 style="padding:30px">')
              .text(t('This demand has not been planned')),
          );
        return;
      }
      window.jQuery('#grid').jqGrid('gridResize', { shrinkToFit: false });
      window.jQuery('svg rect').each(function () {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: buildtooltip,
          animation: false,
          html: true,
          container: 'body',
          offset: [0, 7],
          customClass: 'opacity-100',
        });
      });
    },
  };
}
