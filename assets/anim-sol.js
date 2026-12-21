/* Animated Step-by-Step Visual Solution Player ([data-anim-sol])
 * Supports visual modes: array, hash, stack, queue, intervals, dp, graph, tree, heap, trie, backtrack
 * JSON format:
 * {
 *   "title": "Animated Solution: Two Sum",
 *   "mode": "array" | "hash" | "stack" | "queue" | "intervals" | "dp" | "graph" | "tree" | "heap" | "trie" | "backtrack",
 *   "complexity": { "time": "O(n)", "space": "O(n)", "approach": "Hash Map" },
 *   "summary": "Plain-English one-liner explaining the big idea.",
 *   "steps": [
 *     {
 *       "caption": "Plain-English explanation of this animation frame.",
 *       "items": [2, 7, 11, 15],          // array/dp/heap/backtrack values (or interval pairs [[1,3],[2,5]])
 *       "active": [1],                    // highlighted indices (gold/blue)
 *       "good": [0, 1],                   // solved/matched indices (green)
 *       "bad": [],                        // discarded/conflict indices (red)
 *       "pointers": { "L": 0, "R": 3 },   // pointer labels above/below indices
 *       "map": { "2": 0 },                // optional side dict/hash map state
 *       "stack": ["{", "["],              // optional stack/queue/path items
 *       "nodes": [{"id":"A","x":60,"y":60,"st":"act"}], // for graph/tree mode
 *       "edges": [["A","B","act"]],       // optional graph/tree edges
 *       "extra": "target=9 · need=2",     // optional status pill
 *       "window": [0, 2]                  // optional contiguous highlight range [start, end]
 *     }
 *   ]
 * }
 */
(() => {
  const ML = window.ML;
  if (!ML) return;
  const { $$, el } = ML;
  const P = document.body.dataset.day || 'home';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const renderCells = (st, mode) => {
    const items = Array.isArray(st.items) ? st.items : [];
    const active = new Set(st.active || []);
    const good = new Set(st.good || []);
    const bad = new Set(st.bad || []);
    const ptrs = st.pointers || {};
    const ptrByIdx = {};
    Object.entries(ptrs).forEach(([k, v]) => {
      if (typeof v === 'number') (ptrByIdx[v] = ptrByIdx[v] || []).push(k);
    });
    const win = Array.isArray(st.window) && st.window.length === 2 ? st.window : null;

    const cells = items.map((val, i) => {
      const cls = good.has(i) ? 'as-good' : bad.has(i) ? 'as-bad' : active.has(i) ? 'as-act' : '';
      const inWin = win && i >= win[0] && i <= win[1] ? 'as-win' : '';
      const tags = (ptrByIdx[i] || []).map(p => `<span class="as-ptr">${esc(p)}</span>`).join('');
      const disp = Array.isArray(val) ? `[${val.join(',')}]` : (val === null ? '∅' : String(val));
      return `<div class="as-cell-wrap ${inWin}">` +
        `<div class="as-ptrs">${tags || '&nbsp;'}</div>` +
        `<div class="as-cell ${cls}"><span class="as-val">${esc(disp)}</span></div>` +
        `<div class="as-idx">${mode === 'dp' ? 'dp[' + i + ']' : i}</div>` +
        `</div>`;
    }).join('');
    return `<div class="as-row">${cells}</div>`;
  };

  const renderIntervals = (st) => {
    const items = Array.isArray(st.items) ? st.items : [];
    const active = new Set(st.active || []);
    const good = new Set(st.good || []);
    const bad = new Set(st.bad || []);
    let maxE = 1;
    items.forEach(iv => { if (Array.isArray(iv) && iv.length >= 2) maxE = Math.max(maxE, Number(iv[1]) || 1); });
    const rows = items.map((iv, i) => {
      const s = Number.isFinite(Number(iv[0])) ? Number(iv[0]) : 0;
      const e = Number.isFinite(Number(iv[1])) ? Number(iv[1]) : s + 1;
      const leftPct = Math.max(0, Math.min(96, (s / maxE) * 100));
      const widthPct = Math.max(6, Math.min(100 - leftPct, ((e - s) / maxE) * 100));
      const cls = good.has(i) ? 'as-good' : bad.has(i) ? 'as-bad' : active.has(i) ? 'as-act' : '';
      return `<div class="as-iv-track"><div class="as-iv-bar ${cls}" style="left:${leftPct}%;width:${widthPct}%">[${s}, ${e}]</div></div>`;
    }).join('');
    return `<div class="as-iv-wrap">${rows}</div>`;
  };

  const renderGraph = (st) => {
    const nodes = Array.isArray(st.nodes) ? st.nodes : [];
    const edges = Array.isArray(st.edges) ? st.edges : [];
    if (!nodes.length) return '';
    const byId = {};
    nodes.forEach(n => { byId[n.id] = n; });
    const svgEdges = edges.map(ed => {
      const a = byId[ed[0]], b = byId[ed[1]];
      if (!a || !b) return '';
      const stCls = ed[2] || '';
      const stroke = stCls === 'good' ? 'var(--anab)' : stCls === 'bad' ? 'var(--warnb)' : stCls === 'act' ? 'var(--keyb)' : stCls === 'seen' ? 'var(--defb)' : 'var(--mut)';
      const w = stCls ? 3.2 : 2;
      const lbl = ed[3] !== undefined ? `<text x="${(a.x + b.x) / 2}" y="${(a.y + b.y) / 2 - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--fg)">${esc(ed[3])}</text>` : '';
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>${lbl}`;
    }).join('');
    const svgNodes = nodes.map(n => {
      const s = n.st || '';
      const cls = s === 'good' ? 's3' : s === 'bad' ? 's5' : s === 'act' ? 's4 svg-pulse' : s === 'seen' ? 's2' : 's1';
      const sub = n.sub !== undefined ? `<text x="${n.x}" y="${n.y + 27}" text-anchor="middle" font-size="9.5" fill="var(--mut)" font-weight="700">${esc(n.sub)}</text>` : '';
      return `<g class="as-gnode"><circle cx="${n.x}" cy="${n.y}" r="18" class="${cls}" stroke="var(--bd)" stroke-width="2"/><text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">${esc(n.label ?? n.id)}</text>${sub}</g>`;
    }).join('');
    return `<svg class="as-svg" viewBox="0 0 380 180" role="img" aria-label="Animated graph or tree traversal">${svgEdges}${svgNodes}</svg>`;
  };

  const renderSideState = (st, mode) => {
    const parts = [];
    if (st.stack !== undefined && Array.isArray(st.stack)) {
      const label = mode === 'queue' ? 'Queue (front → back)' : mode === 'backtrack' ? 'Current Path' : mode === 'trie' ? 'Matched Path' : 'Stack (bottom → top)';
      const pills = st.stack.length
        ? st.stack.map((v, i) => `<span class="as-chip ${i === st.stack.length - 1 ? 'top' : ''}">${esc(v)}</span>`).join('')
        : '<em class="mut">empty</em>';
      parts.push(`<div class="as-side-box"><small>${label}</small><div class="as-chips">${pills}</div></div>`);
    }
    if (st.map && typeof st.map === 'object') {
      const entries = Object.entries(st.map);
      const pills = entries.length
        ? entries.map(([k, v]) => `<span class="as-kv"><b>${esc(k)}</b> → ${esc(typeof v === 'string' ? v : JSON.stringify(v))}</span>`).join('')
        : '<em class="mut">empty</em>';
      parts.push(`<div class="as-side-box"><small>Hash Map / State</small><div class="as-chips">${pills}</div></div>`);
    }
    return parts.length ? `<div class="as-side">${parts.join('')}</div>` : '';
  };

  const initOne = (box, idx) => {
    let data;
    try { data = JSON.parse(box.dataset.animSol); } catch (e) { return; }
    if (!data || !Array.isArray(data.steps) || !data.steps.length) return;
    const mode = data.mode || 'array';
    const key = `anim-${P}-${idx}`;
    let cur = 0, timer = null, speed = 1300;
    box.classList.add('as-box');

    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    const render = () => {
      const st = data.steps[cur];
      const pct = Math.round(((cur + 1) / data.steps.length) * 100);
      const cx = data.complexity || {};
      const stageHtml = mode === 'intervals' ? renderIntervals(st)
        : (mode === 'graph' || mode === 'tree') ? renderGraph(st)
        : (Array.isArray(st.items) && st.items.length ? renderCells(st, mode) : '');

      box.innerHTML =
        `<div class="as-head">` +
          `<div><b>🎬 ${esc(data.title || 'Animated Solution Walkthrough')}</b>` +
          (data.summary ? `<p class="mut" style="margin:.15em 0 0">${esc(data.summary)}</p>` : '') +
          `</div>` +
          `<div class="tuf-meta" style="margin:0">` +
            (cx.approach ? `<span class="pill pill-pat">${esc(cx.approach)}</span>` : '') +
            (cx.time ? `<span class="pill pill-time">Time: ${esc(cx.time)}</span>` : '') +
            (cx.space ? `<span class="pill pill-space">Space: ${esc(cx.space)}</span>` : '') +
          `</div>` +
        `</div>` +
        `<div class="as-progress"><div style="width:${pct}%"></div></div>` +
        `<div class="as-stage">` +
          (st.extra ? `<div class="as-extra">${esc(st.extra)}</div>` : '') +
          stageHtml +
          renderSideState(st, mode) +
        `</div>` +
        `<div class="as-caption"><span class="as-step-num">Step ${cur + 1}/${data.steps.length}</span> ${esc(st.caption || '')}</div>` +
        `<div class="as-ctl">` +
          `<button type="button" data-a="prev" ${cur === 0 ? 'disabled' : ''}>◀ Prev</button>` +
          `<button type="button" data-a="play" class="${timer ? 'on' : ''}">${timer ? '⏸ Pause' : '▶ Play Animation'}</button>` +
          `<button type="button" data-a="next" ${cur === data.steps.length - 1 ? 'disabled' : ''}>Next ▶</button>` +
          `<button type="button" data-a="reset">↺ Reset</button>` +
          `<button type="button" data-a="spd">${speed === 1300 ? '1× Speed' : '2× Fast'}</button>` +
        `</div>`;

      if (cur === data.steps.length - 1 && ML.award) {
        ML.award(key, 4, 'Watched animated solution!');
      }
    };

    box.addEventListener('click', e => {
      const a = e.target.dataset.a;
      if (!a) return;
      if (a === 'prev' && cur > 0) { stop(); cur--; render(); }
      else if (a === 'next' && cur < data.steps.length - 1) { stop(); cur++; render(); }
      else if (a === 'reset') { stop(); cur = 0; render(); }
      else if (a === 'spd') {
        speed = speed === 1300 ? 680 : 1300;
        if (timer) {
          stop();
          timer = setInterval(() => {
            if (cur < data.steps.length - 1) { cur++; render(); } else { stop(); render(); }
          }, speed);
        }
        render();
      } else if (a === 'play') {
        if (timer) { stop(); render(); return; }
        if (cur >= data.steps.length - 1) cur = 0;
        timer = setInterval(() => {
          if (cur < data.steps.length - 1) { cur++; render(); } else { stop(); render(); }
        }, speed);
        render();
      }
    });

    render();
  };

  $$('[data-anim-sol]').forEach(initOne);
})();
