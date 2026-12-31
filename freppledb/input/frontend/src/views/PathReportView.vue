<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<template>
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <not-found v-else-if="isNotFound" />
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ ttt('Failed to load this report.') }}
      <a
        href=""
        class="text-decoration-underline ms-2"
        @click.prevent="reload"
        >{{ ttt('Retry') }}</a
      >
    </div>
    <path-view
      v-else-if="meta"
      :meta="meta"
      :origin="origin"
      :search="search"
    />
  </div>
</template>

<script setup>
import { provide } from 'vue';
import PathView from './PathView.vue';
import { useReportScreen, NotFound, TreeCreatorKey } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';
import { clearScopedSvgs } from '@spa/d3/scoped.js';
import { escapeHtml } from '@common/utils.js';

function createPathRenderer({ prefix = '', d3: injectedD3 = null } = {}) {
  const d3 = injectedD3;
  let nodes = [];
  let links = [];
  let operations = {};
  let resources = {};
  let buffers = {};
  let realdepth_levels = {};
  let minlevel = 0;
  let maxlevel = 0;
  let width_level = 150;
  let svgRoot = null;
  let graphGroup = null;
  let shapes = null;
  let routing_label_overlay = null;
  let path = null;
  let level_controls = null;
  let force = null;
  let zoomBehavior = null;
  let controlsGroup = null;
  let zoomState = { translate: [0, 0], scale: 1 };
  let hostObserver = null;
  let hostResizeTimer = null;
  let rowHoverTimer = null;
  let rowHoverRow = null;
  let rowHoverBound = false;
  const collapsed_upstream = {};
  const collapsed_downstream = {};
  const visible_nodes = {};

  let mountRoot = null;

  // The app router bundles are built in library mode and carry no CSS, and
  // the shell document does not link the SPA stylesheet: the graph styles of
  // path.html are injected once here instead.
  function ensurePathStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('frepple-path-styles')) return;
    const style = document.createElement('style');
    style.id = 'frepple-path-styles';
    style.textContent = `
#svggraph {
  background-color: var(--bs-card-bg);
  cursor: default;
  user-select: none;
}
#svggraph svg {
  cursor: move;
}
#svggraph text.id {
  pointer-events: none;
  text-anchor: middle;
  fill: #fff;
  font-weight: 600;
  letter-spacing: 0.01em;
}
#svggraph g.node-routing text.id,
#svggraph g.node-alternate text.id,
#svggraph g.node-split text.id {
  font-weight: 700;
  paint-order: stroke;
  stroke: rgba(15, 23, 42, 0.55);
  stroke-width: 2.5px;
  stroke-linejoin: round;
}
.collapse-control {
  cursor: pointer;
  pointer-events: all;
}
.collapse-control-icon {
  stroke: #475569;
  stroke-width: 1.8;
  stroke-linecap: round;
  pointer-events: all;
}
#buffer-tooltip {
  position: fixed;
  pointer-events: none;
  white-space: pre;
  z-index: 9999;
  display: none;
}
@keyframes path-node-shake {
  0%, 100% { transform: var(--node-translate) rotate(0deg); }
  15% { transform: var(--node-translate) rotate(-3deg); }
  30% { transform: var(--node-translate) rotate(3deg); }
  45% { transform: var(--node-translate) rotate(-2deg); }
  60% { transform: var(--node-translate) rotate(2deg); }
  75% { transform: var(--node-translate) rotate(-1deg); }
}
g.path-node-highlight rect.bg-rect,
g.path-node-highlight ellipse.bg-ellipse {
  stroke: #f59e0b !important;
  stroke-width: 3px !important;
  filter: url(#glowfilter) !important;
}
g.path-node-highlight {
  animation: path-node-shake 0.5s ease;
}
`;
    document.head.appendChild(style);
  }

  const el = () => {
    if (mountRoot) {
      // D3Chart wrapper or PathView template ref.
      if (mountRoot.matches?.('#svggraph,[data-d3-single]')) return mountRoot;
      const found = mountRoot.querySelector?.('#svggraph,[data-d3-path]');
      if (found) return found;
      return mountRoot;
    }
    if (typeof document !== 'undefined')
      return document.getElementById('svggraph');
    return null;
  };

  function isOperationNode(d) {
    return (
      d &&
      [
        'operation',
        'operation_alternate',
        'routing',
        'split',
        'alternate',
        'itemsupplier',
        'itemdistribution',
        'itemdistribution_alternate',
      ].includes(d.type)
    );
  }

  function nodeColor(type) {
    switch (type) {
      case 'buffer':
        return 'var(--frepple-color-buffer, #059669)';
      case 'resource':
        return 'var(--frepple-color-resource, #f97316)';
      case 'operation':
        return 'var(--frepple-color-operation, #2563eb)';
      case 'operation_alternate':
        return 'var(--frepple-color-alternate-operation, #60a5fa)';
      case 'itemsupplier':
        return 'var(--frepple-color-itemsupplier, #0d9488)';
      case 'itemdistribution':
        return 'var(--frepple-color-itemdistribution, #0ea5e9)';
      case 'itemdistribution_alternate':
        return 'var(--frepple-color-alternate-itemdistribution, #06b6d4)';
      case 'routing':
        return 'var(--frepple-color-routing, #93c5fd)';
      case 'alternate':
      case 'split':
        return 'var(--frepple-color-alternate, #0f172a)';
      default:
        return 'var(--frepple-color-operation, #2563eb)';
    }
  }

  function reslistfmt(cellvalue) {
    if (cellvalue === undefined || cellvalue === '') return '';
    let result = '';
    for (const i in cellvalue) {
      const name = Array.isArray(cellvalue[i]) ? cellvalue[i][0] : cellvalue[i];
      result +=
        escapeHtml(name) +
        '<a href="' +
        `${prefix}/detail/input/resource/` +
        window.admin_escape(String(name)) +
        "/\" onclick='event.stopPropagation()'>" +
        "<span class='ps-2 fa fa-caret-right'></span>" +
        '</a><br>';
    }
    return result;
  }

  function isNonClickableOperationType(type) {
    return [
      'purchase',
      'itemsupplier',
      'itemdistribution',
      'itemdistribution_alternate',
    ].includes(type);
  }

  function clickedShaped(d) {
    if (isNonClickableOperationType(d.type)) return;
    window.location.href = `${prefix}/detail/input/${d.type.replace('_alternate', '').replace('routing', 'operation')}/${window.admin_escape(d.name)}/`;
  }

  // ---- hover feedback: tooltip, grid row highlight, pan and shake ----

  function tooltipElement() {
    if (typeof document === 'undefined') return null;
    return document.getElementById('buffer-tooltip');
  }

  function rowOperationText(row) {
    const cell = row?.querySelector('td[aria-describedby="grid_operation"]');
    return (cell?.textContent || '').trim();
  }

  function gridApi() {
    const jq = typeof window !== 'undefined' ? window.jQuery : null;
    if (!jq) return { jq: null, grid: null, ids: [] };
    const grid = jq('#grid');
    if (!grid.length) return { jq, grid: null, ids: [] };
    try {
      return { jq, grid, ids: grid.jqGrid('getDataIDs') || [] };
    } catch {
      return { jq, grid: null, ids: [] };
    }
  }

  function clearRowHighlight() {
    const jq = typeof window !== 'undefined' ? window.jQuery : null;
    if (jq) jq('#grid').find('.table-success').removeClass('table-success');
  }

  function highlightRows(names) {
    const { jq, grid, ids } = gridApi();
    if (!jq || !grid) return;
    let first = null;
    for (const id of ids) {
      const row = grid.find('#' + jq.escapeSelector(String(id)));
      const text = rowOperationText(row[0]);
      if (text && names.indexOf(text) >= 0) {
        row.addClass('table-success');
        if (!first) first = row;
      }
    }
    if (!first) return;
    const body = first.closest('.ui-jqgrid-bdiv');
    if (!body.length) return;
    const rowOffset = first[0].offsetTop;
    const scrollTop = body.scrollTop();
    const bodyH = body.height();
    const rowH = first.outerHeight();
    if (rowOffset < scrollTop || rowOffset + rowH > scrollTop + bodyH) {
      body.stop().animate({ scrollTop: rowOffset - bodyH / 2 + rowH / 2 }, 200);
    }
  }

  function showNodeTooltip(node) {
    const tip = tooltipElement();
    if (tip) {
      tip.textContent = node.tooltip ? node.tooltip.join('\n') : node.name;
      tip.style.display = 'block';
    }
    highlightRows(node.operationNames || [node.name]);
  }

  function positionNodeTooltip() {
    const tip = tooltipElement();
    const jq = typeof window !== 'undefined' ? window.jQuery : null;
    const ev = injectedD3.event;
    if (!tip || !jq || !ev) return;
    const tipW = jq(tip).outerWidth();
    const tipH = jq(tip).outerHeight();
    let x = ev.clientX + 10;
    let y = ev.clientY - 32;
    if (x + tipW > window.innerWidth) x = ev.clientX - tipW - 10;
    if (y + tipH > window.innerHeight) y = ev.clientY - tipH - 8;
    if (y < 0) y = ev.clientY + 16;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }

  function hideNodeTooltip() {
    const tip = tooltipElement();
    if (tip) tip.style.display = 'none';
    clearRowHighlight();
  }

  function panToNode(target) {
    if (!svgRoot || !zoomBehavior) return;
    const vbAttr = svgRoot.attr('viewBox');
    if (!vbAttr) return;
    const [vbX, vbY, vbW, vbH] = vbAttr.split(/[\s,]+/).map(Number);
    const scale = zoomState.scale || 1;
    const [tx, ty] = zoomState.translate || [0, 0];
    const nx = target.x * scale + tx;
    const ny = target.y * scale + ty;
    const margin = 60;
    if (
      nx > vbX + margin &&
      nx < vbX + vbW - margin &&
      ny > vbY + margin &&
      ny < vbY + vbH - margin
    )
      return;
    const newTx = vbX + vbW / 2 - target.x * scale;
    const newTy = vbY + vbH / 2 - target.y * scale;
    zoomBehavior.translate([newTx, newTy]);
    zoomState = { translate: [newTx, newTy], scale };
    const transform =
      'translate(' + newTx + ',' + newTy + ') scale(' + scale + ')';
    for (const group of [graphGroup, controlsGroup]) {
      if (group) group.transition().duration(300).attr('transform', transform);
    }
  }

  function highlightNode(node, operationText) {
    if (!shapes) return;
    shapes.each(function (data) {
      if (!data) return;
      const matches =
        data.id === node.id ||
        (data.operationNames &&
          data.operationNames.indexOf(operationText) >= 0);
      if (!matches) return;
      const selection = injectedD3.select(this);
      this.style.setProperty(
        '--node-translate',
        selection.attr('transform') || 'translate(0,0)',
      );
      selection.classed('path-node-highlight', true);
    });
  }

  function clearNodeHighlight() {
    if (shapes)
      injectedD3
        .selectAll('g.path-node-highlight')
        .classed('path-node-highlight', false);
  }

  function hoverRow(row) {
    const operationText = rowOperationText(row);
    if (!operationText || !(operationText in operations)) return;
    const target = nodes[operations[operationText]];
    if (!target) return;
    panToNode(target);
    highlightNode(target, operationText);
  }

  function onRowEnter(ev) {
    const row = ev.currentTarget;
    if (rowHoverTimer) clearTimeout(rowHoverTimer);
    rowHoverRow = row;
    rowHoverTimer = setTimeout(() => {
      rowHoverTimer = null;
      if (rowHoverRow === row) hoverRow(row);
    }, 1000);
  }

  function onRowLeave() {
    if (rowHoverTimer) {
      clearTimeout(rowHoverTimer);
      rowHoverTimer = null;
    }
    rowHoverRow = null;
    clearNodeHighlight();
  }

  function bindRowHover() {
    const jq = typeof window !== 'undefined' ? window.jQuery : null;
    if (!jq || rowHoverBound) return;
    jq(document).on('mouseenter.pathRenderer', '#grid tr.jqgrow', onRowEnter);
    jq(document).on('mouseleave.pathRenderer', '#grid tr.jqgrow', onRowLeave);
    rowHoverBound = true;
  }

  function unbindRowHover() {
    const jq = typeof window !== 'undefined' ? window.jQuery : null;
    if (!jq || !rowHoverBound) return;
    jq(document).off('mouseenter.pathRenderer', '#grid tr.jqgrow');
    jq(document).off('mouseleave.pathRenderer', '#grid tr.jqgrow');
    rowHoverBound = false;
  }

  // ---- viewport fit and live resize ----

  function hostMetrics() {
    const target = el();
    if (!target) return null;
    const style =
      typeof getComputedStyle === 'function' ? getComputedStyle(target) : null;
    const padX = style
      ? (parseFloat(style.paddingLeft) || 0) +
        (parseFloat(style.paddingRight) || 0)
      : 0;
    const padY = style
      ? (parseFloat(style.paddingTop) || 0) +
        (parseFloat(style.paddingBottom) || 0)
      : 0;
    return {
      el: target,
      width: (target.clientWidth || 800) - padX,
      height: (target.clientHeight || 400) - padY,
    };
  }

  function fitGraphToHost() {
    if (!svgRoot) return;
    const metrics = hostMetrics();
    if (!metrics) return;
    let bbox_min_x = Infinity,
      bbox_max_x = -Infinity;
    let bbox_min_y = Infinity,
      bbox_max_y = -Infinity;
    for (let fi = 0; fi < nodes.length; fi++) {
      const nd = nodes[fi];
      if (!visible_nodes[nd.id]) continue;
      const hw = nd.halfW || 52;
      let hh = nd.halfH || 14;
      if (
        (nd.type === 'routing' ||
          nd.type === 'alternate' ||
          nd.type === 'split') &&
        nd.numsuboperations > 0
      ) {
        if (nd.type === 'alternate' || nd.type === 'split')
          hh = 13 * (2 + nd.numsuboperations);
        else hh = 13 * 1.4;
      }
      if (nd.x - hw < bbox_min_x) bbox_min_x = nd.x - hw;
      if (nd.x + hw > bbox_max_x) bbox_max_x = nd.x + hw;
      if (nd.y - hh < bbox_min_y) bbox_min_y = nd.y - hh;
      if (nd.y + hh > bbox_max_y) bbox_max_y = nd.y + hh;
    }
    if (!isFinite(bbox_min_x) || !isFinite(bbox_min_y)) return;
    const fitPad = 40;
    let vb_x = bbox_min_x - fitPad;
    let vb_y = bbox_min_y - fitPad;
    let vb_w = bbox_max_x - bbox_min_x + 2 * fitPad;
    let vb_h = bbox_max_y - bbox_min_y + 2 * fitPad;
    const graphW = metrics.width;
    const graphH = metrics.height;
    const viewportAspect = graphW / graphH;
    const contentAspect = vb_w / vb_h;
    if (contentAspect < viewportAspect) {
      const newW = vb_h * viewportAspect;
      vb_x -= (newW - vb_w) / 2;
      vb_w = newW;
    } else {
      const newH = vb_w / viewportAspect;
      vb_y -= (newH - vb_h) / 2;
      vb_h = newH;
    }
    svgRoot
      .attr('width', graphW)
      .attr('height', graphH)
      .attr('viewBox', vb_x + ' ' + vb_y + ' ' + vb_w + ' ' + vb_h);
    metrics.el.scrollTop = 0;
    metrics.el.scrollLeft = 0;
  }

  function resize() {
    if (!svgRoot) return;
    const metrics = hostMetrics();
    if (!metrics) return;
    svgRoot.attr('width', metrics.width).attr('height', metrics.height);
  }

  function disconnectHostObserver() {
    if (hostResizeTimer) {
      clearTimeout(hostResizeTimer);
      hostResizeTimer = null;
    }
    if (!hostObserver) return;
    try {
      hostObserver.disconnect();
    } catch {
      /* ignore */
    }
    hostObserver = null;
  }

  function observeHost() {
    disconnectHostObserver();
    const target = el();
    if (!target || typeof ResizeObserver === 'undefined') return;
    hostObserver = new ResizeObserver(() => {
      if (hostResizeTimer) clearTimeout(hostResizeTimer);
      hostResizeTimer = setTimeout(() => {
        hostResizeTimer = null;
        resize();
      }, 120);
    });
    hostObserver.observe(target);
  }

  // ---- collapse helpers (ported from path.html) ----

  function collectReachable(nodeid, reverse) {
    const visited = {};
    const stack = [nodeid];
    visited[nodeid] = true;
    while (stack.length) {
      const current = stack.pop();
      for (const l of links) {
        const src = l.source.id;
        const tgt = l.target.id;
        let next = -1;
        if (reverse) {
          if (tgt === current) next = src;
        } else if (src === current) next = tgt;
        if (next >= 0 && !visited[next]) {
          visited[next] = true;
          stack.push(next);
        }
      }
    }
    return visited;
  }

  function getLevelSeedIds(level) {
    const seeds = {};
    for (const n of nodes) if (n.level === level) seeds[n.id] = true;
    return seeds;
  }

  function expandHiddenWithRoutingFamilies(hidden_nodes, reverse) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const node of nodes) {
        if (!hidden_nodes[node.id] || node.parent < 0) continue;
        const parentnode = nodes[node.parent];
        if (!parentnode || parentnode.type !== 'routing') continue;
        if (!hidden_nodes[parentnode.id]) {
          hidden_nodes[parentnode.id] = true;
          changed = true;
        }
        for (const sibling of nodes)
          if (sibling.parent === parentnode.id) {
            if (!hidden_nodes[sibling.id]) {
              hidden_nodes[sibling.id] = true;
              changed = true;
            }
            const branch = collectReachable(sibling.id, reverse);
            for (const id in branch)
              if (!hidden_nodes[id]) {
                hidden_nodes[id] = true;
                changed = true;
              }
          }
      }
    }
    return hidden_nodes;
  }

  function hideHiddenRoutingUpstreamBuffers(hidden_nodes, preserve_upstream) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const node of nodes) {
        if (!hidden_nodes[node.id] || node.parent < 0) continue;
        const parentnode = nodes[node.parent];
        if (!parentnode || parentnode.type !== 'routing') continue;
        const upstream_nodes = collectReachable(node.id, true);
        for (const id in upstream_nodes) {
          const un = nodes[parseInt(id)];
          if (
            un &&
            un.type === 'buffer' &&
            !preserve_upstream[id] &&
            !hidden_nodes[id]
          ) {
            hidden_nodes[id] = true;
            changed = true;
          }
        }
      }
    }
    return hidden_nodes;
  }

  function hideHiddenOperationUpstreams(hidden_nodes, preserve_upstream) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const node of nodes) {
        if (!hidden_nodes[node.id] || !isOperationNode(node)) continue;
        const upstream_nodes = collectReachable(node.id, true);
        for (const id in upstream_nodes)
          if (!preserve_upstream[id] && !hidden_nodes[id]) {
            hidden_nodes[id] = true;
            changed = true;
          }
      }
    }
    return hidden_nodes;
  }

  function hideResourcesOfHiddenNodes(hidden_nodes, preserve_visible) {
    for (const node of nodes) {
      if (node.type !== 'resource') continue;
      if (preserve_visible && preserve_visible[node.id]) continue;
      let all_ops_hidden = true;
      let has_any_op = false;
      for (const l of links) {
        if (l.type !== 'load') continue;
        if (l.target.id !== node.id) continue;
        has_any_op = true;
        if (!hidden_nodes[l.source.id]) {
          all_ops_hidden = false;
          break;
        }
      }
      if (has_any_op && all_ops_hidden) hidden_nodes[node.id] = true;
    }
    return hidden_nodes;
  }

  function hideOperationsWithAllBuffersHidden(hidden_nodes, preserve_visible) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const node of nodes) {
        if (hidden_nodes[node.id]) continue;
        if (preserve_visible && preserve_visible[node.id]) continue;
        if (!isOperationNode(node)) continue;
        let has_any_buffer = false;
        let all_buffers_hidden = true;
        for (const l of links) {
          if (l.type !== 'flow') continue;
          let buf = null;
          if (l.source.id === node.id && l.target.type === 'buffer')
            buf = l.target;
          else if (l.target.id === node.id && l.source.type === 'buffer')
            buf = l.source;
          if (!buf) continue;
          has_any_buffer = true;
          if (!hidden_nodes[buf.id]) {
            all_buffers_hidden = false;
            break;
          }
        }
        if (has_any_buffer && all_buffers_hidden) {
          hidden_nodes[node.id] = true;
          changed = true;
        }
      }
    }
    return hidden_nodes;
  }

  function hideBuffersOfHiddenProducers(hidden_nodes, preserve_visible) {
    for (const node of nodes) {
      if (node.type !== 'buffer') continue;
      if (preserve_visible[node.id]) continue;
      let has_any_producer = false;
      let all_producers_hidden = true;
      for (const l of links) {
        if (l.type !== 'flow') continue;
        if (l.target.id !== node.id) continue;
        if (!isOperationNode(l.source)) continue;
        has_any_producer = true;
        if (!hidden_nodes[l.source.id]) {
          all_producers_hidden = false;
          break;
        }
      }
      if (has_any_producer && all_producers_hidden)
        hidden_nodes[node.id] = true;
    }
    return hidden_nodes;
  }

  function applyVisibilityFilters() {
    for (const n of nodes) visible_nodes[n.id] = true;

    const preserve_visible = {};
    let effective_upstream = null;
    let effective_downstream = null;

    for (const lvl in collapsed_upstream)
      if (collapsed_upstream[lvl])
        if (effective_upstream === null || parseFloat(lvl) < effective_upstream)
          effective_upstream = parseFloat(lvl);
    for (const lvl in collapsed_downstream)
      if (collapsed_downstream[lvl])
        if (
          effective_downstream === null ||
          parseFloat(lvl) > effective_downstream
        )
          effective_downstream = parseFloat(lvl);

    if (effective_upstream !== null) {
      let hidden_upstream = {};
      const upstream_seeds = getLevelSeedIds(effective_upstream);
      for (const seed in upstream_seeds) preserve_visible[seed] = true;
      for (const seed in upstream_seeds) {
        const reach = collectReachable(parseInt(seed), true);
        for (const id in reach)
          if (!upstream_seeds[id]) hidden_upstream[id] = true;
      }
      hidden_upstream = expandHiddenWithRoutingFamilies(hidden_upstream, true);
      hidden_upstream = hideBuffersOfHiddenProducers(
        hidden_upstream,
        preserve_visible,
      );
      hidden_upstream = hideOperationsWithAllBuffersHidden(
        hidden_upstream,
        preserve_visible,
      );
      hidden_upstream = hideResourcesOfHiddenNodes(
        hidden_upstream,
        preserve_visible,
      );
      for (const id in hidden_upstream)
        if (!preserve_visible[id]) visible_nodes[id] = false;
    }

    if (effective_downstream !== null) {
      let hidden_downstream = {};
      const downstream_seeds = getLevelSeedIds(effective_downstream);
      const preserve_upstream_path = {};
      for (const seed in downstream_seeds) {
        preserve_visible[seed] = true;
        const reach = collectReachable(parseInt(seed), true);
        for (const id in reach) preserve_upstream_path[id] = true;
      }
      for (const seed in downstream_seeds) {
        const reach = collectReachable(parseInt(seed), false);
        for (const id in reach)
          if (!downstream_seeds[id]) hidden_downstream[id] = true;
      }
      hidden_downstream = expandHiddenWithRoutingFamilies(
        hidden_downstream,
        false,
      );
      hidden_downstream = hideHiddenOperationUpstreams(
        hidden_downstream,
        preserve_upstream_path,
      );
      hidden_downstream = hideHiddenRoutingUpstreamBuffers(
        hidden_downstream,
        preserve_upstream_path,
      );
      hidden_downstream = hideBuffersOfHiddenProducers(
        hidden_downstream,
        preserve_visible,
      );
      hidden_downstream = hideOperationsWithAllBuffersHidden(
        hidden_downstream,
        preserve_visible,
      );
      hidden_downstream = hideResourcesOfHiddenNodes(
        hidden_downstream,
        preserve_visible,
      );
      for (const id in hidden_downstream)
        if (!preserve_visible[id]) visible_nodes[id] = false;
    }

    if (shapes)
      shapes.style('display', (d) => (visible_nodes[d.id] ? null : 'none'));
    if (path)
      path.style('display', (d) =>
        visible_nodes[d.source.id] && visible_nodes[d.target.id]
          ? null
          : 'none',
      );
    if (level_controls) {
      level_controls.style('display', (d) => {
        for (const lvl in collapsed_upstream)
          if (collapsed_upstream[lvl] && d.level > parseFloat(lvl))
            return 'none';
        for (const lvl2 in collapsed_downstream)
          if (collapsed_downstream[lvl2] && d.level < parseFloat(lvl2))
            return 'none';
        return null;
      });
      level_controls
        .selectAll('line.level-upstream-vertical')
        .style('display', (d) =>
          d.show_upstream && !collapsed_upstream[d.level] ? null : 'none',
        );
      level_controls
        .selectAll('line.level-downstream-vertical')
        .style('display', (d) =>
          d.show_downstream && !collapsed_downstream[d.level] ? null : 'none',
        );
    }
    updateLevelControlPositions();
  }

  function toggleCollapsedLevel(level, direction) {
    const set =
      direction === 'upstream' ? collapsed_upstream : collapsed_downstream;
    if (set[level]) delete set[level];
    else {
      for (const existing in set) if (set[existing]) delete set[existing];
      set[level] = true;
    }
    applyVisibilityFilters();
  }

  function clickedLevelCollapseControl(d, direction) {
    injectedD3.event.stopPropagation();
    toggleCollapsedLevel(d.level, direction);
  }

  // ---- layout ----

  function nodeTransform(d) {
    if (d.parent >= 0 && d.suboperindex >= 0) {
      // Suboperation of a routing — compute desired width (no scale transform)
      var parentnode = nodes[d.parent];
      var parentw = parentnode && parentnode.halfW ? 2 * parentnode.halfW : 105;
      var subops =
        parentnode && parentnode.numsuboperations > 0
          ? parentnode.numsuboperations
          : 1;
      var subop_margin = 8;
      var pill_margin = 4;
      var slot_w = (parentw - 2 * subop_margin) / subops;
      d._subopW = slot_w - 2 * pill_margin;
    }
    return 'translate(' + d.x + ' ' + d.y + ')';
  }

  function resizeSubopRects() {
    if (!shapes) return;
    shapes.each(function (d) {
      if (d.parent >= 0 && d.suboperindex >= 0 && d._subopW) {
        var rect = d3.select(this).select('rect.bg-rect');
        if (!rect.empty()) {
          rect
            .attr('width', d._subopW)
            .attr('x', -d._subopW / 2)
            .attr('rx', 13)
            .attr('ry', 13);
          d.halfW = d._subopW / 2;
        }
      }
    });
  }

  function updateGraphGeometry() {
    if (shapes) shapes.attr('transform', nodeTransform);
    resizeSubopRects();
    drawPaths();
    updateLevelControlPositions();
    if (routing_label_overlay)
      routing_label_overlay
        .selectAll('text.id')
        .attr('x', function (d) {
          return d.x;
        })
        .attr('y', function (d) {
          return d.y + 4;
        });
  }

  function updateLevelControlPositions() {
    if (!level_controls) return;

    // Find the absolute topmost y of any node or its children (regardless of visibility)
    var top_y = Infinity;
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var ny = node.y;
      // For resources, account for their ellipse height
      if (node.type === 'resource') {
        ny = node.y - (node.halfH || 14);
      }
      // For routing/alternate/split parents, account for children above center
      else if (
        (node.type === 'routing' ||
          node.type === 'alternate' ||
          node.type === 'split') &&
        node.numsuboperations
      ) {
        if (node.type === 'alternate' || node.type === 'split')
          ny = node.y - 13; // badge is above center
        else ny = node.y - 40; // routing box top
      }
      if (ny < top_y) top_y = ny;
    }

    if (!isFinite(top_y)) top_y = 60;

    var controls_y = top_y - 40;
    level_controls.attr('transform', function (d) {
      return 'translate(' + d.x + ' ' + controls_y + ')';
    });
  }

  // Update force layout (called automatically each iteration)
  function tick(e) {
    var k = 2 * e.alpha;
    // Bring operations vertically closer to the center and
    // horizontally close to the position linked to their level.
    shapes.attr('transform', function (d) {
      if (
        d.type == 'operation' ||
        d.type == 'operation_alternate' ||
        d.type == 'routing' ||
        d.type == 'split' ||
        d.type == 'alternate' ||
        d.type == 'buffer'
      ) {
        if (d.parent >= 0) {
          if (d.suboperindex < 0) {
            // Suboperation of an alternate or split operation
            d.x = nodes[d.parent].x;
            d.y =
              nodes[d.parent].y +
              (d.suboperindex + nodes[d.parent].numsuboperations + 1) * 30 -
              5;
          } else {
            // Suboperation of a routing
            var parentnode = nodes[d.parent];
            var parentw =
              parentnode && parentnode.halfW ? 2 * parentnode.halfW : 105;
            var halfparentw = parentw / 2;
            var subop_margin = 8;
            d.y = nodes[d.parent].y;
            d.x =
              nodes[d.parent].x -
              halfparentw +
              subop_margin +
              ((d.suboperindex - 0.5) * (parentw - 2 * subop_margin)) /
                nodes[d.parent].numsuboperations;
          }
        } else {
          var target_x = width_level * (0.5 + maxlevel - d.level);
          // Hard-pin all top-level nodes to their exact level column
          d.x = target_x;
          if (d.type != 'buffer') d.y += ((1000 - d.y) * k) / 10;
        }
      } else if (d.parent < 0) {
        // Hard-pin all top-level nodes to their exact level column (except resources)
        if (d.type !== 'resource')
          d.x = width_level * (0.5 + maxlevel - d.level);
        d.y += ((1000 - d.y) * k) / 10;
      }
      if (d.parent >= 0 && d.suboperindex >= 0) {
        // Suboperation of a routing — compute desired width (no scale transform)
        var parentnode2 = nodes[d.parent];
        var parentw2 =
          parentnode2 && parentnode2.halfW ? 2 * parentnode2.halfW : 105;
        var subops2 =
          parentnode2 && parentnode2.numsuboperations > 0
            ? parentnode2.numsuboperations
            : 1;
        var subop_margin2 = 8;
        var pill_margin2 = 4;
        var slot_w2 = (parentw2 - 2 * subop_margin2) / subops2;
        d._subopW = slot_w2 - 2 * pill_margin2;
      }
      return 'translate(' + d.x + ' ' + d.y + ')';
    });

    resizeSubopRects();

    // Gradually increase the repulsive charges between objects to "-2000 * object size"
    for (var i in e.charges)
      if (e.charges[i])
        e.charges[i] -=
          (2000 * (nodes[i].numsuboperations + 1) + e.charges[i]) * 0.3;

    // Draw paths
    drawPaths();
  }

  function drawPaths() {
    if (!path) return;

    // Pre-compute per-operation load link indices so we can spread dashed lines.
    // Group by source operation id: each load link gets an index and a count.
    var loadByOp = {};
    path.each(function (d) {
      if (d.type !== 'load') return;
      var opId = d.source.id;
      if (!loadByOp[opId]) loadByOp[opId] = [];
      loadByOp[opId].push(d);
    });
    for (var opId in loadByOp) {
      var grp = loadByOp[opId];
      // Sort by target resource y so the spread order is stable
      grp.sort(function (a, b) {
        return a.target.y - b.target.y;
      });
      for (var gi = 0; gi < grp.length; gi++) {
        grp[gi]._loadIndex = gi;
        grp[gi]._loadCount = grp.length;
      }
    }

    path.attr('d', function (d) {
      var sx = d.source.x;
      var sy = d.source.y;
      var tx = d.target.x;
      var ty = d.target.y;

      if (d.source.type == 'itemsupplier') {
        var sdx = tx - sx;
        var sdy = ty - sy;
        var shw = d.source.halfW || 52;
        var sscale = Math.max(Math.abs(sdx) / shw, Math.abs(sdy) / 13);
        if (sscale > 0) {
          sx += sdx / sscale;
          sy += sdy / sscale;
        }
      }
      if (d.target.type == 'itemsupplier') {
        var tdx = sx - tx;
        var tdy = sy - ty;
        var thw = d.target.halfW || 52;
        var tscale2 = Math.max(Math.abs(tdx) / thw, Math.abs(tdy) / 13);
        if (tscale2 > 0) {
          tx += tdx / tscale2;
          ty += tdy / tscale2;
        }
      }
      if (
        d.source.type == 'itemdistribution' ||
        d.source.type == 'itemdistribution_alternate'
      ) {
        var dsx = tx - sx;
        var dsy = ty - sy;
        var dshw = d.source.halfW || 52;
        var dscale = Math.max(Math.abs(dsx) / dshw, Math.abs(dsy) / 13);
        if (dscale > 0) {
          sx += dsx / dscale;
          sy += dsy / dscale;
        }
      }
      if (
        d.target.type == 'itemdistribution' ||
        d.target.type == 'itemdistribution_alternate'
      ) {
        var dtx = sx - tx;
        var dty = sy - ty;
        var dthw = d.target.halfW || 52;
        var tscale = Math.max(Math.abs(dtx) / dthw, Math.abs(dty) / 13);
        if (tscale > 0) {
          tx += dtx / tscale;
          ty += dty / tscale;
        }
      }
      // Also handle operations and routings with dynamic width
      var pillTypesPath = [
        'operation',
        'operation_alternate',
        'routing',
        'alternate',
        'split',
      ];
      if (pillTypesPath.indexOf(d.source.type) >= 0 && d.source.halfW) {
        var osdx = tx - sx,
          osdy = ty - sy;
        var oscale = Math.max(
          Math.abs(osdx) / d.source.halfW,
          Math.abs(osdy) / 13,
        );
        if (oscale > 0) {
          sx += osdx / oscale;
          sy += osdy / oscale;
        }
      }
      if (pillTypesPath.indexOf(d.target.type) >= 0 && d.target.halfW) {
        var otdx = sx - tx,
          otdy = sy - ty;
        var otscale = Math.max(
          Math.abs(otdx) / d.target.halfW,
          Math.abs(otdy) / 13,
        );
        if (otscale > 0) {
          tx += otdx / otscale;
          ty += otdy / otscale;
        }
      }
      if (d.source.type == 'resource') {
        var rsdx = tx - sx;
        var rsdy = ty - sy;
        var rshw = d.source.halfW || 22;
        var rshh = d.source.halfH || 14;
        var rsscale = Math.max(Math.abs(rsdx) / rshw, Math.abs(rsdy) / rshh);
        if (rsscale > 0) {
          sx += rsdx / rsscale;
          sy += rsdy / rsscale;
        }
      }
      if (d.target.type == 'resource') {
        var rtdx = sx - tx;
        var rtdy = sy - ty;
        var rthw = d.target.halfW || 22;
        var rthh = d.target.halfH || 14;
        var rtscale = Math.max(Math.abs(rtdx) / rthw, Math.abs(rtdy) / rthh);
        if (rtscale > 0) {
          tx += rtdx / rtscale;
          ty += rtdy / rtscale;
        }
      }

      var mx = (sx + tx) / 2;
      var my = (sy + ty) / 2;

      // For load links sharing a source operation, spread control points vertically
      // so the dashed lines fan out and don't overlap each other.
      if (d.type === 'load' && d._loadCount > 1) {
        var spreadTotal = 12 * (d._loadCount - 1);
        var offset = -spreadTotal / 2 + d._loadIndex * 12;
        my += offset;
      }

      var cp1x = (sx + mx) / 2;
      var cp1y = my;
      var cp2x = (mx + tx) / 2;
      var cp2y = my;
      return (
        'M' +
        sx +
        ',' +
        sy +
        'C' +
        cp1x +
        ',' +
        cp1y +
        ' ' +
        cp1x +
        ',' +
        cp1y +
        ' ' +
        mx +
        ',' +
        my +
        'C' +
        cp2x +
        ',' +
        cp2y +
        ' ' +
        cp2x +
        ',' +
        cp2y +
        ' ' +
        tx +
        ',' +
        ty
      );
    });
  }

  // ---- graph build + render ----

  function build(jsondata) {
    const d = injectedD3;
    const host = el();
    if (!d || !host) return;
    if (force) force.stop();
    nodes = [];
    links = [];
    operations = {};
    resources = {};
    buffers = {};
    realdepth_levels = {};
    minlevel = 0;
    maxlevel = 0;
    for (const k in visible_nodes) delete visible_nodes[k];

    const rows = (jsondata && jsondata.rows) || [];
    let count = -1;
    const itemsuppliers_by_buffer = {};

    for (const row of rows) {
      const opName = row.operation || row.item || row.id;
      if (!opName) continue;
      if (opName in operations && row.type !== 'purchase') continue;

      const level = parseInt(row.realdepth) || 0;
      realdepth_levels[level] = true;
      if (level < minlevel) minlevel = level;
      if (level > maxlevel) maxlevel = level;

      let parentoper = -1;
      if (row.parentoper != null && row.parentoper in operations)
        parentoper = operations[row.parentoper];

      let nodetype = 'operation';
      if (row.alternate === 'true' || row.alternate === true)
        nodetype = 'operation_alternate';
      if (['alternate', 'routing', 'split'].includes(row.type))
        nodetype = row.type;
      else if (row.type === 'purchase') nodetype = 'itemsupplier';
      else if (row.type === 'distribution')
        nodetype =
          row.alternate === 'true'
            ? 'itemdistribution_alternate'
            : 'itemdistribution';

      const numsuboperations =
        row.numsuboperations != null
          ? Math.abs(parseInt(row.numsuboperations))
          : 0;

      let supplier_buffer_key = null;
      let operindex = -1;
      if (nodetype === 'itemsupplier' && Array.isArray(row.buffers)) {
        supplier_buffer_key = row.buffers
          .map((b) => b[0])
          .sort()
          .join('|');
        if (
          supplier_buffer_key &&
          supplier_buffer_key in itemsuppliers_by_buffer
        )
          operindex = itemsuppliers_by_buffer[supplier_buffer_key];
      }
      if (operindex < 0) {
        count += 1;
        operindex =
          nodes.push({
            id: count,
            level,
            name: opName,
            operationNames: [opName],
            item: row.item || opName,
            tooltip:
              row.type === 'purchase'
                ? [
                    opName.replace(' from ', ' from:\n') +
                      ' (' +
                      (row.priority || 1) +
                      ')',
                  ]
                : [opName],
            weight: 1,
            type: nodetype,
            parent: parentoper,
            suboperindex:
              row.suboperation != null ? parseInt(row.suboperation) : 0,
            numsuboperations,
            halfW: 52,
            halfH: 13,
            y: 1000 + count,
            charge: parentoper > -1 ? 0 : -200,
          }) - 1;
        if (supplier_buffer_key)
          itemsuppliers_by_buffer[supplier_buffer_key] = operindex;
      } else if (nodetype === 'itemsupplier') {
        const parts = opName.split(' from ');
        const merged =
          (parts.length > 1 ? parts[1] : opName) +
          ' (' +
          (row.priority || 1) +
          ')';
        const node = nodes[operindex];
        if (node.tooltip.indexOf(merged) < 0) node.tooltip.push(merged);
        if (node.operationNames.indexOf(opName) < 0)
          node.operationNames.push(opName);
      }
      operations[opName] = nodes[operindex].id;

      // depends links
      if (Array.isArray(row.blockedby))
        for (const b of row.blockedby)
          if (b && b[0] in operations)
            links.push({
              source: nodes[operations[b[0]]],
              target: nodes[operindex],
              type: 'depends',
            });
      if (Array.isArray(row.blocking))
        for (const b of row.blocking)
          if (b && b[0] in operations)
            links.push({
              source: nodes[operindex],
              target: nodes[operations[b[0]]],
              type: 'depends',
            });

      // resource load links
      if (Array.isArray(row.resources))
        for (const res of row.resources) {
          const rname = res && res[0];
          if (!rname) continue;
          if (!(rname in resources)) {
            count += 1;
            resources[rname] =
              nodes.push({
                id: count,
                level: level,
                name: rname,
                weight: 1,
                type: 'resource',
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 950 + count,
                charge: -200,
              }) - 1;
          }
          links.push({
            source: nodes[operindex],
            target: nodes[resources[rname]],
            type: 'load',
          });
        }

      // buffer flow links
      if (Array.isArray(row.buffers))
        for (const buf of row.buffers) {
          const bname = buf && buf[0];
          if (!bname) continue;
          const producer = buf[1] > 0;
          const isInfinite = buf[2] === 'infinite';
          const buflevel = producer ? level - 0.5 : level + 0.5;
          if (buflevel < minlevel) minlevel = buflevel;
          if (buflevel > maxlevel) maxlevel = buflevel;
          if (bname in buffers) {
            const bn = nodes[buffers[bname]];
            if (bn.level < buflevel) bn.level = buflevel;
            if (isInfinite) bn.infinite = true;
            if (producer)
              links.push({
                source: nodes[operindex],
                target: nodes[buffers[bname]],
                type: 'flow',
              });
            else
              links.push({
                source: nodes[buffers[bname]],
                target: nodes[operindex],
                type: 'flow',
              });
          } else {
            count += 1;
            buffers[bname] =
              nodes.push({
                id: count,
                level: buflevel,
                name: bname,
                weight: 1,
                type: 'buffer',
                infinite: isInfinite,
                numsuboperations: 0,
                y: 1050,
                charge: -200,
              }) - 1;
            if (producer)
              links.push({
                source: nodes[operindex],
                target: nodes[buffers[bname]],
                type: 'flow',
              });
            else
              links.push({
                source: nodes[buffers[bname]],
                target: nodes[operindex],
                type: 'flow',
              });
          }
        }
    }

    if (!nodes.length) {
      disconnectHostObserver();
      onRowLeave();
      hideNodeTooltip();
      host.innerHTML = '';
      svgRoot = null;
      graphGroup = null;
      shapes = null;
      routing_label_overlay = null;
      path = null;
      level_controls = null;
      controlsGroup = null;
      return;
    }

    // Ensure all arrows point left-to-right (source.level > target.level).
    let levelChanged = true;
    let maxRelaxIter = 50;
    while (levelChanged && maxRelaxIter-- > 0) {
      levelChanged = false;
      for (const lnk of links) {
        if (lnk.type !== 'flow' && lnk.type !== 'depends') continue;
        const src = lnk.source;
        const tgt = lnk.target;
        if (
          lnk.type === 'depends' &&
          src.parent >= 0 &&
          src.parent === tgt.parent
        )
          continue;
        let srcLevel = src.level;
        if (src.parent >= 0 && nodes[src.parent])
          srcLevel = Math.max(srcLevel, nodes[src.parent].level);
        let tgtLevel = tgt.level;
        if (tgt.parent >= 0 && nodes[tgt.parent])
          tgtLevel = Math.max(tgtLevel, nodes[tgt.parent].level);
        if (srcLevel > tgtLevel) continue;
        const gap = src.type === 'buffer' || tgt.type === 'buffer' ? 0.5 : 1;
        const requiredLevel = tgtLevel + gap;
        let nodeToFix = src;
        if (src.parent >= 0 && nodes[src.parent]) nodeToFix = nodes[src.parent];
        if (nodeToFix.level < requiredLevel) {
          nodeToFix.level = requiredLevel;
          if (requiredLevel > maxlevel) maxlevel = requiredLevel;
          levelChanged = true;
        }
      }
    }

    // Compact levels to a dense 0.5 sequence so unused depths don't waste space.
    const uniqueLevels = {};
    for (const n of nodes) uniqueLevels[n.level] = true;
    const sortedLevels = Object.keys(uniqueLevels)
      .map(parseFloat)
      .sort((a, b) => a - b);
    const levelMap = {};
    for (let i = 0; i < sortedLevels.length; i++)
      levelMap[sortedLevels[i]] = i * 0.5;
    for (const n of nodes) n.level = levelMap[n.level];
    const remapped_realdepth = {};
    for (const rdl in realdepth_levels) {
      const orig = parseFloat(rdl);
      if (levelMap[orig] !== undefined)
        remapped_realdepth[levelMap[orig]] = true;
    }
    realdepth_levels = remapped_realdepth;
    for (const level in collapsed_upstream)
      if (!(level in realdepth_levels)) delete collapsed_upstream[level];
    for (const level in collapsed_downstream)
      if (!(level in realdepth_levels)) delete collapsed_downstream[level];
    minlevel = sortedLevels.length > 0 ? 0 : minlevel;
    maxlevel =
      sortedLevels.length > 0 ? (sortedLevels.length - 1) * 0.5 : maxlevel;

    host.innerHTML = '';
    ensurePathStyles();
    const metrics = hostMetrics();
    const width = metrics ? metrics.width : host.clientWidth || 800;
    const height = 2000;

    width_level = width / (maxlevel - minlevel + 1);
    if (width_level < 500) width_level = 500;
    for (const n of nodes) n.x = width_level * (0.5 + maxlevel - n.level);

    force = d.layout
      .force()
      .gravity(0)
      .charge((n) => n.charge)
      .linkStrength((link) => (link.type === 'load' ? 0.5 : 1))
      .size([width, height])
      .nodes(nodes)
      .links(links)
      .on('tick', tick)
      .stop();

    svgRoot = d
      .select(host)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('preserveAspectRatio', 'xMinYMin meet');
    graphGroup = svgRoot.append('g');

    const defs = svgRoot.append('defs');
    defs.html(`
      <filter id="dropshadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#00000028"/>
      </filter>
      <filter id="glowfilter" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#ff8c3a55"/>
      </filter>
      <g id="icon-itemsupplier" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-44,-5 h2 l2.5,7 h7 l2,-5 h-9.5" stroke-width="1.5"/>
        <path d="M-40,-3 v5 M-36.5,-3 v5 M-43,3.5 h11" stroke-width="1.1"/>
        <circle cx="-40.5" cy="6.5" r="1.8" fill="#fff" stroke="none"/>
        <circle cx="-34" cy="6.5" r="1.8" fill="#fff" stroke="none"/>
      </g>
      <g id="icon-itemdistribution" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-47,-2.5 h12 v-3.5 h5.5 l4,4 v6 h-2.5 M-47,-2.5 v7 M-47,4.5 h2.5 M-36.5,4.5 h3 M-27.5,4.5 h3" stroke-width="1.4"/>
        <path d="M-30.5,-5.5 l3,3" stroke-width="1.1"/>
        <circle cx="-40.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
        <circle cx="-30.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
      </g>
      <g id="icon-itemdistribution_alternate" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-47,-2.5 h12 v-3.5 h5.5 l4,4 v6 h-2.5 M-47,-2.5 v7 M-47,4.5 h2.5 M-36.5,4.5 h3 M-27.5,4.5 h3" stroke-width="1.4"/>
        <path d="M-30.5,-5.5 l3,3" stroke-width="1.1"/>
        <circle cx="-40.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
        <circle cx="-30.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
      </g>
    `);
    for (const [id, points] of [
      ['arrow', '0,-4 10,0 0,4'],
      ['dependsmarker', '0,-4 10,0 0,4 5,0'],
    ])
      defs
        .append('marker')
        .attr('id', id)
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 6)
        .attr('markerWidth', 5)
        .attr('markerHeight', 5)
        .attr('orient', 'auto')
        .append('polygon')
        .attr('points', points)
        .style('fill', 'var(--frepple-color-flow, #475569)');

    path = graphGroup
      .selectAll('path.graphlink')
      .data(links)
      .enter()
      .append('path')
      .attr('class', (l) => 'graphlink ' + l.type)
      .attr('fill', 'none')
      .attr('stroke', (l) =>
        l.type === 'load'
          ? 'var(--frepple-color-load, #94a3b8)'
          : 'var(--frepple-color-flow, #475569)',
      )
      .attr('stroke-width', (l) => (l.type === 'load' ? 1.2 : 1.5))
      .attr('stroke-dasharray', (l) => (l.type === 'load' ? '5,4' : null))
      .attr('marker-mid', (l) =>
        l.type === 'load'
          ? null
          : l.type === 'depends'
            ? 'url(#dependsmarker)'
            : 'url(#arrow)',
      );

    const nodeDrag = d3.behavior
      .drag()
      .on('dragstart', function (d) {
        if (d.parent >= 0) return;
        d3.event.sourceEvent.stopPropagation();
      })
      .on('drag', function (d) {
        if (d.parent >= 0) return;
        d.x += d3.event.dx;
        d.y += d3.event.dy;
        const parentw = d.halfW ? 2 * d.halfW : 105;
        const halfparentw = parentw / 2;
        for (let ci = 0; ci < nodes.length; ci++) {
          const child = nodes[ci];
          if (child.parent !== d.id) continue;
          if (child.suboperindex >= 0) {
            const subop_margin = 8;
            child.y = d.y;
            child.x =
              d.x -
              halfparentw +
              subop_margin +
              ((child.suboperindex - 0.5) * (parentw - 2 * subop_margin)) /
                d.numsuboperations;
          } else {
            child.x = d.x;
            child.y =
              d.y + (child.suboperindex + d.numsuboperations + 1) * 30 - 5;
          }
        }
        updateGraphGeometry();
      });

    shapes = graphGroup
      .selectAll('g.path-node')
      .data(nodes)
      .enter()
      .append('g')
      .attr('class', (n) => 'path-node node-' + n.type)
      .style('cursor', (n) =>
        isNonClickableOperationType(n.type) ? 'default' : 'pointer',
      )
      .on('click', function (n) {
        if (d.event && d.event.defaultPrevented) return;
        clickedShaped(n);
      })
      .on('mouseover', function (n) {
        showNodeTooltip(n);
      })
      .on('mousemove', function () {
        positionNodeTooltip();
      })
      .on('mouseout', function () {
        const ev = injectedD3.event;
        if (ev && ev.relatedTarget && this.contains(ev.relatedTarget)) return;
        hideNodeTooltip();
      })
      .call(nodeDrag);

    shapes
      .filter((n) => n.type === 'resource')
      .append('ellipse')
      .attr('class', 'bg-ellipse resource')
      .attr('rx', 22)
      .attr('ry', 14)
      .style('fill', (n) => nodeColor(n.type))
      .style('filter', 'url(#glowfilter)');
    shapes
      .filter((n) => n.type === 'buffer')
      .append('polygon')
      .attr('points', '0,-14 16,0 0,14 -16,0')
      .style('fill', (n) => nodeColor(n.type))
      .style('filter', 'url(#dropshadow)');
    const infiniteBuffers = shapes.filter(
      (n) => n.type === 'buffer' && n.infinite,
    );
    for (const cx of [-4, 4])
      infiniteBuffers
        .append('circle')
        .attr('cx', cx)
        .attr('cy', 0)
        .attr('r', 4)
        .attr('fill', 'none')
        .attr('stroke', '#fff')
        .attr('stroke-width', 1.5)
        .style('pointer-events', 'none');
    shapes
      .filter((n) => n.type !== 'resource' && n.type !== 'buffer')
      .append('rect')
      .attr('class', (n) => 'bg-rect ' + n.type)
      .attr('x', -52)
      .attr('y', -13)
      .attr('width', 104)
      .attr('height', 26)
      .attr('rx', 13)
      .attr('ry', 13)
      .attr('transform', (n) =>
        n.numsuboperations && ['routing', 'alternate', 'split'].includes(n.type)
          ? `scale(1,${n.type === 'routing' ? 1.4 : 2 + n.numsuboperations})`
          : null,
      )
      .style('fill', (n) => nodeColor(n.type))
      .style('stroke', (n) =>
        n.type === 'routing'
          ? 'var(--frepple-color-routing-stroke, #64748b)'
          : ['alternate', 'split'].includes(n.type)
            ? 'var(--frepple-color-alternate-stroke, #475569)'
            : 'none',
      )
      .style('stroke-width', (n) =>
        ['routing', 'alternate', 'split'].includes(n.type) ? 1.5 : 0,
      )
      .style('filter', 'url(#dropshadow)')
      .style('opacity', (n) => (n.suboperindex > 0 ? 0.75 : 1));
    shapes
      .filter((n) =>
        [
          'itemsupplier',
          'itemdistribution',
          'itemdistribution_alternate',
        ].includes(n.type),
      )
      .append('use')
      .attr('xlink:href', (n) => '#icon-' + n.type)
      .style('pointer-events', 'none');
    shapes
      .filter(
        (n) =>
          n.type !== 'buffer' &&
          (!['operation', 'operation_alternate'].includes(n.type) ||
            n.suboperindex <= 0),
      )
      .append('text')
      .attr('class', 'id')
      .attr('x', 0)
      .attr('y', 4)
      .text((n) =>
        [
          'itemsupplier',
          'itemdistribution',
          'itemdistribution_alternate',
        ].includes(n.type)
          ? n.item
          : n.name,
      );

    shapes.each(function (n) {
      const group = d.select(this);
      const text = group.select('text.id');
      if (text.empty()) return;
      const textWidth = text.node().getBBox().width;
      if (n.type === 'resource') {
        n.halfW = Math.max(22, textWidth / 2 + 18);
        group.select('ellipse.bg-ellipse').attr('rx', n.halfW);
      } else {
        const hasIcon = [
          'itemsupplier',
          'itemdistribution',
          'itemdistribution_alternate',
        ].includes(n.type);
        const leftPad = hasIcon ? 40 : 16;
        n.halfW = Math.max(60, leftPad + textWidth + 16) / 2;
        group
          .select('rect.bg-rect')
          .attr('width', 2 * n.halfW)
          .attr('x', -n.halfW);
        if (hasIcon) {
          group
            .select('use')
            .attr('transform', `translate(${-n.halfW + 52} 0)`);
          text.attr('x', -n.halfW + leftPad + textWidth / 2);
        }
      }
    });

    let maxHalfWidth = 0;
    for (const n of nodes) maxHalfWidth = Math.max(maxHalfWidth, n.halfW || 0);
    const neededWidthLevel = (maxHalfWidth + 20) * 2;
    if (neededWidthLevel > width_level) {
      width_level = neededWidthLevel;
      for (const n of nodes) n.x = width_level * (0.5 + maxlevel - n.level);
    }

    shapes
      .filter((n) => ['routing', 'alternate', 'split'].includes(n.type))
      .select('text.id')
      .remove();
    routing_label_overlay = graphGroup
      .append('g')
      .attr('class', 'routing-label-overlay');
    routing_label_overlay
      .selectAll('text')
      .data(
        nodes.filter((n) => ['routing', 'alternate', 'split'].includes(n.type)),
      )
      .enter()
      .append('text')
      .attr('class', 'id routing-label')
      .attr('x', (n) => n.x)
      .attr('y', (n) => n.y + 4)
      .text((n) => n.name);

    buildLevelControls(width);

    zoomBehavior = d.behavior
      .zoom()
      .translate(zoomState.translate)
      .scale(zoomState.scale)
      .on('zoom', () => {
        zoomState = {
          translate: [d.event.translate[0], d.event.translate[1]],
          scale: d.event.scale,
        };
        const transform =
          'translate(' +
          zoomState.translate +
          ') scale(' +
          zoomState.scale +
          ')';
        graphGroup.attr('transform', transform);
        if (controlsGroup) controlsGroup.attr('transform', transform);
      });
    svgRoot.call(zoomBehavior).on('dblclick.zoom', null);
    const transform =
      'translate(' + zoomState.translate + ') scale(' + zoomState.scale + ')';
    graphGroup.attr('transform', transform);
    if (controlsGroup) controlsGroup.attr('transform', transform);

    layoutGraph();
    applyVisibilityFilters();
    bindRowHover();
    observeHost();
    fitGraphToHost();
  }

  function layoutGraph() {
    // Compute layout silently — run all ticks without animation then stop
    force.start();
    for (var t = 0; t < 300; ++t) force.tick();
    force.stop();

    var minSpacing = 42;
    var pinnedTypes = [
      'itemsupplier',
      'itemdistribution',
      'itemdistribution_alternate',
      'buffer',
    ];

    // Step 1: assign each buffer's y based ONLY on its consuming operations
    // (the operations it feeds into). For sub-operations use the parent's y.
    // Fall back to producer operations if there are no consumers.
    var bufConsumerSum = {},
      bufConsumerCount = {};
    var bufProducerSum = {},
      bufProducerCount = {};
    for (var li2 = 0; li2 < links.length; li2++) {
      var lnk = links[li2];
      if (lnk.type !== 'flow') continue;
      if (lnk.source.type === 'buffer') {
        // buffer -> operation (consumer)
        var consOp = lnk.target;
        var consY = consOp.y;
        if (consOp.parent >= 0 && nodes[consOp.parent])
          consY = nodes[consOp.parent].y;
        if (bufConsumerSum[lnk.source.id] === undefined) {
          bufConsumerSum[lnk.source.id] = 0;
          bufConsumerCount[lnk.source.id] = 0;
        }
        bufConsumerSum[lnk.source.id] += consY;
        bufConsumerCount[lnk.source.id]++;
      }
      if (lnk.target.type === 'buffer') {
        // operation -> buffer (producer)
        var prodOp = lnk.source;
        var prodY = prodOp.y;
        if (prodOp.parent >= 0 && nodes[prodOp.parent])
          prodY = nodes[prodOp.parent].y;
        if (bufProducerSum[lnk.target.id] === undefined) {
          bufProducerSum[lnk.target.id] = 0;
          bufProducerCount[lnk.target.id] = 0;
        }
        bufProducerSum[lnk.target.id] += prodY;
        bufProducerCount[lnk.target.id]++;
      }
    }
    for (var ni = 0; ni < nodes.length; ni++) {
      var n = nodes[ni];
      if (n.type !== 'buffer') continue;
      if (bufConsumerCount[n.id] > 0)
        n.y = bufConsumerSum[n.id] / bufConsumerCount[n.id];
      else if (bufProducerCount[n.id] > 0)
        n.y = bufProducerSum[n.id] / bufProducerCount[n.id];
    }

    // Step 1b: assign itemsupplier/itemdistribution y from their connected buffer
    var supplierNeighbourSum = {},
      supplierNeighbourCount = {};
    for (var li3 = 0; li3 < links.length; li3++) {
      var lnk3 = links[li3];
      if (lnk3.type !== 'flow') continue;
      var src3 = lnk3.source,
        tgt3 = lnk3.target;
      if (
        pinnedTypes.indexOf(src3.type) >= 0 &&
        src3.type !== 'buffer' &&
        tgt3.type === 'buffer'
      ) {
        if (supplierNeighbourSum[src3.id] === undefined) {
          supplierNeighbourSum[src3.id] = 0;
          supplierNeighbourCount[src3.id] = 0;
        }
        supplierNeighbourSum[src3.id] += tgt3.y;
        supplierNeighbourCount[src3.id]++;
      }
      if (
        pinnedTypes.indexOf(tgt3.type) >= 0 &&
        tgt3.type !== 'buffer' &&
        src3.type === 'buffer'
      ) {
        if (supplierNeighbourSum[tgt3.id] === undefined) {
          supplierNeighbourSum[tgt3.id] = 0;
          supplierNeighbourCount[tgt3.id] = 0;
        }
        supplierNeighbourSum[tgt3.id] += src3.y;
        supplierNeighbourCount[tgt3.id]++;
      }
    }
    for (var sni = 0; sni < nodes.length; sni++) {
      var sn = nodes[sni];
      if (sn.type === 'buffer') continue;
      if (pinnedTypes.indexOf(sn.type) < 0) continue;
      if (supplierNeighbourCount[sn.id] > 0)
        sn.y = supplierNeighbourSum[sn.id] / supplierNeighbourCount[sn.id];
    }

    // Step 2: group consumed buffers per consuming operation and center each
    // group symmetrically around that operation's y position.
    // For sub-operations, use the parent operation as the anchor.
    var bufsByConsumerOp = {};
    var bufAssigned = {};
    for (var lc = 0; lc < links.length; lc++) {
      var lcnk = links[lc];
      if (lcnk.type !== 'flow') continue;
      if (lcnk.source.type !== 'buffer') continue;
      var cOp = lcnk.target;
      var anchorOp = cOp;
      if (cOp.parent >= 0 && nodes[cOp.parent]) anchorOp = nodes[cOp.parent];
      var anchorId = anchorOp.id;
      if (!bufsByConsumerOp[anchorId]) bufsByConsumerOp[anchorId] = [];
      // Avoid adding the same buffer to the same consumer group twice
      var alreadyIn = false;
      for (var chk = 0; chk < bufsByConsumerOp[anchorId].length; chk++)
        if (bufsByConsumerOp[anchorId][chk].id === lcnk.source.id) {
          alreadyIn = true;
          break;
        }
      if (!alreadyIn) bufsByConsumerOp[anchorId].push(lcnk.source);
    }
    for (var consId in bufsByConsumerOp) {
      var bufs = bufsByConsumerOp[consId];
      var anchorNode = nodes[parseInt(consId)];
      var anchorY = anchorNode.y;
      bufs.sort(function (a, b) {
        return a.y - b.y;
      });
      var totalH = (bufs.length - 1) * minSpacing;
      var startBufY = anchorY - totalH / 2;
      for (var bi = 0; bi < bufs.length; bi++) {
        bufs[bi].y = startBufY + bi * minSpacing;
        bufAssigned[bufs[bi].id] = true;
      }
    }

    // For buffers with no consumer (produced only), group by level and space evenly
    var producedOnlyByLevel = {};
    for (var ni2 = 0; ni2 < nodes.length; ni2++) {
      var n2 = nodes[ni2];
      if (n2.type !== 'buffer') continue;
      if (bufAssigned[n2.id]) continue;
      var lk = n2.level;
      if (!producedOnlyByLevel[lk]) producedOnlyByLevel[lk] = [];
      producedOnlyByLevel[lk].push(n2);
    }
    for (var lk2 in producedOnlyByLevel) {
      var grp = producedOnlyByLevel[lk2];
      grp.sort(function (a, b) {
        return a.y - b.y;
      });
      var totalH2 = (grp.length - 1) * minSpacing;
      var meanY2 =
        grp.reduce(function (s, nd) {
          return s + nd.y;
        }, 0) / grp.length;
      var startY2 = meanY2 - totalH2 / 2;
      for (var gi2 = 0; gi2 < grp.length; gi2++)
        grp[gi2].y = startY2 + gi2 * minSpacing;
    }

    // Per-level spacing for buffers — deterministic scan
    var bufsByLevel = {};
    for (var ni3 = 0; ni3 < nodes.length; ni3++) {
      var n3 = nodes[ni3];
      if (n3.type !== 'buffer') continue;
      var bk = n3.level;
      if (!bufsByLevel[bk]) bufsByLevel[bk] = [];
      bufsByLevel[bk].push(n3);
    }
    for (var bk2 in bufsByLevel) {
      var bgrp = bufsByLevel[bk2];
      if (bgrp.length < 2) continue;
      bgrp.sort(function (a, b) {
        return a.y - b.y;
      });
      var bOrigMean = 0;
      for (var bm = 0; bm < bgrp.length; bm++) bOrigMean += bgrp[bm].y;
      bOrigMean /= bgrp.length;
      for (var bj = 1; bj < bgrp.length; bj++) {
        var bMinY = bgrp[bj - 1].y + minSpacing;
        if (bgrp[bj].y < bMinY) bgrp[bj].y = bMinY;
      }
      var bNewMean = 0;
      for (var bm2 = 0; bm2 < bgrp.length; bm2++) bNewMean += bgrp[bm2].y;
      bNewMean /= bgrp.length;
      var bDrift = bOrigMean - bNewMean;
      for (var bm3 = 0; bm3 < bgrp.length; bm3++) bgrp[bm3].y += bDrift;
    }

    // Step 2 for producers feeding into buffers (itemsuppliers, operations, routings):
    // Derive each producer's y from the final y of its produced buffer(s)
    // so the vertical order matches the buffer order and arrows don't cross.
    // Collect all top-level nodes that produce into at least one buffer.
    var producerBufY = {};
    var producerNodes = {};
    for (var sl = 0; sl < links.length; sl++) {
      var slnk = links[sl];
      if (slnk.type !== 'flow') continue;
      // producer -> buffer
      if (slnk.target.type === 'buffer' && isOperationNode(slnk.source)) {
        var prodNode = slnk.source;
        // For sub-operations, use the parent as the producer
        if (prodNode.parent >= 0 && nodes[prodNode.parent])
          prodNode = nodes[prodNode.parent];
        if (!producerBufY[prodNode.id]) producerBufY[prodNode.id] = [];
        producerBufY[prodNode.id].push(slnk.target.y);
        producerNodes[prodNode.id] = prodNode;
      }
      if (
        slnk.target.type === 'buffer' &&
        pinnedTypes.indexOf(slnk.source.type) >= 0 &&
        slnk.source.type !== 'buffer'
      ) {
        if (!producerBufY[slnk.source.id]) producerBufY[slnk.source.id] = [];
        producerBufY[slnk.source.id].push(slnk.target.y);
        producerNodes[slnk.source.id] = slnk.source;
      }
    }

    // Group producers by level, set y from their buffer average, then sort together
    var producerByLevel = {};
    for (var pid in producerNodes) {
      var pn = producerNodes[pid];
      if (pn.parent >= 0) continue; // skip sub-operations
      var bys = producerBufY[pn.id];
      if (bys && bys.length > 0)
        pn.y =
          bys.reduce(function (a, b) {
            return a + b;
          }, 0) / bys.length;
      var plk = pn.level;
      if (!producerByLevel[plk]) producerByLevel[plk] = [];
      producerByLevel[plk].push(pn);
    }
    // Per-level spacing for producers — deterministic scan
    for (var plk2 in producerByLevel) {
      var pgrp = producerByLevel[plk2];
      if (pgrp.length < 2) continue;
      pgrp.sort(function (a, b) {
        return a.y - b.y;
      });
      var pOrigMean = 0;
      for (var pm = 0; pm < pgrp.length; pm++) pOrigMean += pgrp[pm].y;
      pOrigMean /= pgrp.length;
      for (var pj = 1; pj < pgrp.length; pj++) {
        var pMinY = pgrp[pj - 1].y + minSpacing;
        if (pgrp[pj].y < pMinY) pgrp[pj].y = pMinY;
      }
      var pNewMean = 0;
      for (var pm2 = 0; pm2 < pgrp.length; pm2++) pNewMean += pgrp[pm2].y;
      pNewMean /= pgrp.length;
      var pDrift = pOrigMean - pNewMean;
      for (var pm3 = 0; pm3 < pgrp.length; pm3++) pgrp[pm3].y += pDrift;
    }

    // Step 3: 2D bounding-box collision resolution — push apart any overlapping nodes vertically
    function nodeHalfW(n) {
      if (n.halfW) return n.halfW;
      if (n.type === 'operation' || n.type === 'operation_alternate') return 52;
      if (n.type === 'itemsupplier') return 52;
      if (
        n.type === 'itemdistribution' ||
        n.type === 'itemdistribution_alternate'
      )
        return 52;
      if (n.type === 'routing' || n.type === 'alternate' || n.type === 'split')
        return 57;
      if (n.type === 'buffer') return 16;
      if (n.type === 'resource') return 22;
      return 52;
    }

    function nodeHalfH(n) {
      if (n.halfH) return n.halfH;
      if (n.type === 'resource') return 14;
      if (n.type === 'buffer') return 14;
      return 13;
    }

    // Step 2b: place resources near their operation(s).
    // Single-op resource: prefer directly above, then above-right.
    // Multi-op resource: prefer center of gravity of connected ops.
    // Never overlap another element.
    var padding = 6;
    var resourceSpacingPadding = 18;
    var resourceMinXGapExtra = 72;
    var resourceMinYGapExtra = 32;
    var resourceOps = {};
    for (var rl = 0; rl < links.length; rl++) {
      var rlink = links[rl];
      if (rlink.type !== 'load') continue;
      if (rlink.target.type !== 'resource') continue;
      if (!resourceOps[rlink.target.id]) resourceOps[rlink.target.id] = [];
      resourceOps[rlink.target.id].push(rlink.source);
    }

    var placedResources = {};

    // Compute the collapse-controls y-boundary so resources aren't placed on top of them.
    var controlsTopY = Infinity;
    for (var cti = 0; cti < nodes.length; cti++) {
      var ctn = nodes[cti];
      if (ctn.type === 'resource') continue;
      if (ctn.parent >= 0) continue;
      if (visible_nodes[ctn.id] === false) continue;
      var cny = ctn.y;
      if (
        (ctn.type === 'routing' ||
          ctn.type === 'alternate' ||
          ctn.type === 'split') &&
        ctn.numsuboperations
      ) {
        if (ctn.type === 'alternate' || ctn.type === 'split') cny = ctn.y - 13;
        else cny = ctn.y - 40;
      }
      if (cny < controlsTopY) controlsTopY = cny;
    }
    // Keep resources clear of collapse controls, but leave enough headroom
    // for legitimate above-operation placement.
    var resourceMinY = isFinite(controlsTopY) ? controlsTopY - 260 : -Infinity;

    function resourceOverlaps(resNode, xPos, yPos) {
      // Returns true if the resource at (xPos, yPos) overlaps any placed node
      var resHW = nodeHalfW(resNode);
      var resHH = nodeHalfH(resNode);
      for (var si = 0; si < nodes.length; si++) {
        var other = nodes[si];
        if (other.id === resNode.id || other.parent >= 0) continue;
        if (other.type === 'resource' && !placedResources[other.id]) continue;
        var hw = resHW + nodeHalfW(other) + padding;
        var hh = resHH + nodeHalfH(other) + padding;
        if (
          hw - Math.abs(xPos - other.x) > 0 &&
          hh - Math.abs(yPos - other.y) > 0
        )
          return true;
        // Keep resources further apart than mere overlap avoidance.
        if (other.type === 'resource' && placedResources[other.id]) {
          var minXSep = resHW + nodeHalfW(other) + resourceMinXGapExtra;
          var minYSep = resHH + nodeHalfH(other) + resourceMinYGapExtra;
          if (
            Math.abs(xPos - other.x) < minXSep &&
            Math.abs(yPos - other.y) < minYSep
          )
            return true;
        }
      }
      // Check collapse controls boundary
      if (isFinite(resourceMinY) && yPos - resHH < resourceMinY) return true;
      return false;
    }

    var operationAnchorYs = [];
    for (var on = 0; on < nodes.length; on++) {
      var opNode = nodes[on];
      if (opNode.parent >= 0) continue;
      if (!isOperationNode(opNode)) continue;
      operationAnchorYs.push(opNode.y);
    }
    operationAnchorYs.sort(function (a, b) {
      return a - b;
    });
    var operationYMedian = 1000;
    if (operationAnchorYs.length) {
      operationYMedian =
        operationAnchorYs[Math.floor(operationAnchorYs.length / 2)];
    }

    var resourcePlacementIndex = 0;
    var desiredResourceSide = {}; // -1 = above, +1 = below
    for (var rn = 0; rn < nodes.length; rn++) {
      var resNode = nodes[rn];
      if (resNode.type !== 'resource') continue;
      var ops = resourceOps[resNode.id] || [];
      if (!ops.length) continue;

      // Compute center of gravity of connected operations
      let anchorY = 0;
      var anchorX = 0;
      for (var oi = 0; oi < ops.length; oi++) {
        var effOp = ops[oi];
        if (effOp.parent >= 0 && nodes[effOp.parent])
          effOp = nodes[effOp.parent];
        anchorY += effOp.y;
        anchorX += effOp.x;
      }
      anchorY /= ops.length;
      anchorX /= ops.length;

      // Build candidate positions, ordered by preference.
      // Resources connected to lower operations prefer below; resources connected
      // to upper operations prefer above; only the middle band alternates.
      var candidates = [];
      var aboveYSteps = [152, 192, 232, 272, 320, 376, 440, 512, 600];
      var belowYSteps = [220, 280, 360, 460, 580, 720, 880];
      var xOffsets = [0];
      // Add small x offsets toward the right (toward buffer column)
      for (var xo = 1; xo <= 4; xo++) {
        xOffsets.push(-xo * width_level * 0.1); // right on screen (lower x = right)
        xOffsets.push(xo * width_level * 0.1); // left on screen
      }

      var isSingleOp = ops.length === 1;
      var preferBelowFirst;
      // Strict logical rule: lower-half anchors (larger y) go below,
      // upper-half anchors go above.
      if (anchorY > operationYMedian) preferBelowFirst = true;
      else if (anchorY < operationYMedian) preferBelowFirst = false;
      else preferBelowFirst = resourcePlacementIndex % 2 === 1;
      desiredResourceSide[resNode.id] = preferBelowFirst ? 1 : -1;
      if (isSingleOp) {
        // Single-op resources: when below-first is selected, exhaust below
        // candidates first so some resources are decisively placed well below.
        if (preferBelowFirst) {
          for (var xi = 0; xi < xOffsets.length; xi++) {
            var cx = anchorX + xOffsets[xi];
            for (var yi = 0; yi < belowYSteps.length; yi++)
              candidates.push({ x: cx, y: anchorY + belowYSteps[yi] });
          }
          for (var xi2 = 0; xi2 < xOffsets.length; xi2++) {
            var cx2 = anchorX + xOffsets[xi2];
            for (var yi2 = 0; yi2 < aboveYSteps.length; yi2++)
              candidates.push({ x: cx2, y: anchorY - aboveYSteps[yi2] });
          }
        } else {
          for (var xi3 = 0; xi3 < xOffsets.length; xi3++) {
            var cx3 = anchorX + xOffsets[xi3];
            for (var yi3 = 0; yi3 < aboveYSteps.length; yi3++)
              candidates.push({ x: cx3, y: anchorY - aboveYSteps[yi3] });
          }
          for (var xi4 = 0; xi4 < xOffsets.length; xi4++) {
            var cx4 = anchorX + xOffsets[xi4];
            for (var yi4 = 0; yi4 < belowYSteps.length; yi4++)
              candidates.push({ x: cx4, y: anchorY + belowYSteps[yi4] });
          }
        }
      } else {
        // Multi-op: same directional exhaustion strategy.
        if (preferBelowFirst) {
          for (var xi5 = 0; xi5 < xOffsets.length; xi5++) {
            var cx5 = anchorX + xOffsets[xi5];
            for (var yi5 = 0; yi5 < belowYSteps.length; yi5++)
              candidates.push({ x: cx5, y: anchorY + belowYSteps[yi5] });
          }
          for (var xi6 = 0; xi6 < xOffsets.length; xi6++) {
            var cx6 = anchorX + xOffsets[xi6];
            for (var yi6 = 0; yi6 < aboveYSteps.length; yi6++)
              candidates.push({ x: cx6, y: anchorY - aboveYSteps[yi6] });
          }
        } else {
          for (var xi7 = 0; xi7 < xOffsets.length; xi7++) {
            var cx7 = anchorX + xOffsets[xi7];
            for (var yi7 = 0; yi7 < aboveYSteps.length; yi7++)
              candidates.push({ x: cx7, y: anchorY - aboveYSteps[yi7] });
          }
          for (var xi8 = 0; xi8 < xOffsets.length; xi8++) {
            var cx8 = anchorX + xOffsets[xi8];
            for (var yi8 = 0; yi8 < belowYSteps.length; yi8++)
              candidates.push({ x: cx8, y: anchorY + belowYSteps[yi8] });
          }
        }
      }

      // Pick the first candidate that doesn't overlap anything
      var placed = false;
      for (var ci = 0; ci < candidates.length; ci++) {
        if (!resourceOverlaps(resNode, candidates[ci].x, candidates[ci].y)) {
          resNode.x = candidates[ci].x;
          resNode.y = candidates[ci].y;
          placed = true;
          break;
        }
      }
      // Fallback: if all candidates overlap, pick the one with least overlap area
      if (!placed) {
        var bestScore = Number.POSITIVE_INFINITY;
        var bestX = anchorX,
          bestY = anchorY + (preferBelowFirst ? 28 : -28);
        var resHW = nodeHalfW(resNode);
        var resHH = nodeHalfH(resNode);
        for (var ci2 = 0; ci2 < candidates.length; ci2++) {
          var score = 0;
          let cx2 = candidates[ci2].x,
            cy2 = candidates[ci2].y;
          for (var si2 = 0; si2 < nodes.length; si2++) {
            var other2 = nodes[si2];
            if (other2.id === resNode.id || other2.parent >= 0) continue;
            if (other2.type === 'resource' && !placedResources[other2.id])
              continue;
            var hw2 = resHW + nodeHalfW(other2) + padding;
            var hh2 = resHH + nodeHalfH(other2) + padding;
            var ovx2 = hw2 - Math.abs(cx2 - other2.x);
            var ovy2 = hh2 - Math.abs(cy2 - other2.y);
            if (ovx2 > 0 && ovy2 > 0) score += ovx2 * ovy2;
            if (other2.type === 'resource' && placedResources[other2.id]) {
              // Penalize candidates that are still close to already placed resources,
              // so fallback picks a visibly more separated spot.
              var dxr = Math.abs(cx2 - other2.x);
              var dyr = Math.abs(cy2 - other2.y);
              var wantX = resHW + nodeHalfW(other2) + resourceMinXGapExtra;
              var wantY = resHH + nodeHalfH(other2) + resourceMinYGapExtra;
              if (dxr < wantX) score += (wantX - dxr) * resourceSpacingPadding;
              if (dyr < wantY) score += (wantY - dyr) * resourceSpacingPadding;
            }
          }
          // Add distance penalty to keep resources close
          var dist = Math.abs(cx2 - anchorX) + Math.abs(cy2 - anchorY);
          score += dist * 0.01;
          if (score < bestScore) {
            bestScore = score;
            bestX = cx2;
            bestY = cy2;
          }
        }
        resNode.x = bestX;
        resNode.y = bestY;
      }
      placedResources[resNode.id] = true;
      resourcePlacementIndex++;
    }

    var topNodes = [];
    for (var ti = 0; ti < nodes.length; ti++)
      if (nodes[ti].parent < 0) topNodes.push(nodes[ti]);

    for (var pass2 = 0; pass2 < 100; pass2++) {
      var anyOverlap = false;
      for (var ai = 0; ai < topNodes.length; ai++) {
        for (var bi2 = ai + 1; bi2 < topNodes.length; bi2++) {
          var na = topNodes[ai];
          var nb = topNodes[bi2];
          var overlapX =
            nodeHalfW(na) + nodeHalfW(nb) + padding - Math.abs(na.x - nb.x);
          var overlapY =
            nodeHalfH(na) + nodeHalfH(nb) + padding - Math.abs(na.y - nb.y);
          if (overlapX > 0 && overlapY > 0) {
            if (na.type === 'resource' && nb.type !== 'resource') {
              na.y += na.y <= nb.y ? -overlapY : overlapY;
            } else if (nb.type === 'resource' && na.type !== 'resource') {
              nb.y += nb.y <= na.y ? -overlapY : overlapY;
            } else if (na.y <= nb.y) {
              na.y -= overlapY / 2;
              nb.y += overlapY / 2;
            } else {
              na.y += overlapY / 2;
              nb.y -= overlapY / 2;
            }
            anyOverlap = true;
          }
        }
      }
      if (!anyOverlap) break;
    }

    // Post-pass: nudge resources that ended up on top of arrow paths
    for (var rp = 0; rp < 50; rp++) {
      var anyArrowHit = false;
      for (var rni = 0; rni < topNodes.length; rni++) {
        var rn2 = topNodes[rni];
        if (rn2.type !== 'resource') continue;
        var rHH = nodeHalfH(rn2);
        var rHW = nodeHalfW(rn2);
        var arrowClr = rHH + 8;
        for (var ali2 = 0; ali2 < links.length; ali2++) {
          var al2 = links[ali2];
          if (al2.type !== 'flow' && al2.type !== 'depends') continue;
          if (al2.source.id === rn2.id || al2.target.id === rn2.id) continue;
          var asx2 = al2.source.x,
            asy2 = al2.source.y;
          var atx2 = al2.target.x,
            aty2 = al2.target.y;
          var aMinX2 = Math.min(asx2, atx2);
          var aMaxX2 = Math.max(asx2, atx2);
          if (rn2.x + rHW < aMinX2 - padding || rn2.x - rHW > aMaxX2 + padding)
            continue;
          var adx2 = atx2 - asx2;
          if (Math.abs(adx2) < 1) adx2 = adx2 >= 0 ? 1 : -1;
          var at2 = Math.max(0, Math.min(1, (rn2.x - asx2) / adx2));
          var arrowY2 = asy2 + (aty2 - asy2) * at2;
          var vd2 = arrowY2 - rn2.y;
          if (Math.abs(vd2) < arrowClr) {
            rn2.y +=
              vd2 >= 0 ? -(arrowClr - Math.abs(vd2)) : arrowClr - Math.abs(vd2);
            anyArrowHit = true;
          }
        }
      }
      if (!anyArrowHit) break;
    }

    // Recompute child suboperation positions after parent adjustments
    for (let ci = 0; ci < nodes.length; ci++) {
      var child = nodes[ci];
      if (child.parent < 0) continue;
      var pnode = nodes[child.parent];
      if (!pnode) continue;
      if (child.suboperindex >= 0) {
        var pw = pnode.halfW ? 2 * pnode.halfW : 105;
        var hpw = pw / 2;
        var sm = 8;
        child.y = pnode.y;
        child.x =
          pnode.x -
          hpw +
          sm +
          ((child.suboperindex - 0.5) * (pw - 2 * sm)) / pnode.numsuboperations;
      } else {
        child.x = pnode.x;
        child.y =
          pnode.y + (child.suboperindex + pnode.numsuboperations + 1) * 30 - 5;
      }
    }

    // Final pass: re-anchor each buffer to the average y of all its connected
    // operations (consumers + producers), then propagate that position upstream
    // to the producers feeding into the buffer.

    // 1) Collect all connected operation y-values per buffer
    var bufConnY = {}; // bufId -> array of operation y values
    for (var fli = 0; fli < links.length; fli++) {
      var flnk = links[fli];
      if (flnk.type !== 'flow') continue;
      let bufNode, opNode;
      if (flnk.source.type === 'buffer') {
        bufNode = flnk.source;
        opNode = flnk.target;
      } else if (flnk.target.type === 'buffer') {
        bufNode = flnk.target;
        opNode = flnk.source;
      } else continue;
      var opY = opNode.y;
      if (opNode.parent >= 0 && nodes[opNode.parent])
        opY = nodes[opNode.parent].y;
      if (!bufConnY[bufNode.id]) bufConnY[bufNode.id] = [];
      bufConnY[bufNode.id].push(opY);
    }

    // 2) Move each buffer to the average y of its connected operations
    for (var bti = 0; bti < nodes.length; bti++) {
      var btn = nodes[bti];
      if (btn.type !== 'buffer') continue;
      if (bufConnY[btn.id] && bufConnY[btn.id].length > 0) {
        var yArr = bufConnY[btn.id];
        btn.y =
          yArr.reduce(function (a, b) {
            return a + b;
          }, 0) / yArr.length;
      }
    }

    // 3) Enforce minimum spacing between ALL top-level non-resource elements
    //    on the same level. Uses deterministic placement: sort by y, then scan
    //    and push each element down if it's too close to the previous one.
    //    The group is then re-centered around its original mean y.
    function enforcePerLevelSpacing() {
      var elsByLevel = {};
      for (var ei = 0; ei < nodes.length; ei++) {
        var en = nodes[ei];
        if (en.parent >= 0) continue;
        if (en.type === 'resource') continue;
        var elk = en.level;
        if (!elsByLevel[elk]) elsByLevel[elk] = [];
        elsByLevel[elk].push(en);
      }
      for (var elk2 in elsByLevel) {
        var egrp = elsByLevel[elk2];
        if (egrp.length < 2) continue;
        egrp.sort(function (a, b) {
          return a.y - b.y;
        });
        // Remember original center
        var origMean = 0;
        for (var em = 0; em < egrp.length; em++) origMean += egrp[em].y;
        origMean /= egrp.length;
        // Deterministic scan: ensure each element is at least minSpacing from previous
        for (var ej = 1; ej < egrp.length; ej++) {
          var minY = egrp[ej - 1].y + minSpacing;
          if (egrp[ej].y < minY) egrp[ej].y = minY;
        }
        // Re-center the group around the original mean
        var newMean = 0;
        for (var em2 = 0; em2 < egrp.length; em2++) newMean += egrp[em2].y;
        newMean /= egrp.length;
        var drift = origMean - newMean;
        for (var em3 = 0; em3 < egrp.length; em3++) egrp[em3].y += drift;
      }
    }
    enforcePerLevelSpacing();

    // 4) Propagate buffer positions upstream: move each producer to match the
    //    average y of the buffer(s) it produces into.
    //    This covers itemsuppliers, itemdistributions, and operations/routings.
    var prodBufYFinal = {}; // producerId -> [buffer y values]
    var prodNodeFinal = {}; // producerId -> node reference
    for (var pli = 0; pli < links.length; pli++) {
      var plnk = links[pli];
      if (plnk.type !== 'flow') continue;
      if (plnk.target.type !== 'buffer') continue;
      let prodOp = plnk.source;
      // For sub-operations, adjust the parent
      if (prodOp.parent >= 0 && nodes[prodOp.parent])
        prodOp = nodes[prodOp.parent];
      if (!prodBufYFinal[prodOp.id]) prodBufYFinal[prodOp.id] = [];
      prodBufYFinal[prodOp.id].push(plnk.target.y);
      prodNodeFinal[prodOp.id] = prodOp;
    }
    for (var ppid in prodNodeFinal) {
      var ppn = prodNodeFinal[ppid];
      if (ppn.parent >= 0) continue; // skip sub-operations
      var pbys = prodBufYFinal[ppn.id];
      if (pbys && pbys.length > 0)
        ppn.y =
          pbys.reduce(function (a, b) {
            return a + b;
          }, 0) / pbys.length;
    }

    // 5) Enforce minimum spacing among ALL top-level non-resource nodes per level
    //    after producers have been repositioned.
    enforcePerLevelSpacing();

    // 6) Recompute child suboperation positions for any moved parent
    for (let ci2 = 0; ci2 < nodes.length; ci2++) {
      var child2 = nodes[ci2];
      if (child2.parent < 0) continue;
      var pnode2 = nodes[child2.parent];
      if (!pnode2) continue;
      if (child2.suboperindex >= 0) {
        var pw2 = pnode2.halfW ? 2 * pnode2.halfW : 105;
        var hpw2 = pw2 / 2;
        var sm2 = 8;
        child2.y = pnode2.y;
        child2.x =
          pnode2.x -
          hpw2 +
          sm2 +
          ((child2.suboperindex - 0.5) * (pw2 - 2 * sm2)) /
            pnode2.numsuboperations;
      } else {
        child2.x = pnode2.x;
        child2.y =
          pnode2.y +
          (child2.suboperindex + pnode2.numsuboperations + 1) * 30 -
          5;
      }
    }

    // 7) Full 2D bounding-box collision resolution to restore vertical margins
    //    between all top-level elements after repositioning.
    //    Use minSpacing/2 as the vertical half-gap so that the total distance
    //    between node centers is at least minSpacing.
    var halfGap = minSpacing / 2;
    for (var pass3 = 0; pass3 < 100; pass3++) {
      var anyOvlp3 = false;
      for (var ai3 = 0; ai3 < topNodes.length; ai3++) {
        for (var bi3 = ai3 + 1; bi3 < topNodes.length; bi3++) {
          var na3 = topNodes[ai3];
          var nb3 = topNodes[bi3];
          var ovX3 =
            nodeHalfW(na3) + nodeHalfW(nb3) + padding - Math.abs(na3.x - nb3.x);
          var ovY3 =
            nodeHalfH(na3) + nodeHalfH(nb3) + halfGap - Math.abs(na3.y - nb3.y);
          if (ovX3 > 0 && ovY3 > 0) {
            if (na3.type === 'resource' && nb3.type !== 'resource') {
              na3.y += na3.y <= nb3.y ? -ovY3 : ovY3;
            } else if (nb3.type === 'resource' && na3.type !== 'resource') {
              nb3.y += nb3.y <= na3.y ? -ovY3 : ovY3;
            } else if (na3.y <= nb3.y) {
              na3.y -= ovY3 / 2;
              nb3.y += ovY3 / 2;
            } else {
              na3.y += ovY3 / 2;
              nb3.y -= ovY3 / 2;
            }
            anyOvlp3 = true;
          }
        }
      }
      if (!anyOvlp3) break;
    }

    // 8) Recompute child suboperation positions once more after collision fixes
    for (var ci3 = 0; ci3 < nodes.length; ci3++) {
      var child3 = nodes[ci3];
      if (child3.parent < 0) continue;
      var pnode3 = nodes[child3.parent];
      if (!pnode3) continue;
      if (child3.suboperindex >= 0) {
        var pw3 = pnode3.halfW ? 2 * pnode3.halfW : 105;
        var hpw3 = pw3 / 2;
        var sm3 = 8;
        child3.y = pnode3.y;
        child3.x =
          pnode3.x -
          hpw3 +
          sm3 +
          ((child3.suboperindex - 0.5) * (pw3 - 2 * sm3)) /
            pnode3.numsuboperations;
      } else {
        child3.x = pnode3.x;
        child3.y =
          pnode3.y +
          (child3.suboperindex + pnode3.numsuboperations + 1) * 30 -
          5;
      }
    }

    // 9) Final resource stabilization: keep resources sufficiently away from
    //    connected operation(s) while preserving a balanced target side mix.
    for (var rfn = 0; rfn < nodes.length; rfn++) {
      var rfRes = nodes[rfn];
      if (rfRes.type !== 'resource') continue;
      var rfOps = resourceOps[rfRes.id] || [];
      if (!rfOps.length) continue;
      // Compute anchor from connected operations
      var rfAnchorY = 0,
        rfAnchorX = 0;
      for (var rfoi = 0; rfoi < rfOps.length; rfoi++) {
        var rfEff = rfOps[rfoi];
        if (rfEff.parent >= 0 && nodes[rfEff.parent])
          rfEff = nodes[rfEff.parent];
        rfAnchorY += rfEff.y;
        rfAnchorX += rfEff.x;
      }
      rfAnchorY /= rfOps.length;
      rfAnchorX /= rfOps.length;
      var desiredSide = desiredResourceSide[rfRes.id] || -1;
      var tooCloseToBand = Math.abs(rfRes.y - rfAnchorY) < 80;
      var onWrongSide =
        (desiredSide < 0 && rfRes.y >= rfAnchorY - 10) ||
        (desiredSide > 0 && rfRes.y <= rfAnchorY + 10);
      // If resource is too close or on the wrong side, re-place it.
      if (tooCloseToBand || onWrongSide) {
        var rfAboveSteps = [152, 192, 232, 272, 320, 376, 440, 512, 600];
        var rfBelowSteps = [220, 280, 360, 460, 580, 720, 880];
        var rfXOffsets = [0];
        for (var rfxo = 1; rfxo <= 4; rfxo++) {
          rfXOffsets.push(-rfxo * width_level * 0.1);
          rfXOffsets.push(rfxo * width_level * 0.1);
        }
        var rfPreferBelow = desiredSide > 0;
        var rfPlaced = false;
        for (var rfxi = 0; rfxi < rfXOffsets.length; rfxi++) {
          var rfCx = rfAnchorX + rfXOffsets[rfxi];
          var rfPrimarySteps = rfPreferBelow ? rfBelowSteps : rfAboveSteps;
          var rfPrimaryDir = rfPreferBelow ? 1 : -1;
          for (var rfyi = 0; rfyi < rfPrimarySteps.length; rfyi++) {
            var rfTryY = rfAnchorY + rfPrimaryDir * rfPrimarySteps[rfyi];
            if (!resourceOverlaps(rfRes, rfCx, rfTryY)) {
              rfRes.x = rfCx;
              rfRes.y = rfTryY;
              rfPlaced = true;
              break;
            }
          }
          if (rfPlaced) break;
          var rfSecondarySteps = rfPreferBelow ? rfAboveSteps : rfBelowSteps;
          var rfSecondaryDir = rfPreferBelow ? -1 : 1;
          for (var rfyi2 = 0; rfyi2 < rfSecondarySteps.length; rfyi2++) {
            var rfTryY2 = rfAnchorY + rfSecondaryDir * rfSecondarySteps[rfyi2];
            if (!resourceOverlaps(rfRes, rfCx, rfTryY2)) {
              rfRes.x = rfCx;
              rfRes.y = rfTryY2;
              rfPlaced = true;
              break;
            }
          }
          if (rfPlaced) break;
        }
        // If still can't place without overlap, keep desired side while pushing away.
        if (!rfPlaced) rfRes.y = rfAnchorY + (rfPreferBelow ? 152 : -152);
      }
    }

    // Re-apply transforms now that y positions are corrected
    // Must use nodeTransform to preserve routing sub-operation scale transforms
    updateGraphGeometry();
  }

  function buildLevelControls(width) {
    const level_list = [];
    for (const lvl in realdepth_levels) level_list.push(parseFloat(lvl));
    level_list.sort((a, b) => a - b);

    const data = [];
    for (let li = 0; li < level_list.length; li++)
      data.push({
        level: level_list[li],
        x: width_level * (0.5 + maxlevel - level_list[li]),
        y: 900,
        show_upstream: li < level_list.length - 1,
        show_downstream: li > 0,
      });

    controlsGroup = svgRoot.append('svg:g');
    level_controls = controlsGroup
      .selectAll('g.level-control')
      .data(data)
      .enter()
      .append('svg:g')
      .attr('class', 'level-control')
      .attr('transform', (dd) => 'translate(' + dd.x + ' ' + dd.y + ')');

    level_controls
      .append('svg:circle')
      .attr('class', 'collapse-control level-upstream')
      .attr('cx', -12)
      .attr('cy', 0)
      .attr('r', 9)
      .style('display', (dd) => (dd.show_upstream ? null : 'none'))
      .style('fill', '#f1f5f9')
      .style('stroke', '#94a3b8')
      .style('stroke-width', '1.5')
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'upstream'))
      .append('svg:title')
      .text(ttt('Collapse/expand upstream'));
    level_controls
      .append('svg:line')
      .attr(
        'class',
        'collapse-control collapse-control-icon level-upstream-horizontal',
      )
      .attr('x1', -16)
      .attr('y1', 0)
      .attr('x2', -8)
      .attr('y2', 0)
      .style('display', (dd) => (dd.show_upstream ? null : 'none'))
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'upstream'));
    level_controls
      .append('svg:line')
      .attr(
        'class',
        'collapse-control collapse-control-icon level-upstream-vertical',
      )
      .attr('x1', -12)
      .attr('y1', -4)
      .attr('x2', -12)
      .attr('y2', 4)
      .style('display', (dd) => (dd.show_upstream ? null : 'none'))
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'upstream'));
    level_controls
      .append('svg:circle')
      .attr('class', 'collapse-control level-downstream')
      .attr('cx', 12)
      .attr('cy', 0)
      .attr('r', 9)
      .style('display', (dd) => (dd.show_downstream ? null : 'none'))
      .style('fill', '#f1f5f9')
      .style('stroke', '#94a3b8')
      .style('stroke-width', '1.5')
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'downstream'))
      .append('svg:title')
      .text(ttt('Collapse/expand downstream'));
    level_controls
      .append('svg:line')
      .attr(
        'class',
        'collapse-control collapse-control-icon level-downstream-horizontal',
      )
      .attr('x1', 8)
      .attr('y1', 0)
      .attr('x2', 16)
      .attr('y2', 0)
      .style('display', (dd) => (dd.show_downstream ? null : 'none'))
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'downstream'));
    level_controls
      .append('svg:line')
      .attr(
        'class',
        'collapse-control collapse-control-icon level-downstream-vertical',
      )
      .attr('x1', 12)
      .attr('y1', -4)
      .attr('x2', 12)
      .attr('y2', 4)
      .style('display', (dd) => (dd.show_downstream ? null : 'none'))
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'downstream'));

    updateLevelControlPositions();
    void width;
  }

  return {
    id: 'path',
    globals: { reslistfmt },
    mount(hostEl, data) {
      if (hostEl) mountRoot = hostEl;
      if (data) {
        try {
          build(data);
        } catch (e) {
          console.error('Failed to draw the supply path graph', e);
        }
      }
    },
    update(data) {
      if (data) {
        try {
          build(data);
        } catch (e) {
          console.error('Failed to draw the supply path graph', e);
        }
      }
    },
    resize,
    destroy(hostEl = null) {
      unbindRowHover();
      disconnectHostObserver();
      if (rowHoverTimer) {
        clearTimeout(rowHoverTimer);
        rowHoverTimer = null;
      }
      rowHoverRow = null;
      hideNodeTooltip();
      clearNodeHighlight();
      if (force) force.stop();
      if (svgRoot) {
        try {
          svgRoot.remove();
        } catch {
          /* ignore */
        }
      }
      try {
        clearScopedSvgs(hostEl || mountRoot);
      } catch {
        /* ignore */
      }
      shapes = null;
      routing_label_overlay = null;
      path = null;
      level_controls = null;
      controlsGroup = null;
      svgRoot = null;
      graphGroup = null;
      zoomBehavior = null;
      zoomState = { translate: [0, 0], scale: 1 };
      for (const k in collapsed_upstream) delete collapsed_upstream[k];
      for (const k in collapsed_downstream) delete collapsed_downstream[k];
      if (!hostEl || hostEl === mountRoot) mountRoot = null;
    },
  };
}

// Supply path (upstream) and where-used (downstream) tree screens, owned
// by the input app and reused by the forecast app: the D3 path renderer
// is imported here, so the routes only name this view.
provide(TreeCreatorKey, createPathRenderer);

// The supply path (upstream) and where-used (downstream) tree screens.
const { meta, loading, error, isNotFound, reload, origin, search } =
  useReportScreen(['path']);
</script>
