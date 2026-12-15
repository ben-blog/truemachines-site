'use strict';

/* Stewart, "How it works". One fictional change walks the three zones, then the assessment of where Stewart sits. */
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
  function ext(href, text) { const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = text; return a; }
  function para(cls, parts) { const p = el('p', cls); parts.forEach((part) => p.append(part)); return p; }
  function block(label, title) { const s = el('section', 'sw-block'); s.append(el('p', 't-label', label)); if (title) s.append(el('h3', 't-subhead', title)); return s; }
  function item(n, title, text) { const li = el('li'); li.append(el('span', 't-label', n), el('div')); const d = li.lastChild; d.append(el('p', 't-small sw-strong', title)); if (text) d.append(el('p', 't-small', text)); return li; }

  const SRC = {
    cognition: 'https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/',
    factory: 'https://www.reuters.com/business/ai-coding-agent-startup-factory-triples-valuation-5-billion-latest-funding-round-2026-09-15/',
    blitzy: 'https://www.businesswire.com/news/home/20260505342338/en/Blitzy-Raises-%24200-Million-at-%241.4-Billion-Valuation-to-Advance-Autonomous-Software-Development-for-the-Enterprise',
    speckit: 'https://github.com/github/spec-kit',
    kiro: 'https://kiro.dev/docs/specs/correctness/',
    tessl: 'https://sdtimes.com/ai-native-software-development/tessl-launches-software-factory-platform-to-support-ai-codings-transition-from-assistance-to-execution/',
    augment: 'https://www.harness.io/press-and-news/harness-acquires-augment-code',
    g5: 'https://g5labs.ai/press/seed-round',
    flow: 'https://techcrunch.com/2026/09/30/valor-atreides-and-sequoia-back-ai-startup-flow-engineering-at-750m-valuation/',
    nominal: 'https://techcrunch.com/2026/11/09/ai-hardware-startup-nominal-triples-valuation-to-3b-in-8-months/'
  };

  function assessment() {
    const root = el('div', 'sw-more');

    const sit = block('Where Stewart sits', 'Our assessment');
    sit.append(el('p', 't-small', 'A survey of 33 U.S. companies, as of 11 December 2026. The names below are the ones we placed. Positions are relative, from five capability scores.'));
    const quad = el('ul', 'sw-quad');
    quad.setAttribute('aria-label', 'Our assessment of where companies sit');
    [
      ['Requirements, little execution', 'Early tools for product and requirements. Entalpa, Coherence, OpenSpec, Nuanced, ChatPRD.'],
      ['Partial matches', 'Requirements and some execution, none of them complete. G5 Labs, Blitzy, and Flow in hardware.'],
      ['Task plans', 'Plans for a task, not rules kept with versions and evidence. Tessl, Traycer, Scott AI, BrainGrid.'],
      ['Execution, and the investment', 'Coding agents and the tools around them. Spec Kit, Kiro, LightSprint, Potpie, Factory, Cognition.']
    ].forEach(([h, t], i) => {
      const li = el('li'); if (i === 1) li.className = 'gap';
      li.append(el('p', 't-label', h), el('p', 't-small', t));
      quad.append(li);
    });
    sit.append(quad);
    sit.append(para('t-small', [
      'Investment has piled into coding agents. ',
      ext(SRC.cognition, 'Cognition is at a $78 billion valuation, as of December 2026'),
      ', and ',
      ext(SRC.factory, 'Factory at a $5 billion valuation, as of December 2026'),
      '. Coding tools now check the spec themselves: ',
      ext(SRC.speckit, 'GitHub Spec Kit'),
      ' runs conformance checks, ',
      ext(SRC.kiro, 'AWS Kiro'),
      ' runs tests drawn from the spec, and ',
      ext(SRC.blitzy, 'Blitzy, which builds a spec from the code, is at a $1.4 billion valuation, as of December 2026'),
      '. Companies that offered specs alone have moved on: ',
      ext(SRC.tessl, 'Tessl launched a software factory in November 2026'),
      ', and ',
      ext(SRC.augment, 'Augment sold its flagship coding product to Harness'),
      '. The layer that ties strategy through operations to one source of truth is mostly empty. Stewart sits past the partial matches, and extends that layer to the rules the company operates by and to the agents that face customers.'
    ]));
    sit.append(para('t-small', [
      'In hardware, the adjacent precedent is already funded. ',
      ext(SRC.flow, 'Flow Engineering is at a $750 million valuation, as of December 2026'),
      ', and ',
      ext(SRC.nominal, 'Nominal at a $3 billion valuation, as of December 2026'),
      '. Both unify requirements, design and verification.'
    ]));
    root.append(sit);

    const g5 = block('Closest company', 'G5 Labs');
    g5.append(para('t-small', [
      'G5 Labs keeps requirements, decisions, policies and workflows in one graph, and treats that intent as the source of the code. It raised ',
      ext(SRC.g5, 'a $14 million seed round in September 2026, as of December 2026'),
      '. Stewart is closest to this. Stewart extends the source of truth to the rules the company operates by, and to the agents that face customers, not only to engineering requirements.'
    ]));
    root.append(g5);

    const diff = block('What sets it apart');
    const diffs = el('ol', 'sw-points');
    [
      ['01', 'Assets that survive a model change', 'Rules, evidence and the reasons for each decision stay, versioned, when the model underneath is swapped.'],
      ['02', 'Rules cited by version', 'Requirements point at a rule by version, and evaluation checks the work against that version.'],
      ['03', 'Direction above the tools', 'Stewart runs the flow from strategy to operations. Coding agents do the execution, and can be swapped as they improve.'],
      ['04', 'Autonomy that grows with judgment', 'Each decision is kept. The scope handed to AI widens only as that record of judgment accumulates.'],
      ['05', 'One standard in development and in the field', 'The agents that build the system and the agents that serve customers work from the same rules. What the field learns becomes the next change.']
    ].forEach(([n, t, x]) => diffs.append(item(n, t, x)));
    diff.append(diffs);
    root.append(diff);

    const q = block('Three questions');
    const qs = el('ol', 'sw-points');
    [
      ['01', 'Intent', 'How do we state what we mean so the system receives it clearly?'],
      ['02', 'Judgment', 'How do we tell that it did what we meant, and keep improving it?'],
      ['03', 'Amplification', 'How does it extend that intent in a way people can accept? A useful extension still serves the original goal, can be evidenced, and is marked as the system’s own addition.']
    ].forEach(([n, t, x]) => qs.append(item(n, t, x)));
    q.append(qs);
    root.append(q);

    const data = block('Data the agents can trust', 'Twelve conditions');
    data.append(el('p', 't-small', 'The record is for people and for agents. These conditions are present from the first draft, and checked again on every change.'));
    const cond = el('ul', 'sw-cond');
    [
      'Machine-readable structure',
      'Stable IDs, such as ID@version#anchor',
      'Read in small units, along a known path',
      'One meaning for each term; numbers live in one place',
      'Source tracing back to the original',
      'Unconfirmed items marked, and never stated as fact',
      'State and history on every record',
      'Point-in-time reproduction of an answer',
      'Freshness, and a date to review',
      'Access grades on every document',
      'A full check again whenever something changes',
      'Evaluation for each use, redone when the inputs change'
    ].forEach((t) => cond.append(el('li', 't-small', t)));
    data.append(cond);
    root.append(data);

    const grade = block('Who may see what');
    const grades = el('ul', 'sw-grades');
    ['Public', 'Internal', 'Confidential', 'Restricted'].forEach((t) => grades.append(el('li', 't-small', t)));
    grade.append(grades);
    grade.append(el('p', 't-small', 'Personal data is marked on the document, and originals that contain it stay outside Git. An answer never mixes in content above the asker’s grade.'));
    root.append(grade);

    const back = block('When something has to come back', 'Four cases');
    const cases = el('ol', 'sw-points');
    [
      ['01', 'Knowledge only', 'The system keeps its behavior. Only the written standard is corrected. Putting the standard back while the system keeps the new behavior is not allowed.'],
      ['02', 'Deployment only, the standard kept', 'The previous build returns, and people can still follow the rules. An exception records how long that lasts.'],
      ['03', 'Deployment and the standard', 'The build and the standard go back together.'],
      ['04', 'A canonical value only', 'A number, a deadline or a code was wrong. A new canonical release replaces that value. Nothing else moves.']
    ].forEach(([n, t, x]) => cases.append(item(n, t, x)));
    back.append(cases);
    back.append(el('p', 't-small', 'The rollback is run in a test environment before anyone approves it. If no approver is on hand, an emergency stop puts the previous build back and freezes further merges until the next business day, when the rollback is approved. Afterward, answers that went out during the affected period are found in the audit log, rechecked, and recorded. Work from that period is answered with the standard in effect at that time.'));
    root.append(back);
    return root;
  }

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
    cap.append(say, ctl); wrap.append(map, cap, assessment()); root.append(wrap);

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
