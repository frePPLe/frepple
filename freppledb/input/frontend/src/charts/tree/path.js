import {
  activeD3,
  activeGraph,
  clearScopedSvgs,
} from '../../../../../spa/frontend/src/d3/scoped.js'
/*
 * Supply path / where-used renderer.
 *
 * Faithful port of the D3 force-directed graph in
 * freppledb/input/templates/input/path.html: operations, resources and
 * buffers laid out in fixed depth columns, with flow/load/depends paths, and
 * per-level upstream/downstream collapse controls.
 *
 * The dependency-fetching and JS-layout code interacts with the treeGrid
 * table rendered by <FreppleGrid> through the rows of the ?format=json data.
 */

export function createPathRenderer({ prefix = '', d3: injectedD3 = null, graph: injectedGraph = null } = {}) {
  let nodes = []
  let links = []
  let operations = {}
  let resources = {}
  let buffers = {}
  let realdepth_levels = {}
  let minlevel = 0
  let maxlevel = 0
  let width_level = 150
  let svgRoot = null
  let graphGroup = null
  let shapes = null
  let path = null
  let level_controls = null
  let force = null
  let zoomBehavior = null
  const collapsed_upstream = {}
  const collapsed_downstream = {}
  const visible_nodes = {}

  let mountRoot = null

  const d3 = () => activeD3(injectedD3)
  const activeGraphInstance = () => activeGraph(injectedGraph)
  const el = () => {
    if (mountRoot) {
      // D3Chart wrapper or PathView template ref.
      if (mountRoot.matches?.('#svggraph,[data-d3-single]')) return mountRoot
      const found = mountRoot.querySelector?.('#svggraph,[data-d3-path]')
      if (found) return found
      return mountRoot
    }
    if (typeof document !== 'undefined') return document.getElementById('svggraph')
    return null
  }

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
    )
  }

  function nodeColor(type) {
    switch (type) {
      case 'buffer':
        return 'var(--frepple-color-inventory, #8BBA00)'
      case 'resource':
        return 'var(--frepple-color-capacity-load, #AFD8F8)'
      case 'operation':
        return 'var(--frepple-color-operation, #2563eb)'
      case 'operation_alternate':
        return 'var(--frepple-color-alternate-operation, #60a5fa)'
      case 'itemsupplier':
        return 'var(--frepple-color-itemsupplier, #0d9488)'
      case 'itemdistribution':
        return 'var(--frepple-color-itemdistribution, #0ea5e9)'
      case 'itemdistribution_alternate':
        return 'var(--frepple-color-alternate-itemdistribution, #06b6d4)'
      case 'routing':
        return 'var(--frepple-color-routing, #93c5fd)'
      case 'alternate':
      case 'split':
        return 'var(--frepple-color-alternate, #0f172a)'
      default:
        return 'var(--frepple-color-operation, #2563eb)'
    }
  }

  function reslistfmt(cellvalue) {
    if (cellvalue === undefined || cellvalue === '') return ''
    let result = ''
    for (const i in cellvalue) {
      const name = Array.isArray(cellvalue[i]) ? cellvalue[i][0] : cellvalue[i]
      result +=
        name +
        '<a href="' +
        `${prefix}/detail/input/resource/` +
        window.admin_escape(String(name)) +
        '/" onclick=\'event.stopPropagation()\'>' +
        "<span class='ps-2 fa fa-caret-right'></span>" +
        '</a><br>'
    }
    return result
  }

  function detailType(d) {
    if (d.type === 'resource') return 'resource'
    if (d.type === 'buffer') return 'buffer'
    return 'operation'
  }

  // ---- collapse helpers (ported from path.html) ----

  function collectReachable(nodeid, reverse) {
    const visited = {}
    const stack = [nodeid]
    visited[nodeid] = true
    while (stack.length) {
      const current = stack.pop()
      for (const l of links) {
        const src = l.source.id
        const tgt = l.target.id
        let next = -1
        if (reverse) {
          if (tgt === current) next = src
        } else if (src === current) next = tgt
        if (next >= 0 && !visited[next]) {
          visited[next] = true
          stack.push(next)
        }
      }
    }
    return visited
  }

  function getLevelSeedIds(level) {
    const seeds = {}
    for (const n of nodes) if (n.level === level) seeds[n.id] = true
    return seeds
  }

  function expandHiddenWithRoutingFamilies(hidden_nodes, reverse) {
    let changed = true
    while (changed) {
      changed = false
      for (const node of nodes) {
        if (!hidden_nodes[node.id] || node.parent < 0) continue
        const parentnode = nodes[node.parent]
        if (!parentnode || parentnode.type !== 'routing') continue
        if (!hidden_nodes[parentnode.id]) {
          hidden_nodes[parentnode.id] = true
          changed = true
        }
        for (const sibling of nodes)
          if (sibling.parent === parentnode.id) {
            if (!hidden_nodes[sibling.id]) {
              hidden_nodes[sibling.id] = true
              changed = true
            }
            const branch = collectReachable(sibling.id, reverse)
            for (const id in branch)
              if (!hidden_nodes[id]) {
                hidden_nodes[id] = true
                changed = true
              }
          }
      }
    }
    return hidden_nodes
  }

  function hideHiddenRoutingUpstreamBuffers(hidden_nodes, preserve_upstream) {
    let changed = true
    while (changed) {
      changed = false
      for (const node of nodes) {
        if (!hidden_nodes[node.id] || node.parent < 0) continue
        const parentnode = nodes[node.parent]
        if (!parentnode || parentnode.type !== 'routing') continue
        const upstream_nodes = collectReachable(node.id, true)
        for (const id in upstream_nodes) {
          const un = nodes[parseInt(id)]
          if (
            un &&
            un.type === 'buffer' &&
            !preserve_upstream[id] &&
            !hidden_nodes[id]
          ) {
            hidden_nodes[id] = true
            changed = true
          }
        }
      }
    }
    return hidden_nodes
  }

  function hideHiddenOperationUpstreams(hidden_nodes, preserve_upstream) {
    let changed = true
    while (changed) {
      changed = false
      for (const node of nodes) {
        if (!hidden_nodes[node.id] || !isOperationNode(node)) continue
        const upstream_nodes = collectReachable(node.id, true)
        for (const id in upstream_nodes)
          if (!preserve_upstream[id] && !hidden_nodes[id]) {
            hidden_nodes[id] = true
            changed = true
          }
      }
    }
    return hidden_nodes
  }

  function hideResourcesOfHiddenNodes(hidden_nodes, preserve_visible) {
    for (const node of nodes) {
      if (node.type !== 'resource') continue
      if (preserve_visible && preserve_visible[node.id]) continue
      let all_ops_hidden = true
      let has_any_op = false
      for (const l of links) {
        if (l.type !== 'load') continue
        if (l.target.id !== node.id) continue
        has_any_op = true
        if (!hidden_nodes[l.source.id]) {
          all_ops_hidden = false
          break
        }
      }
      if (has_any_op && all_ops_hidden) hidden_nodes[node.id] = true
    }
    return hidden_nodes
  }

  function hideOperationsWithAllBuffersHidden(hidden_nodes, preserve_visible) {
    let changed = true
    while (changed) {
      changed = false
      for (const node of nodes) {
        if (hidden_nodes[node.id]) continue
        if (preserve_visible && preserve_visible[node.id]) continue
        if (!isOperationNode(node)) continue
        let has_any_buffer = false
        let all_buffers_hidden = true
        for (const l of links) {
          if (l.type !== 'flow') continue
          let buf = null
          if (l.source.id === node.id && l.target.type === 'buffer') buf = l.target
          else if (l.target.id === node.id && l.source.type === 'buffer') buf = l.source
          if (!buf) continue
          has_any_buffer = true
          if (!hidden_nodes[buf.id]) {
            all_buffers_hidden = false
            break
          }
        }
        if (has_any_buffer && all_buffers_hidden) {
          hidden_nodes[node.id] = true
          changed = true
        }
      }
    }
    return hidden_nodes
  }

  function hideBuffersOfHiddenProducers(hidden_nodes, preserve_visible) {
    for (const node of nodes) {
      if (node.type !== 'buffer') continue
      if (preserve_visible[node.id]) continue
      let has_any_producer = false
      let all_producers_hidden = true
      for (const l of links) {
        if (l.type !== 'flow') continue
        if (l.target.id !== node.id) continue
        if (!isOperationNode(l.source)) continue
        has_any_producer = true
        if (!hidden_nodes[l.source.id]) {
          all_producers_hidden = false
          break
        }
      }
      if (has_any_producer && all_producers_hidden) hidden_nodes[node.id] = true
    }
    return hidden_nodes
  }

  function applyVisibilityFilters() {
    for (const n of nodes) visible_nodes[n.id] = true

    const preserve_visible = {}
    let effective_upstream = null
    let effective_downstream = null

    for (const lvl in collapsed_upstream)
      if (collapsed_upstream[lvl])
        if (effective_upstream === null || parseFloat(lvl) < effective_upstream)
          effective_upstream = parseFloat(lvl)
    for (const lvl in collapsed_downstream)
      if (collapsed_downstream[lvl])
        if (effective_downstream === null || parseFloat(lvl) > effective_downstream)
          effective_downstream = parseFloat(lvl)

    if (effective_upstream !== null) {
      let hidden_upstream = {}
      const upstream_seeds = getLevelSeedIds(effective_upstream)
      for (const seed in upstream_seeds) preserve_visible[seed] = true
      for (const seed in upstream_seeds) {
        const reach = collectReachable(parseInt(seed), true)
        for (const id in reach) if (!upstream_seeds[id]) hidden_upstream[id] = true
      }
      hidden_upstream = expandHiddenWithRoutingFamilies(hidden_upstream, true)
      hidden_upstream = hideBuffersOfHiddenProducers(hidden_upstream, preserve_visible)
      hidden_upstream = hideOperationsWithAllBuffersHidden(hidden_upstream, preserve_visible)
      hidden_upstream = hideResourcesOfHiddenNodes(hidden_upstream, preserve_visible)
      for (const id in hidden_upstream)
        if (!preserve_visible[id]) visible_nodes[id] = false
    }

    if (effective_downstream !== null) {
      let hidden_downstream = {}
      const downstream_seeds = getLevelSeedIds(effective_downstream)
      const preserve_upstream_path = {}
      for (const seed in downstream_seeds) {
        preserve_visible[seed] = true
        const reach = collectReachable(parseInt(seed), true)
        for (const id in reach) preserve_upstream_path[id] = true
      }
      for (const seed in downstream_seeds) {
        const reach = collectReachable(parseInt(seed), false)
        for (const id in reach) if (!downstream_seeds[id]) hidden_downstream[id] = true
      }
      hidden_downstream = expandHiddenWithRoutingFamilies(hidden_downstream, false)
      hidden_downstream = hideHiddenOperationUpstreams(hidden_downstream, preserve_upstream_path)
      hidden_downstream = hideHiddenRoutingUpstreamBuffers(hidden_downstream, preserve_upstream_path)
      hidden_downstream = hideBuffersOfHiddenProducers(hidden_downstream, preserve_visible)
      hidden_downstream = hideOperationsWithAllBuffersHidden(hidden_downstream, preserve_visible)
      hidden_downstream = hideResourcesOfHiddenNodes(hidden_downstream, preserve_visible)
      for (const id in hidden_downstream)
        if (!preserve_visible[id]) visible_nodes[id] = false
    }

    if (shapes)
      shapes.style('display', (d) => (visible_nodes[d.id] ? null : 'none'))
    if (path)
      path.style('display', (d) =>
        visible_nodes[d.source.id] && visible_nodes[d.target.id] ? null : 'none'
      )
    if (level_controls) {
      level_controls.style('display', (d) => {
        for (const lvl in collapsed_upstream)
          if (collapsed_upstream[lvl] && d.level > parseFloat(lvl)) return 'none'
        for (const lvl2 in collapsed_downstream)
          if (collapsed_downstream[lvl2] && d.level < parseFloat(lvl2)) return 'none'
        return null
      })
      level_controls
        .selectAll('line.level-upstream-vertical')
        .style('display', (d) =>
          d.show_upstream && !collapsed_upstream[d.level] ? null : 'none'
        )
      level_controls
        .selectAll('line.level-downstream-vertical')
        .style('display', (d) =>
          d.show_downstream && !collapsed_downstream[d.level] ? null : 'none'
        )
    }
    updateLevelControlPositions()
  }

  function toggleCollapsedLevel(level, direction) {
    const set = direction === 'upstream' ? collapsed_upstream : collapsed_downstream
    if (set[level]) delete set[level]
    else {
      for (const existing in set) if (set[existing]) delete set[existing]
      set[level] = true
    }
    applyVisibilityFilters()
  }

  function clickedLevelCollapseControl(d, direction) {
    d3().event.stopPropagation()
    toggleCollapsedLevel(d.level, direction)
  }

  // ---- layout ----

  function nodeTransform(d) {
    if (d.parent >= 0 && d.suboperindex >= 0) {
      const parentnode = nodes[d.parent]
      const parentw = parentnode && parentnode.halfW ? 2 * parentnode.halfW : 105
      const subops =
        parentnode && parentnode.numsuboperations > 0 ? parentnode.numsuboperations : 1
      const subop_margin = 8
      const pill_margin = 4
      const slot_w = (parentw - 2 * subop_margin) / subops
      d._subopW = slot_w - 2 * pill_margin
    }
    return 'translate(' + d.x + ' ' + d.y + ')'
  }

  function tick(e) {
    const k = (2 * e.alpha) / 10
    shapes.attr('transform', (d) => {
      if (
        [
          'operation',
          'operation_alternate',
          'routing',
          'split',
          'alternate',
          'buffer',
          'itemsupplier',
          'itemdistribution',
          'itemdistribution_alternate',
        ].includes(d.type)
      ) {
        if (d.parent >= 0) {
          if (d.suboperindex < 0) {
            d.x = nodes[d.parent].x
            d.y = nodes[d.parent].y + (d.suboperindex + nodes[d.parent].numsuboperations + 1) * 30 - 5
          } else {
            const parentnode = nodes[d.parent]
            const parentw = parentnode && parentnode.halfW ? 2 * parentnode.halfW : 105
            const halfparentw = parentw / 2
            const subop_margin = 8
            d.y = nodes[d.parent].y
            d.x =
              nodes[d.parent].x -
              halfparentw +
              subop_margin +
              ((d.suboperindex - 0.5) * (parentw - 2 * subop_margin)) /
                nodes[d.parent].numsuboperations
          }
        } else {
          d.x = width_level * (0.5 + maxlevel - d.level)
          if (d.type !== 'buffer') d.y += (1000 - d.y) * k
        }
      } else if (d.parent < 0) {
        if (d.type !== 'resource') d.x = width_level * (0.5 + maxlevel - d.level)
        d.y += (1000 - d.y) * k
      }
      return nodeTransform(d)
    })
    drawPaths()
  }

  function drawPaths() {
    if (!path) return
    const d = d3()
    path.attr('d', function (l) {
      const s = l.source
      const t = l.target
      const mx = (s.x + t.x) / 2
      return `M${s.x},${s.y} C${mx},${s.y} ${mx},${t.y} ${t.x},${t.y}`
    })
    void d
  }

  function updateLevelControlPositions() {
    if (!level_controls) return
    let top_y = Infinity
    for (const node of nodes) {
      let ny = node.y
      if (node.type === 'resource') ny = node.y - (node.halfH || 14)
      else if (
        (node.type === 'routing' || node.type === 'alternate' || node.type === 'split') &&
        node.numsuboperations
      ) {
        ny = node.type === 'routing' ? node.y - 40 : node.y - 13
      }
      if (ny < top_y) top_y = ny
    }
    if (!isFinite(top_y)) top_y = 60
    const controls_y = top_y - 40
    level_controls.attr('transform', (d) => 'translate(' + d.x + ' ' + controls_y + ')')
  }

  // ---- graph build + render ----

  function build(jsondata) {
    const d = d3()
    const host = el()
    if (!d || !host) return
    nodes = []
    links = []
    operations = {}
    resources = {}
    buffers = {}
    realdepth_levels = {}
    minlevel = 0
    maxlevel = 0
    for (const k in collapsed_upstream) delete collapsed_upstream[k]
    for (const k in collapsed_downstream) delete collapsed_downstream[k]

    const rows = (jsondata && jsondata.rows) || []
    let count = -1
    const itemsuppliers_by_buffer = {}

    for (const row of rows) {
      const opName = row.operation || row.item || row.id
      if (!opName) continue
      if (opName in operations && row.type !== 'purchase') continue

      const level = parseInt(row.realdepth) || 0
      realdepth_levels[level] = true
      if (level < minlevel) minlevel = level
      if (level > maxlevel) maxlevel = level

      let parentoper = -1
      if (row.parentoper != null && row.parentoper in operations)
        parentoper = operations[row.parentoper]

      let nodetype = 'operation'
      if (row.alternate === 'true' || row.alternate === true) nodetype = 'operation_alternate'
      if (['alternate', 'routing', 'split'].includes(row.type)) nodetype = row.type
      else if (row.type === 'purchase') nodetype = 'itemsupplier'
      else if (row.type === 'distribution')
        nodetype = row.alternate === 'true' ? 'itemdistribution_alternate' : 'itemdistribution'

      const numsuboperations =
        row.numsuboperations != null ? Math.abs(parseInt(row.numsuboperations)) : 0

      let operindex = -1
      if (nodetype === 'itemsupplier' && Array.isArray(row.buffers)) {
        const key = row.buffers
          .map((b) => b[0])
          .sort()
          .join('|')
        if (key && key in itemsuppliers_by_buffer) operindex = itemsuppliers_by_buffer[key]
      }
      if (operindex < 0) {
        count += 1
        operindex =
          nodes.push({
            id: count,
            level,
            name: opName,
            item: row.item || opName,
            tooltip: opName,
            weight: 1,
            type: nodetype,
            parent: parentoper,
            suboperindex: row.suboperation != null ? parseInt(row.suboperation) : 0,
            numsuboperations,
            halfW: 52,
            halfH: 13,
            y: 1000 + count,
            charge: parentoper > -1 ? 0 : -200,
          }) - 1
      }
      operations[opName] = nodes[operindex].id

      // depends links
      if (Array.isArray(row.blockedby))
        for (const b of row.blockedby)
          if (b && b[0] in operations)
            links.push({ source: nodes[operations[b[0]]], target: nodes[operindex], type: 'depends' })
      if (Array.isArray(row.blocking))
        for (const b of row.blocking)
          if (b && b[0] in operations)
            links.push({ source: nodes[operindex], target: nodes[operations[b[0]]], type: 'depends' })

      // resource load links
      if (Array.isArray(row.resources))
        for (const res of row.resources) {
          const rname = res && res[0]
          if (!rname) continue
          if (!(rname in resources)) {
            count += 1
            resources[rname] =
              nodes.push({
                id: count,
                level: level,
                name: rname,
                weight: 1,
                type: 'resource',
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + count,
                charge: -200,
              }) - 1
          }
          links.push({ source: nodes[operindex], target: nodes[resources[rname]], type: 'load' })
        }

      // buffer flow links
      if (Array.isArray(row.buffers))
        for (const buf of row.buffers) {
          const bname = buf && buf[0]
          if (!bname) continue
          const producer = buf[1] > 0
          const isInfinite = buf[2] === 'infinite'
          const buflevel = producer ? level - 0.5 : level + 0.5
          if (buflevel < minlevel) minlevel = buflevel
          if (buflevel > maxlevel) maxlevel = buflevel
          if (bname in buffers) {
            const bn = nodes[buffers[bname]]
            if (bn.level < buflevel) bn.level = buflevel
            if (isInfinite) bn.infinite = true
            if (producer)
              links.push({ source: nodes[operindex], target: nodes[buffers[bname]], type: 'flow' })
            else
              links.push({ source: nodes[buffers[bname]], target: nodes[operindex], type: 'flow' })
          } else {
            count += 1
            buffers[bname] =
              nodes.push({
                id: count,
                level: buflevel,
                name: bname,
                weight: 1,
                type: 'buffer',
                infinite: isInfinite,
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 30,
                halfH: 10,
                y: 1050,
                charge: -200,
              }) - 1
            if (producer)
              links.push({ source: nodes[operindex], target: nodes[buffers[bname]], type: 'flow' })
            else
              links.push({ source: nodes[buffers[bname]], target: nodes[operindex], type: 'flow' })
          }
        }
    }

    if (!nodes.length) return

    // Ensure all arrows point left-to-right (source.level > target.level).
    let levelChanged = true
    let maxRelaxIter = 50
    while (levelChanged && maxRelaxIter-- > 0) {
      levelChanged = false
      for (const lnk of links) {
        if (lnk.type !== 'flow' && lnk.type !== 'depends') continue
        const src = lnk.source
        const tgt = lnk.target
        if (lnk.type === 'depends' && src.parent >= 0 && src.parent === tgt.parent) continue
        let srcLevel = src.level
        if (src.parent >= 0 && nodes[src.parent]) srcLevel = Math.max(srcLevel, nodes[src.parent].level)
        let tgtLevel = tgt.level
        if (tgt.parent >= 0 && nodes[tgt.parent]) tgtLevel = Math.max(tgtLevel, nodes[tgt.parent].level)
        if (srcLevel > tgtLevel) continue
        const gap = src.type === 'buffer' || tgt.type === 'buffer' ? 0.5 : 1
        const requiredLevel = tgtLevel + gap
        let nodeToFix = src
        if (src.parent >= 0 && nodes[src.parent]) nodeToFix = nodes[src.parent]
        if (nodeToFix.level < requiredLevel) {
          nodeToFix.level = requiredLevel
          if (requiredLevel > maxlevel) maxlevel = requiredLevel
          levelChanged = true
        }
      }
    }

    // Compact levels to a dense 0.5 sequence so unused depths don't waste space.
    const uniqueLevels = {}
    for (const n of nodes) uniqueLevels[n.level] = true
    const sortedLevels = Object.keys(uniqueLevels)
      .map(parseFloat)
      .sort((a, b) => a - b)
    const levelMap = {}
    for (let i = 0; i < sortedLevels.length; i++) levelMap[sortedLevels[i]] = i * 0.5
    for (const n of nodes) n.level = levelMap[n.level]
    const remapped_realdepth = {}
    for (const rdl in realdepth_levels) {
      const orig = parseFloat(rdl)
      if (levelMap[orig] !== undefined) remapped_realdepth[levelMap[orig]] = true
    }
    realdepth_levels = remapped_realdepth
    minlevel = sortedLevels.length > 0 ? 0 : minlevel
    maxlevel = sortedLevels.length > 0 ? (sortedLevels.length - 1) * 0.5 : maxlevel

    host.innerHTML = ''
    const width = host.clientWidth || 800
    const height = 2000

    width_level = width / (maxlevel - minlevel + 1)
    if (width_level < 500) width_level = 500
    for (const n of nodes) n.x = width_level * (0.5 + maxlevel - n.level)

    force = d.layout
      .force()
      .charge((n) => n.charge || -200)
      .linkDistance(70)
      .size([width, height])
      .nodes(nodes)
      .links(links)
      .start()

    svgRoot = d.select(host).append('svg').attr('width', width).attr('height', height)
    graphGroup = svgRoot.append('g')

    const defs = svgRoot.append('defs')
    const mkArrow = (id, color) => {
      const m = defs
        .append('marker')
        .attr('id', id)
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 10)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
      m.append('path').attr('d', 'M0,-5L10,0L0,5').attr('fill', color)
    }
    mkArrow('path-arrow', '#475569')
    mkArrow('path-arrow-load', '#94a3b8')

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
          : 'var(--frepple-color-flow, #475569)'
      )
      .attr('stroke-width', (l) => (l.type === 'load' ? 1.2 : 1.5))
      .attr('stroke-dasharray', (l) => (l.type === 'load' ? '5,4' : null))
      .attr('marker-end', (l) =>
        l.type === 'load' ? 'url(#path-arrow-load)' : 'url(#path-arrow)'
      )

    shapes = graphGroup
      .selectAll('g.path-node')
      .data(nodes)
      .enter()
      .append('g')
      .attr('class', 'path-node')
      .style('cursor', 'pointer')
      .on('click', function (n) {
        if (d.event && d.event.defaultPrevented) return
        window.location.href = `${prefix}/detail/input/${detailType(n)}/${window.admin_escape(n.name)}/`
      })
      .on('mouseenter', function (n) {
        const g = activeGraphInstance()
        if (g && g.showTooltip) g.showTooltip(n.tooltip || n.name)
      })
      .on('mouseleave', () => {
        const g = activeGraphInstance()
        if (g) g.hideTooltip()
      })
      .on('mousemove', () => {
        const g = activeGraphInstance()
        if (g) g.moveTooltip()
      })
      .call(force.drag)

    shapes
      .filter((n) => n.type === 'resource')
      .append('ellipse')
      .attr('class', 'bg-ellipse resource')
      .attr('rx', 34)
      .attr('ry', 14)
      .style('fill', (n) => nodeColor(n.type))
    shapes
      .filter((n) => n.type === 'buffer')
      .append('rect')
      .attr('class', 'bg-rect')
      .attr('x', -30)
      .attr('y', -10)
      .attr('width', 60)
      .attr('height', 20)
      .attr('rx', 3)
      .style('fill', (n) => nodeColor(n.type))
    shapes
      .filter((n) => n.type !== 'resource' && n.type !== 'buffer')
      .append('rect')
      .attr('class', 'bg-rect')
      .attr('x', -52)
      .attr('y', -13)
      .attr('width', 104)
      .attr('height', 26)
      .attr('rx', 13)
      .style('fill', (n) => nodeColor(n.type))
    shapes
      .append('text')
      .attr('class', 'id')
      .attr('text-anchor', 'middle')
      .attr('dy', '.35em')
      .style('fill', '#fff')
      .style('font-size', '11px')
      .text((n) => (n.name && n.name.length > 16 ? n.name.slice(0, 15) + '…' : n.name))

    force.on('tick', tick)

    buildLevelControls(width)

    zoomBehavior = d.behavior
      .zoom()
      .scaleExtent([0.2, 4])
      .on('zoom', () =>
        graphGroup.attr(
          'transform',
          `translate(${d.event.translate}) scale(${d.event.scale})`
        )
      )
    svgRoot.call(zoomBehavior).on('dblclick.zoom', null)

    applyVisibilityFilters()
    host.scrollTop = 900
  }

  function buildLevelControls(width) {
    const d = d3()
    const level_list = []
    for (const lvl in realdepth_levels) level_list.push(parseFloat(lvl))
    level_list.sort((a, b) => a - b)

    const data = []
    for (let li = 0; li < level_list.length; li++)
      data.push({
        level: level_list[li],
        x: width_level * (0.5 + maxlevel - level_list[li]),
        y: 900,
        show_upstream: li < level_list.length - 1,
        show_downstream: li > 0,
      })

    level_controls = svgRoot
      .append('svg:g')
      .selectAll('g.level-control')
      .data(data)
      .enter()
      .append('svg:g')
      .attr('class', 'level-control')
      .attr('transform', (dd) => 'translate(' + dd.x + ' ' + dd.y + ')')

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
    level_controls
      .append('svg:line')
      .attr('class', 'collapse-control collapse-control-icon level-upstream-vertical')
      .attr('x1', -12)
      .attr('y1', -4)
      .attr('x2', -12)
      .attr('y2', 4)
      .style('display', (dd) => (dd.show_upstream ? null : 'none'))
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'upstream'))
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
    level_controls
      .append('svg:line')
      .attr('class', 'collapse-control collapse-control-icon level-downstream-vertical')
      .attr('x1', 12)
      .attr('y1', -4)
      .attr('x2', 12)
      .attr('y2', 4)
      .style('display', (dd) => (dd.show_downstream ? null : 'none'))
      .on('click', (dd) => clickedLevelCollapseControl(dd, 'downstream'))

    updateLevelControlPositions()
    void width
  }

  return {
    id: 'path',
    globals: { reslistfmt },
    init() {},
    mount(hostEl, data) {
      if (hostEl) mountRoot = hostEl
      if (data) {
        try {
          build(data)
        } catch (e) {
          console.error('Failed to draw the supply path graph', e)
        }
      }
    },
    update(data) {
      if (data) {
        try {
          build(data)
        } catch (e) {
          console.error('Failed to draw the supply path graph', e)
        }
      }
    },
    afterLoad(data, hostEl = null) {
      if (hostEl) mountRoot = hostEl
      try {
        build(data)
      } catch (e) {
        console.error('Failed to draw the supply path graph', e)
      }
    },
    destroy(hostEl = null) {
      if (force) force.stop()
      if (svgRoot) {
        try {
          svgRoot.remove()
        } catch (e) {
          /* ignore */
        }
      }
      try {
        clearScopedSvgs(hostEl || mountRoot)
      } catch (e) {
        /* ignore */
      }
      shapes = null
      path = null
      level_controls = null
      svgRoot = null
      graphGroup = null
      if (!hostEl || hostEl === mountRoot) mountRoot = null
    },
  }
}
