'use strict';

/* Stewart, "Screens": the working pages themselves, live, scaled to fit beside the text. */
(function () {
  const V = (document.currentScript.src.split('?')[1] || ''); // the page's stamp, passed on to the frame
  // the four menus, and the screen each one opens on
  const menus = [['AI-native engineering', 'definition'], ['What is Stewart', 'what'], ['Unified SoT', 'schema'], ['Runtime', 'zones']];
  // every screen: the menu it belongs to, and a line about it
  const screens = {
    definition: [0, 'The shift Stewart is built for: software made on the premise that AI does much of the work.'],
    market: [0, 'Our assessment of 33 U.S. companies, as of 11 December 2026.'],
    trends: [0, 'What that market implies for the design. Our assessment.'],
    what: [1, 'Two loops, one core. Pick a step on the right to follow it around the band.'],
    operating: [1, 'From strategy to operations and back, with the source of truth in the middle.'],
    positioning: [1, 'Where Stewart stands on the same map, and what sets it apart.'],
    schema: [2, 'Every kind of record the company keeps, and how one leads to the next.'],
    state: [2, 'How each record changes, and who may change it. Pick a State or a number to trace it.'],
    zones: [3, 'Development, field and operations at work. Choose a scenario, then press Play.']
  };
  const W = 1180, H = 660; // the size the pages are laid out at before scaling

  function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  function mount(root) {
    let at = '';
    const wrap = el('div', 'ss');
    const tabs = el('div', 'ss-tabs'); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Stewart screens');
    const btns = menus.map(([name, first]) => { const b = el('button', 't-small', name); b.type = 'button'; b.addEventListener('click', () => go(first)); tabs.append(b); return b; });
    const box = el('div', 'ss-frame');
    const frame = document.createElement('iframe');
    frame.title = 'Stewart screens'; frame.width = W; frame.height = H; frame.allow = 'fullscreen';
    const cover = el('a', 'ss-cover'); cover.setAttribute('aria-hidden', 'true'); cover.tabIndex = -1;
    box.append(frame, cover);
    const foot = el('div', 'ss-foot');
    const say = el('p', 't-small'); say.setAttribute('aria-live', 'polite');
    const full = el('a', 'tm-ghost t-small', 'Open full size →');
    foot.append(say, full);
    wrap.append(tabs, box, foot); root.append(wrap);

    function mark(id) {
      at = id;
      btns.forEach((b, k) => b.setAttribute('aria-pressed', k === screens[id][0] ? 'true' : 'false'));
      say.textContent = screens[id][1];
      full.href = cover.href = 'stewart/index.html#' + id;
    }
    function go(id) { mark(id); frame.src = 'stewart/index.html?embed&' + V + '#' + id; }
    function fit() {
      const free = wrap.clientHeight - tabs.offsetHeight - foot.offsetHeight - 32 - parseFloat(getComputedStyle(wrap).paddingTop) - parseFloat(getComputedStyle(wrap).paddingBottom);
      const inner = wrap.clientWidth - parseFloat(getComputedStyle(wrap).paddingLeft) * 2;
      const k = Math.min(inner / W, Math.max(free, 180) / H, 1);
      box.style.width = W * k + 'px'; box.style.height = H * k + 'px';
      tabs.style.width = foot.style.width = Math.max(W * k, Math.min(inner, 320)) + 'px';
      frame.style.transform = 'scale(' + k + ')';
      try { if (frame.contentWindow) frame.contentWindow.dispatchEvent(new Event('resize')); } catch (err) {}
    }
    function heard(e) {
      if (e.source !== frame.contentWindow || !e.data || !e.data.stewart) return;
      if (e.data.stewart === 'close') { btns[screens[at][0]].focus(); return; }
      const id = e.data.stewart;
      if (Object.hasOwn(screens, id) && id !== at) mark(id);
    }
    window.addEventListener('message', heard);
    const ro = new ResizeObserver(fit); ro.observe(wrap);
    go('what'); fit();
    return { destroy() { window.removeEventListener('message', heard); ro.disconnect(); wrap.remove(); } };
  }
  window.StewartScreens = { mount };
})();
