/* Shared Gamification, Dry-Run Tracer, Hint Ladder, Jargon Buster & Interactive Widgets */
(() => {
  const ML = window.ML;
  if (!ML) return;
  const { $, $$, el, award, S, save } = ML;
  const P = document.body.dataset.day || 'home';
  S.dsaSolved = S.dsaSolved || {};
  S.badges = S.badges || {};
  S.hintsUsed = S.hintsUsed || {};
  S.quests = S.quests || {};

  const RANKS = [
    { min: 0,    name: 'Novice Coder',     icon: '🌱' },
    { min: 100,  name: 'Loop Learner',     icon: '🧱' },
    { min: 250,  name: 'Pattern Spotter',  icon: '🔍' },
    { min: 450,  name: 'Hash Hero',        icon: '⚡' },
    { min: 700,  name: 'Window Wizard',    icon: '🪟' },
    { min: 1000, name: 'Tree Trekker',     icon: '🌳' },
    { min: 1400, name: 'Graph Explorer',   icon: '🧭' },
    { min: 1900, name: 'DP Tactician',     icon: '🧠' },
    { min: 2500, name: 'Algorithm Ace',    icon: '🏆' }
  ];

  const BADGES = [
    { id: 'first-step',    icon: '🚀', title: 'First Step',       desc: 'Earn your first XP point',                check: () => S.xp >= 1 },
    { id: 'dry-run',       icon: '🕵️', title: 'Dry-Run Detective', desc: 'Complete a step-by-step variable tracer', check: () => Object.keys(S.done).some(k => k.startsWith('trace-')) },
    { id: 'jargon-buster', icon: '📖', title: 'Jargon Buster',    desc: 'Explore 5 plain-English term cards',      check: () => Object.keys(S.done).filter(k => k.startsWith('jg-')).length >= 5 },
    { id: 'step-builder',  icon: '🧩', title: 'Flow Builder',     desc: 'Solve 3 interactive step-order puzzles',  check: () => Object.keys(S.done).filter(k => k.startsWith('ord-')).length >= 3 },
    { id: 'zero-hint',     icon: '🎯', title: 'Zero-Hint Solver', desc: 'Mark a DSA quest mastered with 0 hints',  check: () => Object.keys(S.done).some(k => k.startsWith('nohint-')) },
    { id: 'arena-5',       icon: '🔥', title: 'Warm-Up Clear',    desc: 'Solve 5 problems in the DSA Arena',       check: () => Object.keys(S.dsaSolved).length >= 5 },
    { id: 'arena-20',      icon: '⚔️', title: 'Pattern Fighter',  desc: 'Solve 20 problems in the DSA Arena',      check: () => Object.keys(S.dsaSolved).length >= 20 },
    { id: 'arena-50',      icon: '👑', title: 'DSA Champion',     desc: 'Solve 50 problems in the DSA Arena',      check: () => Object.keys(S.dsaSolved).length >= 50 },
    { id: 'xp-500',        icon: '💎', title: 'Rising Engineer',  desc: 'Reach 500 total XP',                      check: () => S.xp >= 500 },
    { id: 'xp-1500',       icon: '🌟', title: 'AI+DSA Legend',    desc: 'Reach 1,500 total XP',                    check: () => S.xp >= 1500 }
  ];

  const getRank = (xp = S.xp) => {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i].min) idx = i;
    const cur = RANKS[idx];
    const next = RANKS[idx + 1] || null;
    const pct = next ? Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { ...cur, level: idx + 1, next, pct, xp };
  };

  const checkBadges = () => {
    let newly = 0;
    BADGES.forEach(b => {
      if (!S.badges[b.id] && b.check()) {
        S.badges[b.id] = 1;
        newly++;
        toast(`🏅 Badge unlocked: ${b.icon} ${b.title}!`);
      }
    });
    if (newly) save();
  };

  function toast(m) {
    const t = el('<div class="toast">' + m + '</div>');
    document.body.append(t);
    setTimeout(() => t.remove(), 2400);
  }

  function streak() {
    const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    let n = 0; const d = new Date(); const s = new Set(S.days || []);
    if (!s.has(iso(d))) d.setDate(d.getDate() - 1);
    while (s.has(iso(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  const renderHud = () => {
    const h = $('#hud');
    if (!h) return;
    const r = getRank();
    const bCount = BADGES.filter(b => S.badges[b.id] || b.check()).length;
    const arenaCount = Object.keys(S.dsaSolved).length;
    h.className = 'hud hud-gamify';
    h.innerHTML =
      `<div class="hud-row">` +
      `<span class="hud-rank" title="Level ${r.level}">${r.icon} <b>Lv.${r.level}</b> ${r.name}</span>` +
      `<span class="hud-xp">⚡ <b>${S.xp}</b> XP${r.next ? ` <small>/ ${r.next.min}</small>` : ''}</span>` +
      `<span class="hud-streak">🔥 ${streak()}d</span>` +
      `<span class="hud-arena" title="DSA Arena solved">🧩 ${arenaCount}</span>` +
      `<button type="button" class="hud-badge-btn" id="open-badges" aria-label="Open badges">🏆 ${bCount}/${BADGES.length}</button>` +
      `</div>` +
      `<div class="hud-bar" title="${r.pct}% to ${r.next ? r.next.name : 'Max Rank'}"><i style="width:${r.pct}%"></i></div>`;
    const btn = $('#open-badges', h);
    if (btn) btn.onclick = openBadgeDialog;
  };

  let badgeDlg;
  const openBadgeDialog = () => {
    checkBadges();
    if (!badgeDlg) {
      badgeDlg = el('<dialog class="gm-dlg" id="gm-badge-dlg"></dialog>');
      badgeDlg.addEventListener('click', e => { if (e.target === badgeDlg) badgeDlg.close(); });
      document.body.append(badgeDlg);
    }
    const r = getRank();
    badgeDlg.innerHTML =
      `<div class="gm-dlg-head"><h3>🏆 Your Progress &amp; Badges</h3><button type="button" class="mini" id="gm-dlg-x">Close ✕</button></div>` +
      `<div class="gm-rank-card"><div><span class="gm-rank-ico">${r.icon}</span></div><div style="flex:1">` +
      `<b>Level ${r.level}: ${r.name}</b><br><small class="mut">${S.xp} XP total${r.next ? ` · ${r.next.min - S.xp} XP to ${r.next.icon} ${r.next.name}` : ' · Max Rank Achieved!'}</small>` +
      `<div class="bar"><i style="width:${r.pct}%"></i></div></div></div>` +
      `<div class="gm-badge-grid">` +
      BADGES.map(b => {
        const ok = !!(S.badges[b.id] || b.check());
        return `<div class="gm-badge ${ok ? 'ok' : 'lock'}"><span>${ok ? b.icon : '🔒'}</span><div><b>${b.title}</b><small>${b.desc}</small></div></div>`;
      }).join('') +
      `</div>`;
    $('#gm-dlg-x', badgeDlg).onclick = () => badgeDlg.close();
    if (typeof badgeDlg.showModal === 'function') badgeDlg.showModal();
    else badgeDlg.setAttribute('open', '');
  };

  // Wrap award so HUD + badges update live
  const origAward = ML.award;
  ML.award = (k, p, m) => {
    const res = origAward(k, p, m);
    checkBadges();
    renderHud();
    return res;
  };
  ML.refreshHud = () => { checkBadges(); renderHud(); };
  ML.getRank = getRank;
  ML.BADGES = BADGES;
  ML.RANKS = RANKS;

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // 1. Interactive Dry-Run Variable Tracer ([data-trace])
  // JSON: { title, code: [lines], steps: [{ line: 0-based, vars: {k:v}, note: "" }] }
  $$('[data-trace]').forEach((box, idx) => {
    let data;
    try { data = JSON.parse(box.dataset.trace); } catch (e) { return; }
    if (!data || !data.steps || !data.steps.length) return;
    let cur = 0, timer = null;
    const key = 'trace-' + P + '-' + idx;
    box.classList.add('gm-tracer');
    const codeLines = (data.code || []);
    const render = () => {
      const st = data.steps[cur];
      const prev = cur > 0 ? (data.steps[cur - 1].vars || {}) : {};
      const vars = st.vars || {};
      const vKeys = Object.keys(vars);
      box.innerHTML =
        `<div class="gm-head"><b>🔬 ${esc(data.title || 'Interactive Dry-Run Tracer')}</b>` +
        `<span class="pill pill-pat">Step ${cur + 1} / ${data.steps.length}</span></div>` +
        `<div class="gm-trace-grid">` +
        `<div class="gm-code">${codeLines.map((ln, i) =>
          `<div class="gm-cl ${i === st.line ? 'act' : ''}"><span class="gm-ln">${i + 1}</span><code>${esc(ln)}</code></div>`
        ).join('')}</div>` +
        `<div class="gm-vars"><b>Live Variables</b>` +
        `<div class="gm-var-list">${vKeys.length ? vKeys.map(k => {
          const val = typeof vars[k] === 'string' ? vars[k] : JSON.stringify(vars[k]);
          const pval = prev[k] === undefined ? undefined : (typeof prev[k] === 'string' ? prev[k] : JSON.stringify(prev[k]));
          const changed = cur > 0 && val !== pval;
          return `<div class="gm-var ${changed ? 'chg' : ''}"><small>${esc(k)}</small><code>${esc(val)}</code></div>`;
        }).join('') : '<small class="mut">No variables yet</small>'}</div></div>` +
        `</div>` +
        `<div class="gm-note">👉 <b>What happened:</b> ${esc(st.note || '')}</div>` +
        `<div class="svg-lab-ctl">` +
        `<button type="button" data-t="p" ${cur === 0 ? 'disabled' : ''}>◀ Prev</button>` +
        `<button type="button" data-t="play">${timer ? '⏸ Pause' : '▶ Auto-Play'}</button>` +
        `<button type="button" data-t="n" ${cur === data.steps.length - 1 ? 'disabled' : ''}>Next Step ▶</button>` +
        `<button type="button" data-t="r">↺ Reset</button>` +
        `</div>`;
      if (cur === data.steps.length - 1) ML.award(key, 5, 'Dry-run traced!');
    };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    box.addEventListener('click', e => {
      const a = e.target.dataset.t;
      if (!a) return;
      if (a === 'p' && cur > 0) { stop(); cur--; render(); }
      if (a === 'n' && cur < data.steps.length - 1) { stop(); cur++; render(); }
      if (a === 'r') { stop(); cur = 0; render(); }
      if (a === 'play') {
        if (timer) { stop(); render(); return; }
        if (cur >= data.steps.length - 1) cur = 0;
        render();
        timer = setInterval(() => {
          if (cur < data.steps.length - 1) { cur++; render(); }
          else { stop(); render(); }
        }, 1450);
        render();
      }
    });
    render();
  });

  // 2. Interactive Guided Hint Ladder ([data-hints])
  $$('[data-hints]').forEach((box, idx) => {
    let hints;
    try { hints = JSON.parse(box.dataset.hints); } catch (e) { return; }
    if (!Array.isArray(hints) || !hints.length) return;
    const hKey = P + '-' + idx;
    let shown = S.hintsUsed[hKey] || 0;
    const labels = ['Hint 1 · Gentle Nudge', 'Hint 2 · Pattern Clue', 'Hint 3 · Plain-English Recipe'];
    box.classList.add('gm-hints');
    const render = () => {
      box.innerHTML =
        `<div class="gm-head"><b>🪜 Progressive Hint Ladder</b>` +
        `<span class="pill ${shown === 0 ? 'pill-easy' : 'pill-med'}">${shown === 0 ? '🎯 0 hints used (+5 XP bonus if solved!)' : `${shown}/${hints.length} hints revealed`}</span></div>` +
        hints.slice(0, shown).map((h, i) =>
          `<div class="gm-hint-item"><b>${labels[i] || ('Hint ' + (i + 1))}:</b> ${esc(h)}</div>`
        ).join('') +
        (shown < hints.length
          ? `<div class="svg-lab-ctl" style="justify-content:flex-start"><button type="button" data-hn="1">Reveal ${labels[shown] || 'Next Hint'} →</button></div>`
          : `<p class="mut" style="margin:.4em 0 0">All hints revealed! Now try writing the code before opening the solution.</p>`);
    };
    box.addEventListener('click', e => {
      if (!e.target.dataset.hn) return;
      shown = Math.min(hints.length, shown + 1);
      S.hintsUsed[hKey] = shown;
      save();
      render();
    });
    render();
  });

  // 3. Interactive Jargon Buster Glossary ([data-jargon])
  // JSON: [{ t, plain, ana, ex }]
  $$('[data-jargon]').forEach((box, idx) => {
    let items;
    try { items = JSON.parse(box.dataset.jargon); } catch (e) { return; }
    if (!Array.isArray(items) || !items.length) return;
    let active = 0;
    box.classList.add('gm-jargon');
    const render = () => {
      const it = items[active];
      box.innerHTML =
        `<div class="gm-head"><b>📖 Plain-English Jargon Buster (Tap any term!)</b><span class="pill pill-pat">No ChatGPT Needed</span></div>` +
        `<div class="gm-jg-pills">${items.map((x, i) =>
          `<button type="button" data-ji="${i}" class="${i === active ? 'on' : ''}">${esc(x.t)}</button>`
        ).join('')}</div>` +
        `<div class="gm-jg-card">` +
        `<h4>${esc(it.t)}</h4>` +
        `<p><b>In plain English:</b> ${esc(it.plain)}</p>` +
        (it.ana ? `<p><b>Everyday analogy:</b> ${esc(it.ana)}</p>` : '') +
        (it.ex ? `<p><b>Concrete example:</b> ${esc(it.ex)}</p>` : '') +
        `</div>`;
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-ji]');
      if (!b) return;
      active = +b.dataset.ji;
      ML.award('jg-' + P + '-' + idx + '-' + active, 2, `Learned: ${items[active].t}`);
      render();
    });
    render();
  });

  // 4. Interactive Step-Order Mini-Game ([data-order])
  // JSON: { prompt, steps: [correct order strings] }
  $$('[data-order]').forEach((box, idx) => {
    let data;
    try { data = JSON.parse(box.dataset.order); } catch (e) { return; }
    if (!data || !data.steps || data.steps.length < 2) return;
    const key = 'ord-' + P + '-' + idx;
    const correct = data.steps;
    let pool = correct.map((t, i) => ({ t, i }));
    // deterministic shuffle so it's never already solved
    pool.sort((a, b) => ((a.i * 7 + 3) % pool.length) - ((b.i * 7 + 3) % pool.length));
    if (pool.every((x, i) => x.i === i)) pool.reverse();
    let picked = [], status = '';
    box.classList.add('gm-order');
    const render = () => {
      const left = pool.filter(x => !picked.includes(x.i));
      box.innerHTML =
        `<div class="gm-head"><b>🧩 Build-the-Flow Challenge (Click steps in order!)</b><span class="pill pill-easy">+6 XP</span></div>` +
        `<p class="mut" style="margin:.2em 0 .6em">${esc(data.prompt || 'Tap the cards below in the correct order:')}</p>` +
        `<div class="gm-ord-slots">${correct.map((_, s) => {
          const id = picked[s];
          const item = id === undefined ? null : correct[id];
          const wrong = status === 'bad' && id !== s;
          const ok = status === 'ok' || (status === 'bad' && id === s);
          return `<div class="gm-ord-slot ${item ? 'filled' : ''} ${ok ? 'ok' : ''} ${wrong ? 'no' : ''}"><span>${s + 1}</span>${item ? esc(item) : '<em class="mut">Pick step ' + (s + 1) + '…</em>'}</div>`;
        }).join('')}</div>` +
        `<div class="gm-ord-pool">${left.map(x => `<button type="button" data-oi="${x.i}">${esc(x.t)}</button>`).join('')}</div>` +
        `<div class="svg-lab-ctl" style="justify-content:flex-start;margin-top:.6em">` +
        `<button type="button" data-oa="undo" ${!picked.length ? 'disabled' : ''}>↩ Undo</button>` +
        `<button type="button" data-oa="reset">↺ Reset</button>` +
        (picked.length === correct.length && status !== 'ok' ? `<button type="button" data-oa="check" class="on">✓ Check Order</button>` : '') +
        `</div>` +
        (status === 'ok' ? `<div class="gm-note ok">✅ <b>Nailed it!</b> You built the flow from memory!</div>` :
         status === 'bad' ? `<div class="gm-note bad">❌ Almost! Green slots are right — undo or reset and try the red ones again.</div>` : '');
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-oi]');
      if (b) {
        status = '';
        picked.push(+b.dataset.oi);
        if (picked.length === correct.length) {
          if (picked.every((id, s) => id === s)) { status = 'ok'; ML.award(key, 6, 'Flow built!'); }
          else status = 'bad';
        }
        render();
        return;
      }
      const a = e.target.dataset.oa;
      if (a === 'undo') { status = ''; picked.pop(); render(); }
      if (a === 'reset') { status = ''; picked = []; render(); }
      if (a === 'check') {
        if (picked.every((id, s) => id === s)) { status = 'ok'; ML.award(key, 6, 'Flow built!'); }
        else status = 'bad';
        render();
      }
    });
    render();
  });

  // 5. Gamified DSA Quest Card ([data-quest])
  // data-diff, data-xp, data-pat, data-pat-slug, data-title
  $$('[data-quest]').forEach(box => {
    const diff = box.dataset.diff || 'Easy';
    const xp = +(box.dataset.xp || 15);
    const pat = box.dataset.pat || 'Pattern';
    const slug = box.dataset.patSlug || '';
    const title = box.dataset.title || 'Daily DSA Quest';
    const arenaHref = box.dataset.arena || (`../../dsa/#${slug}`);
    const qKey = 'quest-' + P;
    const tasks = [
      'Read the Plain-English Topic Guide',
      'Click through the Dry-Run Variable Tracer',
      'Attempt the problem (use hints only if stuck)',
      'Run the Python tests & pass all checks',
      'Explain the idea out loud in 1 sentence'
    ];
    const saved = S.quests[qKey] || {};
    const diffCls = /warm/i.test(diff) ? 'pill-warm' : /easy-med/i.test(diff) ? 'pill-med' : /med/i.test(diff) ? 'pill-med' : 'pill-easy';
    box.classList.add('gm-quest');
    const render = () => {
      const doneN = tasks.filter((_, i) => saved[i]).length;
      const pct = Math.round((doneN / tasks.length) * 100);
      box.innerHTML =
        `<div class="gm-quest-top">` +
        `<div><span class="gm-quest-tag">⚔️ DSA QUEST</span><h3>${esc(title)}</h3></div>` +
        `<div class="tuf-meta" style="margin:0">` +
        `<span class="pill ${diffCls}">${esc(diff)}</span>` +
        `<span class="pill pill-pat">${esc(pat)}</span>` +
        `<span class="pill pill-xp">+${xp} XP</span>` +
        `</div></div>` +
        `<div class="gm-quest-bar"><div><i style="width:${pct}%"></i></div><span>${doneN}/${tasks.length} steps · ${pct}%</span></div>` +
        `<div class="gm-quest-list">${tasks.map((t, i) =>
          `<label class="gm-q-item ${saved[i] ? 'done' : ''}"><input type="checkbox" data-qi="${i}" ${saved[i] ? 'checked' : ''}><span>${esc(t)}</span></label>`
        ).join('')}</div>` +
        `<div class="gm-quest-foot">` +
        `<a class="gm-arena-link" href="${arenaHref}">🎯 Practice 12 Easy–Med ${esc(pat)} Questions →</a>` +
        `${doneN === tasks.length ? '<span class="pill pill-easy">✅ Quest Mastered!</span>' : ''}` +
        `</div>`;
    };
    box.addEventListener('change', e => {
      const qi = e.target.dataset.qi;
      if (qi === undefined) return;
      saved[qi] = e.target.checked ? 1 : 0;
      S.quests[qKey] = saved;
      save();
      if (tasks.every((_, i) => saved[i])) {
        ML.award(qKey, xp, `Quest mastered: ${title}!`);
        if ((S.hintsUsed[P + '-0'] || 0) === 0) ML.award('nohint-' + P, 5, 'Zero-Hint Bonus!');
      } else {
        checkBadges();
        renderHud();
      }
      render();
    });
    render();
  });

  // 6. Code comparison tabs ([data-code-tabs])
  $$('[data-code-tabs]').forEach(wrap => {
    const panels = $$('[data-ct-panel]', wrap);
    if (!panels.length) return;
    const bar = el('<div class="gm-ctabs">' + panels.map((p, i) =>
      `<button type="button" data-ci="${i}" class="${i === 0 ? 'on' : ''}">${esc(p.dataset.ctPanel)}</button>`
    ).join('') + '</div>');
    wrap.prepend(bar);
    panels.forEach((p, i) => { p.hidden = i !== 0; });
    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-ci]');
      if (!b) return;
      const idx = +b.dataset.ci;
      $$('button', bar).forEach((x, j) => x.classList.toggle('on', j === idx));
      panels.forEach((p, j) => { p.hidden = j !== idx; });
    });
  });

  // Initial HUD upgrade
  renderHud();
})();
