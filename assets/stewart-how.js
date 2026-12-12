'use strict';

/* Stewart, "How it works". One fictional change walks the three zones. No network, no libraries, no real company. */
(function () {
  const steps = [
    { title: 'Operations notices', text: 'Customers keep writing in just after the return window closes. Agents in operations see the pattern and propose a change.', on: ['notice'], wire: 'field-notice' },
    { title: 'A person says go', text: 'Nothing starts on its own. Someone who owns the rule reads the proposal, with the evidence behind it, and decides it is worth doing.', on: ['start'], wire: 'notice-start' },
    { title: 'Agents build it', text: 'They write down what has to be true when the change is done, then design, build and test against it.', on: ['specify', 'build'], wire: '' },
    { title: 'A person releases it', text: 'The finished change waits with its test results until a person lets it out.', on: ['release'], wire: '' },
    { title: 'The source of truth moves', text: 'The rule becomes version 2. Who decided, and why, is kept beside it, so the next decision starts from this one.', on: ['truth'], wire: 'release-truth' },
    { title: 'The field already knows', text: 'Agents facing customers work from the same rule, so the answer changes everywhere at once. What they hear next goes back to operations.', on: ['field'], wire: 'truth-field' }
  ];
  const MARK = 4; // the step where the rule changes
  const HOLD = 4600;

  function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  function mount(root) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 0, timer = 0, raf = 0, dead = false;
    const nodes = {};
    const node = (k, label, gate) => { const n = el('li', 'sw-node t-small' + (gate ? ' gate' : ''), label); nodes[k] = n; return n; };
    const zone = (cls, label, list) => { const z = el('section', 'sw-zone ' + cls); z.append(el('p', 't-label', label)); if (list) { const u = el('ul', 'sw-row'); list.forEach((x) => u.append(x)); z.append(u); } return z; };

    const wrap = el('div', 'sw');
    const map = el('div', 'sw-map');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'sw-wires'); svg.setAttribute('aria-hidden', 'true');

    const dev = zone('dev', 'Development', [node('start', 'Decide to start', true), node('specify', 'Specify'), node('build', 'Design, build, test'), node('release', 'Decide to release', true)]);
    const mid = zone('mid', 'Source of truth');
    const truth = el('div', 'sw-truth'); nodes.truth = truth;
    const rule = el('div', 'sw-rule'); const ver = el('span', 't-label'); rule.append(el('span', 't-small', 'Return window'), ver);
    const val = el('p', 't-heading');
    const dl = el('dl', 't-small'); const facts = {};
    [['by', 'Decided'], ['why', 'Why'], ['was', 'Before']].forEach(([k, l]) => { const d = el('div'); d.append(el('dt', 't-label', l)); facts[k] = el('dd'); d.append(facts[k]); dl.append(d); });
    truth.append(rule, val, dl); mid.append(truth);
    const field = zone('field', 'Field', [node('field', 'Agents answer customers')]);
    const ops = zone('ops', 'Operations', [node('notice', 'Notice and propose')]);
    map.append(svg, dev, mid, field, ops);

    const cap = el('div', 'sw-cap');
    const say = el('div', 'sw-say'); const num = el('p', 't-label'), ti = el('h3', 't-subhead'), tx = el('p', 't-small'); say.append(num, ti, tx);
    const ctl = el('div', 'sw-ctl');
    const btn = (a, label, aria) => { const x = el('button', 't-small', label); x.type = 'button'; x.dataset.a = a; if (aria) x.setAttribute('aria-label', aria); ctl.append(x); return x; };
    btn('back', '←', 'Previous step'); const play = btn('play', 'Pause'); btn('next', '→', 'Next step');
    cap.append(say, ctl); wrap.append(map, cap); root.append(wrap);

    const wires = {};
    function wire(k, d) {
      let p = wires[k];
      if (!p) { p = wires[k] = document.createElementNS('http://www.w3.org/2000/svg', 'path'); svg.append(p); }
      p.setAttribute('d', d);
    }
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('r', '4'); dot.style.display = 'none';
    function lay() {
      const m = map.getBoundingClientRect(); if (!m.width) return;
      const r = (k) => { const b = nodes[k].getBoundingClientRect(); return { l: b.left - m.left, r: b.right - m.left, t: b.top - m.top, b: b.bottom - m.top, x: (b.left + b.right) / 2 - m.left, y: (b.top + b.bottom) / 2 - m.top }; };
      const s = r('start'), e = r('release'), t = r('truth'), f = r('field'), n = r('notice');
      const ry = Math.min(t.b - 24, Math.max(t.t + 24, e.y)), fy = Math.min(t.b - 24, Math.max(t.t + 24, f.y)), gx = -18;
      wire('release-truth', `M${e.r} ${e.y}H${(e.r + t.l) / 2}V${ry}H${t.l}`);
      wire('truth-field', `M${t.r} ${fy}H${f.l}`);
      wire('field-notice', `M${f.x} ${f.b}V${n.y}H${n.r}`);
      wire('notice-start', `M${n.l} ${n.y}H${gx}V${s.y}H${s.l}`);
      svg.append(dot);
    }

    function run(k) {
      cancelAnimationFrame(raf); dot.style.display = 'none';
      const p = wires[k]; if (!p || reduced) return;
      const n = p.getTotalLength(), t0 = performance.now();
      const f = (now) => {
        if (dead) return;
        const u = Math.min(1, (now - t0) / 900), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, q = p.getPointAtLength(n * e);
        dot.setAttribute('cx', q.x); dot.setAttribute('cy', q.y); dot.style.display = u < 1 ? '' : 'none';
        if (u < 1) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    }

    function paint() {
      const s = steps[at], two = at >= MARK;
      Object.keys(nodes).forEach((k) => nodes[k].classList.toggle('on', s.on.indexOf(k) >= 0));
      nodes.start.classList.toggle('done', at > 1); nodes.release.classList.toggle('done', at > 3);
      Object.keys(wires).forEach((k) => wires[k].classList.toggle('on', k === s.wire));
      ver.textContent = two ? 'Version 2' : 'Version 1'; val.textContent = two ? '45 days' : '30 days';
      facts.by.textContent = two ? 'By the owner of the rule' : 'When the shop opened';
      facts.why.textContent = two ? 'Most were under two weeks late' : 'Common practice at the time';
      facts.was.textContent = two ? '30 days, still on record' : 'Nothing written down';
      num.textContent = String(at + 1).padStart(2, '0') + ' / ' + String(steps.length).padStart(2, '0');
      ti.textContent = s.title; tx.textContent = s.text;
      run(s.wire);
    }
    function go(i) { at = (i + steps.length) % steps.length; paint(); }
    function stop() { clearInterval(timer); timer = 0; play.textContent = 'Play'; say.setAttribute('aria-live', 'polite'); }
    function start() { clearInterval(timer); timer = setInterval(() => go(at + 1), HOLD); play.textContent = 'Pause'; say.setAttribute('aria-live', 'off'); }
    ctl.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.a === 'play') { if (timer) stop(); else { go(at + 1); start(); } return; }
      stop(); go(at + (b.dataset.a === 'next' ? 1 : -1));
    });
    wrap.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault(); stop(); go(at + (e.key === 'ArrowRight' ? 1 : -1));
    });
    const ro = new ResizeObserver(lay); ro.observe(map);
    lay(); paint(); if (reduced) stop(); else start();
    return { destroy() { dead = true; clearInterval(timer); cancelAnimationFrame(raf); ro.disconnect(); root.replaceChildren(); } };
  }
  window.StewartHow = { mount: mount };
})();
