'use strict';

/* Static Nemawashi interface preview. No network, no libraries, fictional people only. */
(function () {
  const people = [
    { id: 'aiko', name: { en: 'Aiko Mori', ja: '森 愛子' }, city: { en: 'Tokyo', ja: '東京' }, company: { en: 'Mori Atelier', ja: 'モリ・アトリエ' }, role: { en: 'Design Director', ja: 'デザインディレクター' } },
    { id: 'kenji', name: { en: 'Kenji Sato', ja: '佐藤 健司' }, city: { en: 'Tokyo', ja: '東京' }, company: { en: 'Mori Atelier', ja: 'モリ・アトリエ' }, role: { en: 'Producer', ja: 'プロデューサー' } },
    { id: 'naomi', name: { en: 'Naomi Iwasaki', ja: '岩崎 直美' }, city: { en: 'Tokyo', ja: '東京' }, company: { en: 'Kiri Press', ja: 'キリ書房' }, role: { en: 'Editor', ja: '編集者' } },
    { id: 'helena', name: { en: 'Helena Cho', ja: 'ヘレナ・チョウ' }, city: { en: 'San Francisco', ja: 'サンフランシスコ' }, company: { en: 'Northline', ja: 'ノースライン' }, role: { en: 'Partner', ja: 'パートナー' } },
    { id: 'marcus', name: { en: 'Marcus Hale', ja: 'マーカス・ヘイル' }, city: { en: 'San Francisco', ja: 'サンフランシスコ' }, company: { en: 'Northline', ja: 'ノースライン' }, role: { en: 'Research Lead', ja: 'リサーチリード' } },
    { id: 'eliot', name: { en: 'Eliot Voss', ja: 'エリオット・ヴォス' }, city: { en: 'San Francisco', ja: 'サンフランシスコ' }, company: { en: 'Fieldnote', ja: 'フィールドノート' }, role: { en: 'Founder', ja: '代表' } },
    { id: 'minseo', name: { en: 'Minseo Park', ja: 'パク・ミンソ' }, city: { en: 'Seoul', ja: 'ソウル' }, company: { en: 'Han River', ja: 'ハンリバー' }, role: { en: 'Editor in Chief', ja: '編集長' } },
    { id: 'junwoo', name: { en: 'Junwoo Lee', ja: 'イ・ジュンウ' }, city: { en: 'Seoul', ja: 'ソウル' }, company: { en: 'Han River', ja: 'ハンリバー' }, role: { en: 'Strategist', ja: 'ストラテジスト' } }
  ];

  const order = ['aiko', 'kenji', 'naomi', 'minseo', 'junwoo', 'eliot', 'helena', 'marcus'];

  const links = [
    { a: 'aiko', b: 'kenji', kind: 'company' },
    { a: 'helena', b: 'marcus', kind: 'company' },
    { a: 'minseo', b: 'junwoo', kind: 'company' },
    { a: 'aiko', b: 'helena', kind: 'day' },
    { a: 'aiko', b: 'minseo', kind: 'day' },
    { a: 'kenji', b: 'marcus', kind: 'day' },
    { a: 'naomi', b: 'minseo', kind: 'day' },
    { a: 'naomi', b: 'helena', kind: 'day' },
    { a: 'eliot', b: 'marcus', kind: 'day' },
    { a: 'eliot', b: 'junwoo', kind: 'day' }
  ];

  const readings = {
    aiko: { en: 'With Kenji Sato at Mori Atelier. Met Helena Cho and Minseo Park the same day.', ja: 'モリ・アトリエで佐藤健司さんとご一緒です。ヘレナ・チョウさん、パク・ミンソさんとは、同じ日にお会いになっています。' },
    kenji: { en: 'With Aiko Mori at Mori Atelier. Met Marcus Hale the same day.', ja: 'モリ・アトリエで森愛子さんとご一緒です。マーカス・ヘイルさんとは、同じ日にお会いになっています。' },
    naomi: { en: 'At Kiri Press. Met Minseo Park and Helena Cho the same day.', ja: 'キリ書房にて。パク・ミンソさん、ヘレナ・チョウさんとは、同じ日にお会いになっています。' },
    helena: { en: 'With Marcus Hale at Northline. Met Aiko Mori and Naomi Iwasaki the same day.', ja: 'ノースラインでマーカス・ヘイルさんとご一緒です。森愛子さん、岩崎直美さんとは、同じ日にお会いになっています。' },
    marcus: { en: 'With Helena Cho at Northline. Met Kenji Sato and Eliot Voss the same day.', ja: 'ノースラインでヘレナ・チョウさんとご一緒です。佐藤健司さん、エリオット・ヴォスさんとは、同じ日にお会いになっています。' },
    eliot: { en: 'At Fieldnote. Met Marcus Hale and Junwoo Lee the same day.', ja: 'フィールドノートにて。マーカス・ヘイルさん、イ・ジュンウさんとは、同じ日にお会いになっています。' },
    minseo: { en: 'With Junwoo Lee at Han River. Met Aiko Mori and Naomi Iwasaki the same day.', ja: 'ハンリバーでイ・ジュンウさんとご一緒です。森愛子さん、岩崎直美さんとは、同じ日にお会いになっています。' },
    junwoo: { en: 'With Minseo Park at Han River. Met Eliot Voss the same day.', ja: 'ハンリバーでパク・ミンソさんとご一緒です。エリオット・ヴォスさんとは、同じ日にお会いになっています。' }
  };

  const summaries = {
    aiko: { en: 'Holds the studio’s visual line, and the quiet center of this circle.', ja: 'アトリエの視覚の軸を担い、この輪の静かな中心にいます。' },
    kenji: { en: 'Produces the studio’s work, and keeps the room between Aiko and the people they meet.', ja: 'アトリエの仕事を進め、森愛子さんと出会う人たちの間を整えています。' },
    naomi: { en: 'Edits at Kiri Press. Met Minseo Park and Helena Cho the same day.', ja: 'キリ書房で編集を担当しています。パク・ミンソさん、ヘレナ・チョウさんとは、同じ日にお会いになっています。' },
    helena: { en: 'Partner at Northline. Met Aiko Mori and Naomi Iwasaki the same day.', ja: 'ノースラインのパートナーです。森愛子さん、岩崎直美さんとは、同じ日にお会いになっています。' },
    marcus: { en: 'Leads research at Northline. Met Kenji Sato and Eliot Voss the same day.', ja: 'ノースラインでリサーチを率いています。佐藤健司さん、エリオット・ヴォスさんとは、同じ日にお会いになっています。' },
    eliot: { en: 'Founded Fieldnote. Met Marcus Hale and Junwoo Lee the same day.', ja: 'フィールドノートの代表です。マーカス・ヘイルさん、イ・ジュンウさんとは、同じ日にお会いになっています。' },
    minseo: { en: 'Edits Han River. Met Aiko Mori and Naomi Iwasaki the same day.', ja: 'ハンリバーの編集を率いています。森愛子さん、岩崎直美さんとは、同じ日にお会いになっています。' },
    junwoo: { en: 'Strategy at Han River. Met Eliot Voss the same day.', ja: 'ハンリバーで戦略を担っています。エリオット・ヴォスさんとは、同じ日にお会いになっています。' }
  };

  const naomiNext = {
    summary: { en: 'Now with Mori Atelier. Met Minseo Park and Helena Cho the same day.', ja: 'いまはモリ・アトリエに所属しています。パク・ミンソさん、ヘレナ・チョウさんとは、同じ日にお会いになっています。' },
    company: { en: 'Mori Atelier', ja: 'モリ・アトリエ' }
  };

  const incoming = [
    { name: { en: 'Ren Okada', ja: '岡田 蓮' }, company: { en: 'Lantern Desk', ja: 'ランタン・デスク' }, city: { en: 'Tokyo', ja: '東京' } },
    { name: { en: 'Clara Nguyen', ja: 'クララ・グエン' }, company: { en: 'Northline', ja: 'ノースライン' }, city: { en: 'San Francisco', ja: 'サンフランシスコ' } },
    { name: { en: 'Soyeon Kim', ja: 'キム・ソヨン' }, company: { en: 'Han River', ja: 'ハンリバー' }, city: { en: 'Seoul', ja: 'ソウル' } }
  ];

  const ui = {
    scenes: { en: 'Scenes', ja: '画面' },
    lang: { en: 'Language', ja: '言語' },
    network: { en: 'Network', ja: 'ネットワーク' },
    wiki: { en: 'Wiki', ja: 'ウィキ' },
    sync: { en: 'Sync', ja: '同期' },
    company: { en: 'Same company', ja: '同じ所属' },
    sameDay: { en: 'Same day', ja: '同じ日' },
    proposal: { en: 'Proposal', ja: '提案' },
    proposalBody: { en: 'Naomi Iwasaki’s company now reads Mori Atelier, not Kiri Press.', ja: '岩崎直美さんの所属は、キリ書房からモリ・アトリエになったようです。' },
    applied: { en: 'Applied on your page. Nothing was sent.', ja: 'お手元のページに反映しました。外部へは出していません。' },
    skipped: { en: 'Left as it was. The draft was not applied.', ja: 'このままにしました。下書きは反映していません。' },
    principle: { en: 'What it writes stays a draft until you confirm it, and nothing goes out without your approval.', ja: '書いたものは、ご確認いただくまで下書きのままです。ご承認なしに、外へ出ることはありません。' },
    apply: { en: 'Apply', ja: '反映する' },
    skip: { en: 'Skip', ja: '見送る' },
    reset: { en: 'Reset', ja: 'やり直す' },
    people: { en: 'People', ja: '人物' },
    role: { en: 'Role', ja: '役職' },
    companyField: { en: 'Company', ja: '所属' },
    city: { en: 'City', ja: '都市' },
    file: { en: 'File noticed', ja: 'ファイルを検知' },
    fileBody: { en: 'Introductions · 4 cards', ja: '紹介フォルダ · 名刺 4 枚' },
    synced: { en: 'Synced', ja: '同期しました' },
    syncedBody: { en: 'A proposal is ready in the wiki.', ja: 'ウィキに、確認のための提案を用意しました。' },
    hold: { en: 'Nothing goes out. The wiki holds a draft until you apply it.', ja: '外部へは出ていません。ウィキの下書きは、反映するまでそのままです。' },
    fresh: { en: 'New', ja: '新規' },
    updated: { en: 'Updated', ja: '更新' },
    review: { en: 'Needs review', ja: '確認待ち' },
    unchanged: { en: 'Unchanged', ja: '変更なし' },
    previous: { en: 'Previous', ja: '以前' },
    now: { en: 'Now', ja: '現在' },
    filed: { en: 'Synced', ja: '同期済み' },
    newCards: { en: 'New', ja: '新規' },
    syncBtn: { en: 'Sync 4 updates', ja: '4件を同期する' },
    reviewBtn: { en: 'Review in Wiki', ja: 'ウィキで確認する' },
    replay: { en: 'Show the detection again', ja: '検知をもう一度見る' },
    folder: { en: 'Introductions', ja: '紹介' },
    diffLead: { en: 'Naomi Iwasaki · Company', ja: '岩崎 直美 · 所属' }
  };

  const byId = Object.fromEntries(people.map((p) => [p.id, p]));

  function linkOf(a, b) {
    return links.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a)) || null;
  }

  function layout(centerId) {
    const others = order.filter((id) => id !== centerId);
    const pos = {};
    pos[centerId] = { x: 50, y: 46 };
    others.forEach((id, i) => {
      const linked = !!linkOf(centerId, id);
      const r = linked ? 24 : 36;
      const a = (-90 + (360 / others.length) * i) * Math.PI / 180;
      pos[id] = {
        x: 50 + Math.cos(a) * r * 1.08,
        y: 46 + Math.sin(a) * r * 0.82
      };
    });
    return pos;
  }

  function el(tag, props, kids) {
    const node = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v == null || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else node.setAttribute(k, v === true ? '' : String(v));
      }
    }
    if (kids) for (const kid of [].concat(kids)) if (kid != null) node.append(kid);
    return node;
  }

  function mark() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'nw-mark');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = '<path d="M4 4v16M4 4L20 20M20 4v16" stroke-width="1.2"/>'
      + '<circle cx="4" cy="4" r="1.45"/><circle cx="4" cy="20" r="1.45"/>'
      + '<circle cx="20" cy="4" r="1.45"/><circle class="is-accent" cx="20" cy="20" r="1.45"/>';
    return svg;
  }

  function mount(root) {
    let lang = String(navigator.language || 'en').toLowerCase().startsWith('ja') ? 'ja' : 'en';
    const state = { scene: 'network', center: 'aiko', wiki: 'naomi', proposal: 'open', synced: false };
    let dead = false;
    let frame = 0;
    let nodes = {};
    let wires = null;
    let currentPos = null;
    let stage = null;
    const tx = (row) => (row && (row[lang] || row.en)) || '';

    function chrome() {
      const tabs = el('div', { class: 'nw-tabs', role: 'tablist' });
      [['network', '01'], ['wiki', '02'], ['sync', '03']].forEach(([id, num]) => {
        tabs.append(el('button', { type: 'button', role: 'tab', id: 'nw-tab-' + id, 'data-scene-tab': id }, [
          el('span', { class: 't-label', text: num }),
          el('span', { class: 't-small', 'data-copy': id })
        ]));
      });
      const langSwitch = el('div', { class: 'nw-lang', role: 'group' }, [
        el('button', { type: 'button', class: 't-small', 'data-lang': 'en', text: 'EN' }),
        el('span', { class: 'nw-lang-rule t-small', 'aria-hidden': 'true', text: '|' }),
        el('button', { type: 'button', class: 't-small', 'data-lang': 'ja', lang: 'ja', text: '日本語' })
      ]);
      const bar = el('div', { class: 'nw-top' }, [
        el('div', { class: 'nw-brand' }, [
          mark(),
          el('span', { class: 'nw-brand-name' }, [
            el('span', { class: 't-label', text: 'Nemawashi' }),
            el('span', { class: 't-small', lang: 'ja', text: '根回し' })
          ])
        ]),
        tabs,
        langSwitch
      ]);
      return bar;
    }

    function paintChrome() {
      root.lang = lang === 'ja' ? 'ja' : 'en';
      const tabs = root.querySelector('.nw-tabs');
      if (tabs) tabs.setAttribute('aria-label', tx(ui.scenes));
      const group = root.querySelector('.nw-lang');
      if (group) group.setAttribute('aria-label', tx(ui.lang));
      root.querySelectorAll('[data-copy]').forEach((node) => {
        node.textContent = tx(ui[node.getAttribute('data-copy')]);
      });
      root.querySelectorAll('[data-scene-tab]').forEach((btn) => {
        const on = btn.getAttribute('data-scene-tab') === state.scene;
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.tabIndex = on ? 0 : -1;
        if (on && stage) stage.setAttribute('aria-labelledby', btn.id);
      });
      root.querySelectorAll('[data-lang]').forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
      });
    }

    function personBits(id) {
      const p = byId[id];
      const company = id === 'naomi' && state.proposal === 'applied' ? tx(naomiNext.company) : tx(p.company);
      const summary = id === 'naomi' && state.proposal === 'applied' ? tx(naomiNext.summary) : tx(summaries[id]);
      return { p, company, summary };
    }

    function draw(pos) {
      currentPos = pos;
      for (const id of Object.keys(nodes)) {
        const node = nodes[id];
        const at = pos[id];
        if (!at) continue;
        node.style.left = at.x + '%';
        node.style.top = at.y + '%';
        const rel = linkOf(state.center, id);
        node.classList.toggle('is-on', id === state.center);
        node.classList.toggle('is-linked', !!rel);
        node.classList.toggle('is-dim', id !== state.center && !rel);
        if (id === state.center) node.setAttribute('aria-current', 'true');
        else node.removeAttribute('aria-current');
      }
      if (!wires) return;
      const egoLinks = links.filter((l) => l.a === state.center || l.b === state.center);
      const lines = wires.querySelectorAll('line');
      egoLinks.forEach((l, i) => {
        const line = lines[i];
        if (!line) return;
        const other = l.a === state.center ? l.b : l.a;
        const A = pos[state.center];
        const B = pos[other];
        line.setAttribute('x1', A.x);
        line.setAttribute('y1', A.y);
        line.setAttribute('x2', B.x);
        line.setAttribute('y2', B.y);
        line.setAttribute('class', l.kind === 'company' ? 'is-company' : 'is-day');
      });
    }

    function noteFor(id) {
      if (id === 'naomi' && state.proposal === 'applied') return tx(naomiNext.summary);
      return tx(readings[id]);
    }

    function moveTo(id, animate) {
      if (!nodes[id] || dead || id === state.center) return;
      const from = currentPos || layout(state.center);
      state.center = id;
      const target = layout(id);
      const who = stage.querySelector('[data-who]');
      const note = stage.querySelector('[data-note]');
      const p = byId[id];
      if (who) who.textContent = tx(p.name) + ' · ' + tx(p.city);
      if (note) note.textContent = noteFor(id);
      cancelAnimationFrame(frame);
      ensureLines();
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!animate || reduce) {
        draw(target);
        return;
      }
      draw(from);
      const t0 = performance.now();
      const step = (now) => {
        if (dead) return;
        const u = Math.min(1, (now - t0) / 460);
        const e = 1 - Math.pow(1 - u, 3);
        const mid = {};
        for (const key of Object.keys(target)) {
          const a = from[key] || target[key];
          mid[key] = { x: a.x + (target[key].x - a.x) * e, y: a.y + (target[key].y - a.y) * e };
        }
        draw(mid);
        if (u < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }

    function ensureLines() {
      if (!wires) return;
      wires.replaceChildren();
      links.filter((l) => l.a === state.center || l.b === state.center).forEach(() => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('fill', 'none');
        wires.appendChild(line);
      });
    }

    function renderNetwork() {
      cancelAnimationFrame(frame);
      const pos = layout(state.center);
      currentPos = pos;
      nodes = {};
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'nw-wires');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      wires = svg;
      const layer = el('div', { class: 'nw-nodes' });
      for (const id of order) {
        const p = byId[id];
        const btn = el('button', {
          type: 'button',
          class: 'nw-person',
          'data-pid': id,
          'aria-label': tx(p.name) + ', ' + tx(p.city)
        }, [
          el('span', { class: 'nw-dot', 'aria-hidden': 'true' }),
          el('span', { class: 't-small nw-person-name', text: tx(p.name) }),
          el('span', { class: 't-label nw-person-meta', text: tx(p.city) })
        ]);
        nodes[id] = btn;
        layer.append(btn);
      }
      const p = byId[state.center];
      const foot = el('div', { class: 'nw-foot' }, [
        el('p', { class: 'nw-keyline' }, [
          el('span', { class: 'nw-swatch', 'aria-hidden': 'true' }),
          el('span', { class: 't-label', text: tx(ui.company) }),
          el('span', { class: 'nw-swatch is-day', 'aria-hidden': 'true' }),
          el('span', { class: 't-label', text: tx(ui.sameDay) })
        ]),
        el('p', { class: 't-label nw-who', 'data-who': true, text: tx(p.name) + ' · ' + tx(p.city) }),
        el('p', { class: 't-small nw-note', 'data-note': true, 'aria-live': 'polite', text: noteFor(state.center) })
      ]);
      const wrap = el('div', { class: 'nw-network' }, [
        el('div', { class: 'nw-graph' }, [svg, layer]),
        foot
      ]);
      ensureLines();
      draw(pos);
      return wrap;
    }

    function renderWiki() {
      const bits = personBits(state.wiki);
      const open = state.proposal === 'open';
      const status = state.proposal === 'applied' ? tx(ui.applied) : state.proposal === 'skipped' ? tx(ui.skipped) : tx(ui.proposalBody);
      const actions = [el('button', { type: 'button', class: 'nw-quiet t-small', 'data-act': 'reset', text: tx(ui.reset) })];
      if (open) {
        actions.unshift(
          el('button', { type: 'button', class: 'nw-primary t-small', 'data-act': 'apply', text: tx(ui.apply) }),
          el('button', { type: 'button', class: 'nw-quiet t-small', 'data-act': 'skip', text: tx(ui.skip) })
        );
      }
      const list = el('div', { class: 'nw-plist' });
      for (const id of order) {
        const item = byId[id];
        list.append(el('button', {
          type: 'button',
          'data-wiki': id,
          'aria-current': id === state.wiki ? 'true' : 'false'
        }, [
          el('span', { class: 't-small', text: tx(item.name) }),
          el('span', { class: 't-label', text: tx(item.city) })
        ]));
      }
      const companyNew = state.wiki === 'naomi' && state.proposal === 'applied';
      return el('div', { class: 'nw-wiki' }, [
        el('div', { class: 'nw-proposal' + (open ? '' : ' is-done') }, [
          el('p', { class: 't-label nw-kicker', text: tx(ui.proposal) }),
          el('p', { class: 't-small', 'aria-live': 'polite', text: status }),
          el('div', { class: 'nw-actions' }, actions),
          el('p', { class: 't-small nw-principle', text: tx(ui.principle) })
        ]),
        el('div', { class: 'nw-columns' }, [
          el('nav', { 'aria-label': tx(ui.people) }, [list]),
          el('article', { class: 'nw-card', 'aria-labelledby': 'nw-wiki-name' }, [
            el('h3', { class: 't-heading', id: 'nw-wiki-name', text: tx(bits.p.name) }),
            el('dl', { class: 'nw-facts' }, [
              el('div', {}, [el('dt', { class: 't-label', text: tx(ui.role) }), el('dd', { class: 't-body', text: tx(bits.p.role) })]),
              el('div', {}, [el('dt', { class: 't-label', text: tx(ui.companyField) }), el('dd', { class: 't-body' + (companyNew ? ' is-new' : ''), text: bits.company })]),
              el('div', {}, [el('dt', { class: 't-label', text: tx(ui.city) }), el('dd', { class: 't-body', text: tx(bits.p.city) })])
            ]),
            el('p', { class: 't-small', text: bits.summary })
          ])
        ])
      ]);
    }

    function counts() {
      if (!state.synced) return { fresh: 3, updated: 1, review: 0, same: 24 };
      return { fresh: 0, updated: 0, review: 1, same: 27 };
    }

    function renderSync() {
      const c = counts();
      const counter = (key, n) => el('li', {}, [
        el('span', { class: 't-label', text: tx(ui[key]) }),
        el('span', { class: 't-heading', text: String(n) })
      ]);
      const actions = state.synced
        ? [
          el('button', { type: 'button', class: 'nw-primary t-small', 'data-act': 'wiki', text: tx(ui.reviewBtn) }),
          el('button', { type: 'button', class: 'nw-quiet t-small', 'data-act': 'replay', text: tx(ui.replay) })
        ]
        : [el('button', { type: 'button', class: 'nw-primary t-small', 'data-act': 'sync', text: tx(ui.syncBtn) })];
      const cards = el('ul', { class: 'nw-new' });
      incoming.forEach((card) => {
        cards.append(el('li', {}, [
          el('span', { class: 't-label', text: tx(ui.newCards) }),
          el('span', { class: 't-small', text: tx(card.name) + ' · ' + tx(card.company) + ' · ' + tx(card.city) })
        ]));
      });
      return el('div', { class: 'nw-sync' + (state.synced ? ' is-synced' : '') }, [
        el('div', { class: 'nw-mac' }, [
          el('div', { class: 'nw-menu', 'aria-hidden': 'true' }, [
            mark(),
            el('span', { class: 't-label', text: 'Nemawashi' }),
            el('span', { class: 't-label nw-menu-end', text: tx(ui.folder) })
          ]),
          el('div', { class: 'nw-notice', role: 'status' }, [
            el('p', { class: 't-label', text: state.synced ? tx(ui.synced) : tx(ui.file) }),
            el('p', { class: 't-small', text: state.synced ? tx(ui.syncedBody) : tx(ui.fileBody) })
          ])
        ]),
        el('ul', { class: 'nw-counts' }, [
          counter('fresh', c.fresh),
          counter('updated', c.updated),
          counter('review', c.review),
          counter('unchanged', c.same)
        ]),
        el('div', { class: 'nw-diff' + (state.synced ? ' is-synced' : '') }, [
          el('p', { class: 't-label', text: tx(ui.diffLead) + (state.synced ? ' · ' + tx(ui.filed) : '') }),
          el('div', { class: 'nw-diff-pair' }, [
            el('span', { class: 't-label', text: tx(ui.previous) }),
            el('span', { class: 't-subhead nw-prev', text: tx(byId.naomi.company) }),
            el('span', { class: 't-subhead', 'aria-hidden': 'true', text: '→' }),
            el('span', { class: 't-label', text: tx(ui.now) }),
            el('span', { class: 't-subhead nw-next', text: tx(naomiNext.company) })
          ])
        ]),
        el('div', { class: 'nw-actions' }, actions),
        state.synced ? el('p', { class: 't-small nw-hold', text: tx(ui.hold) }) : null,
        cards
      ]);
    }

    function renderStage() {
      if (!stage || dead) return;
      cancelAnimationFrame(frame);
      wires = null;
      nodes = {};
      const view = state.scene === 'wiki' ? renderWiki() : state.scene === 'sync' ? renderSync() : renderNetwork();
      stage.replaceChildren(view);
      paintChrome();
    }

    function focusSel(sel) {
      const node = root.querySelector(sel);
      if (node) node.focus();
    }

    function onClick(e) {
      const tab = e.target.closest('[data-scene-tab]');
      if (tab && root.contains(tab)) {
        state.scene = tab.getAttribute('data-scene-tab');
        renderStage();
        return;
      }
      const langBtn = e.target.closest('[data-lang]');
      if (langBtn && root.contains(langBtn)) {
        lang = langBtn.getAttribute('data-lang') === 'ja' ? 'ja' : 'en';
        renderStage();
        focusSel('[data-lang="' + lang + '"]');
        return;
      }
      const person = e.target.closest('[data-pid]');
      if (person && root.contains(person)) {
        moveTo(person.getAttribute('data-pid'), true);
        return;
      }
      const wiki = e.target.closest('[data-wiki]');
      if (wiki && root.contains(wiki)) {
        state.wiki = wiki.getAttribute('data-wiki');
        renderStage();
        focusSel('[data-wiki="' + state.wiki + '"]');
        return;
      }
      const act = e.target.closest('[data-act]');
      if (!act || !root.contains(act)) return;
      const name = act.getAttribute('data-act');
      if (name === 'apply') { state.proposal = 'applied'; state.wiki = 'naomi'; }
      else if (name === 'skip') state.proposal = 'skipped';
      else if (name === 'reset') state.proposal = 'open';
      else if (name === 'sync') state.synced = true;
      else if (name === 'replay') state.synced = false;
      else if (name === 'wiki') { state.scene = 'wiki'; state.wiki = 'naomi'; }
      renderStage();
      if (name === 'apply' || name === 'skip') focusSel('[data-act="reset"]');
      else if (name === 'reset') focusSel('[data-act="apply"]');
      else if (name === 'sync') focusSel('[data-act="wiki"]');
      else if (name === 'replay') focusSel('[data-act="sync"]');
      else if (name === 'wiki') focusSel('[data-act="apply"]');
    }

    function onKey(e) {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
      if (!e.target.closest('.nw-tabs')) return;
      const tabs = [...root.querySelectorAll('[data-scene-tab]')];
      let i = tabs.indexOf(e.target.closest('[data-scene-tab]'));
      if (i < 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Home') i = 0;
      else if (e.key === 'End') i = tabs.length - 1;
      else i = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[i].click();
      tabs[i].focus();
    }

    stage = el('div', { class: 'nw-stage', role: 'tabpanel', tabindex: '-1' });
    root.replaceChildren(chrome(), stage);
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    renderStage();

    return {
      destroy() {
        dead = true;
        cancelAnimationFrame(frame);
        root.removeEventListener('click', onClick);
        root.removeEventListener('keydown', onKey);
      }
    };
  }

  window.NemawashiPreview = { mount: mount };
})();
