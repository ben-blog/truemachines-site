/* Future Insight: Home, 2035. Built from future-insight-01-build/template.html by build.py --site; edit the template, not this file. */
(function () {
  (function (r) { r.classList.add('tm-pointer'); document.addEventListener('keydown', function (e) { if (e.key === 'Tab' || e.key.indexOf('Arrow') === 0) r.classList.remove('tm-pointer'); }, true); document.addEventListener('pointerdown', function () { r.classList.add('tm-pointer'); }, true); })(document.documentElement);
  var D = window.FI_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var HZ = { near: 'To 2035', far: 'Beyond 2035', deep: 'Further out' }, KEY = 'tm-fi01-v2';
  var byId = {}, axAll = [], state = {}, sigFilter = 0;
  D.nodes.concat(D.under.nodes).forEach(function (n) { byId[n.id] = n; if (n.axis) axAll.push(n.axis); });
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  var m = /[?&]y=([0-9a-z-]+)/.exec(location.search);
  if (m && m[1].length === D.axes.length) { state = {}; D.axes.forEach(function (id, i) { var c = m[1][i]; if (c !== '-') state[id] = Math.round(parseInt(c, 36) / 35 * 100); }); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function marked() { return D.axes.filter(function (id) { return state[id] != null; }).length; }
  function code() { return D.axes.map(function (id) { return state[id] == null ? '-' : Math.round(state[id] / 100 * 35).toString(36); }).join(''); }
  function area(n) { return D.areas[n - 1]; }
  function you() {
    var X = 0, Y = 0, nx = 0, ny = 0;
    axAll.forEach(function (a) { var v = state[a.id]; if (v == null) return; var s = (v - 50) / 50; if (a.cx) { X += a.cx * s; nx++; } if (a.cy) { Y += a.cy * s; ny++; } });
    X = nx ? X / nx : 0; Y = ny ? Y / ny : 0;
    var k = (X < 0 ? (Y < 0 ? 'workshop' : 'steward') : (Y < 0 ? 'subscription' : 'managed')), full = nx > 0 && ny > 0;
    return { X: X, Y: Y, nx: nx, ny: ny, n: nx + ny, sc: full ? D.scen.filter(function (s) { return s.key === k; })[0] : null,
      part: full || !(nx + ny) ? '' : nx ? (X < 0 ? 'the household holding control' : 'providers holding control') : (Y < 0 ? 'people doing the acting' : 'the home doing the acting'),
      tag: full || !(nx + ny) ? '' : nx ? (X < 0 ? 'Household side' : 'Provider side') : (Y < 0 ? 'People act' : 'Home acts') };
  }

  /* ---------- the order of screens ---------- */
  var S = [{ id: 'cover', t: 'cover', sec: 'cover', name: 'Cover' }, { id: 'frame', t: 'frame', sec: 'cover', name: 'Where this issue ends' }, { id: 'method', t: 'method', sec: 'method', name: 'Methodology' }, { id: 'contents', t: 'contents', sec: 'contents', name: 'Contents' }];
  D.areas.forEach(function (A) {
    S.push({ id: 'a' + A.n, t: 'area', a: A.n, sec: 'a' + A.n, name: 'Area ' + A.n + ' · ' + A.title });
    D.nodes.filter(function (n) { return n.area === A.n; }).forEach(function (n) { S.push({ id: n.id, t: 'ins', n: n, a: A.n, sec: 'a' + A.n, name: n.num + ' · ' + n.title }); });
  });
  S.push({ id: 'under', t: 'under', sec: 'under', name: 'Underneath · Technology and research' });
  D.under.nodes.forEach(function (n) { S.push({ id: n.id, t: 'ins', n: n, sec: 'under', name: n.num + ' · ' + n.title }); });
  S.push({ id: 'homes', t: 'homes', sec: 'homes', name: 'Four homes' });
  S.push({ id: 'homes-moments', t: 'moments', sec: 'homes', name: 'Four homes · The same moment, four ways' });
  D.scen.forEach(function (s) { S.push({ id: 'home-' + s.key, t: 'home', s: s, sec: 'homes', name: 'Four homes · ' + s.name }); S.push({ id: 'home-' + s.key + '-run', t: 'run', s: s, sec: 'homes', name: s.name + ' · How it runs in 2035' }); S.push({ id: 'home-' + s.key + '-parts', t: 'parts', s: s, sec: 'homes', name: s.name + ' · Hardware and software as one' }); S.push({ id: 'home-' + s.key + '-scene', t: 'scene', s: s, sec: 'homes', name: s.name + ' · ' + s.scene.title }); });
  S.push({ id: 'signals', t: 'signals', sec: 'signals', name: 'Signals' });
  D.quiz.forEach(function (id, k) { S.push({ id: 'find-' + (k + 1), t: 'quiz', k: k, ax: id, sec: 'find-1', name: 'Find your home · Question ' + (k + 1) + ' of ' + D.quiz.length }); });
  S.push({ id: 'you', t: 'you', sec: 'you', name: 'Your reading' });
  var at = 0, idxOf = {}; S.forEach(function (s, i) { idxOf[s.id] = i; });
  var SEC = [['cover', 'Cover'], ['method', 'Methodology'], ['contents', 'Contents']].concat(D.areas.map(function (A) { return ['a' + A.n, String(A.n)]; }), [['under', 'U'], ['homes', 'Four homes'], ['signals', 'Signals'], ['find-1', 'Find your home'], ['you', 'Your reading']]);
  $('[data-idx]').innerHTML = SEC.map(function (s) { return '<button type="button" data-go="' + s[0] + '"' + (/^a\d/.test(s[0]) ? ' title="' + esc(area(+s[0].slice(1)).title) + '"' : '') + '>' + s[1] + '</button>'; }).join('');
  $('[data-total]').textContent = D.axes.length;

  /* ---------- parts ---------- */
  function slot(cap, cls, key) { if (key && D.img[key]) return '<figure class="slot has ' + (cls || '') + '"><img src="' + D.img[key] + '" alt="' + esc(cap) + '" decoding="async"></figure>'; return '<figure class="slot ' + (cls || '') + '"><span>Image</span><figcaption>' + esc(cap) + '</figcaption></figure>'; }
  function axisHTML(a) {
    var v = state[a.id], set = v != null;
    return '<div class="ax" data-axbox="' + a.id + '" data-set="' + (set ? 1 : 0) + '" style="--p:' + (set ? v / 100 : .5) + '"><p class="ax-name">' + esc(a.name) + '</p>' +
      '<div class="worlds"><div class="w wl"><b>' + esc(a.L) + '</b><p>' + esc(a.lw) + '</p>' + toward(a, -1) + '</div><div class="w wr"><b>' + esc(a.R) + '</b><p>' + esc(a.rw) + '</p>' + toward(a, 1) + '</div></div>' + (a.cx || a.cy ? '' : '<p class="to none">This question does not decide between the four homes.</p>') +
      '<input type="range" min="0" max="100" step="1" value="' + (set ? v : 50) + '" data-ax="' + a.id + '" aria-label="' + esc(a.name + ': ' + a.L + ' to ' + a.R) + '">' +
      '<p class="ax-state"><span data-axs>' + (set ? 'Marked.' : 'Not marked. Drag to mark where you think this lands.') + '</span> <button type="button" class="link" data-clear="' + a.id + '"' + (set ? '' : ' hidden') + '>Clear</button></p></div>';
  }
  function sigLi(i) { var s = D.signals[i]; return '<li><button type="button" data-sig aria-expanded="false"><span class="d">' + esc(s.dl) + '</span><span class="t">' + esc(s.ti) + '</span><span class="s">' + esc(s.src) + '</span></button><div class="sig-x" hidden><p>' + esc(s.x) + '</p><a class="link" href="' + esc(s.u) + '" target="_blank" rel="noopener">Source ↗</a></div></li>'; }
  function nodeBtn(n) { return '<li><button type="button" data-go="' + n.id + '"><b>' + n.num + '</b><span>' + esc(n.title) + '</span><i>' + (n.axis && state[n.axis.id] != null ? 'marked' : '') + '</i></button></li>'; }
  function mini() {
    var o = '<svg class="mini" viewBox="-170 -170 340 340" role="img" aria-label="Map of the issue: six areas, three horizons">';
    [60, 96, 126, 152].forEach(function (r, i) { o += '<circle r="' + r + '" fill="none" stroke="' + (i === 3 ? 'var(--line-2)' : 'var(--line-1)') + '"/>'; });
    D.areas.forEach(function (A, k) {
      var c = -90 + k * 60, e = (c - 30) * Math.PI / 180; o += '<line x1="' + Math.cos(e) * 22 + '" y1="' + Math.sin(e) * 22 + '" x2="' + Math.cos(e) * 152 + '" y2="' + Math.sin(e) * 152 + '" stroke="var(--line-1)"/>';
      var cr = c * Math.PI / 180; o += '<a href="#a' + A.n + '"><text x="' + Math.cos(cr) * 163 + '" y="' + (Math.sin(cr) * 163 + 5) + '" text-anchor="middle" fill="' + A.hue + '" font-family="IBM Plex Mono,monospace" font-size="12">' + A.n + '</text></a>';
      ['near', 'far', 'deep'].forEach(function (kind, j) {
        var L = D.nodes.filter(function (n) { return n.area === A.n && n.kind === kind; }), r = [79, 111, 139][j];
        L.forEach(function (n, q) { var a = (c + ((q + .5) / L.length - .5) * 50) * Math.PI / 180, on = state[n.axis.id] != null; o += '<a href="#' + n.id + '"><title>' + esc(n.num + ' ' + n.title) + '</title><circle cx="' + (Math.cos(a) * r).toFixed(1) + '" cy="' + (Math.sin(a) * r).toFixed(1) + '" r="5.5" fill="' + (on ? A.hue : 'var(--bg)') + '" stroke="' + A.hue + '" stroke-width="1.5"/></a>'; });
      });
    });
    return o + '<text y="4" text-anchor="middle" fill="var(--text-4)" font-family="IBM Plex Mono,monospace" font-size="12">NOW</text></svg>';
  }

  /* ---------- hand-drawn layer ---------- */
  var view = 'clean', wallStep = -1, WINTRO = 'The whole method on one sheet, drawn with a real example from this issue. Select a step to read it.';
  try { view = localStorage.getItem(KEY + '-view') || 'clean'; } catch (e) {}
  function rnd(s) { var x = Math.sin(s * 99.13 + 7.7) * 43758.5453; return x - Math.floor(x); }
  function P(d, delay, w, o) { return '<path class="ink" pathLength="1" d="' + d + '" style="animation-delay:' + (delay || 0).toFixed(2) + 's;stroke-width:' + (w || 1.9) + (o ? ';opacity:' + o : '') + '"/>'; }
  function wob(x1, y1, x2, y2, s, k) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, a = (rnd(s) - .5) * L * .07 * (k == null ? 1 : k), j = function (q) { return (rnd(s + q) - .5) * 3; };
    return 'M' + (x1 + j(1)).toFixed(1) + ' ' + (y1 + j(2)).toFixed(1) + ' Q' + ((x1 + x2) / 2 + nx * a).toFixed(1) + ' ' + ((y1 + y2) / 2 + ny * a).toFixed(1) + ' ' + (x2 + j(3)).toFixed(1) + ' ' + (y2 + j(4)).toFixed(1);
  }
  function line(x1, y1, x2, y2, s, d, k) { return P(wob(x1, y1, x2, y2, s, k), d, 2) + P(wob(x1, y1, x2, y2, s + 11, k), d + .05, 1, .55); }
  function arrow(x1, y1, x2, y2, s, d) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 11;
    return line(x1, y1, x2, y2, s, d, 2.2) + P('M' + (x2 - Math.cos(a - .5) * h).toFixed(1) + ' ' + (y2 - Math.sin(a - .5) * h).toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L' + (x2 - Math.cos(a + .45) * h).toFixed(1) + ' ' + (y2 - Math.sin(a + .45) * h).toFixed(1), d + .35, 2);
  }
  function box(x, y, w, h, s, d) { var o = 5; return line(x - o, y, x + w + o, y + (rnd(s) - .5) * 4, s, d, .5) + line(x + w, y - o, x + w + (rnd(s + 2) - .5) * 4, y + h + o, s + 3, d + .12, .5) + line(x + w + o, y + h, x - o, y + h + (rnd(s + 4) - .5) * 4, s + 5, d + .24, .5) + line(x, y + h + o, x + (rnd(s + 6) - .5) * 4, y - o, s + 7, d + .36, .5); }
  function scribble(x1, x2, y, s, d) { return P(wob(x1, y, x2, y + 2, s, .6), d, 2.3) + P(wob(x2 - 4, y + 5, x1 + (x2 - x1) * .25, y + 6, s + 3, .6), d + .2, 1.6); }
  function loop(cx, cy, rx, ry, s, d) {
    var pts = [], a0 = rnd(s) * 6.28, n = 16, i;
    for (i = 0; i <= n + 1; i++) { var a = a0 + i / n * 6.28, k = 1 + (rnd(s + i) - .5) * .09 + i * .004; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
    var o = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (i = 1; i < pts.length - 1; i++) o += ' Q' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1) + ' ' + ((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1) + ' ' + ((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1);
    return P(o, d, 1.9);
  }
  function heavy(x1, y, x2, s, d) { return P(wob(x1, y, x2, y + (rnd(s) - .5) * 5, s, .12), d, 4.4) + P('M' + (x1 - 4).toFixed(1) + ' ' + y.toFixed(1) + ' a4.5 4.5 0 1 0 9 0 a4.5 4.5 0 1 0 -9 0', d, 5); }
  function inkText(p) {
    var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), L = [], n, k = at * 13;
    while ((n = w.nextNode())) { var pe = n.parentElement; if (pe && pe.closest('.hw,.hand,.grid2 span') && !pe.closest('.clip,.jw') && n.nodeValue.trim()) L.push(n); }
    L.forEach(function (n) { var f = document.createDocumentFragment(); n.nodeValue.split(/(\s+)/).forEach(function (wd) { if (!wd) return; if (/^\s+$/.test(wd)) return f.appendChild(document.createTextNode(' ')); k++; var s = document.createElement('span'); s.className = 'jw'; s.textContent = wd; s.style.transform = 'translateY(' + ((rnd(k) - .5) * 3.2).toFixed(1) + 'px) rotate(' + ((rnd(k + 1) - .5) * 4.4).toFixed(1) + 'deg) scale(' + (1 + (rnd(k + 2) - .5) * .12).toFixed(3) + ')'; f.appendChild(s); }); n.parentNode.replaceChild(f, n); });
  }
  function ghosts(n) { var L = D.nodes.filter(function (x) { return x !== n; }); return [0, 1, 2].map(function (k) { var g = L[(n.i0 * 7 + k * 13 + 5) % L.length]; return '<p class="ghost" style="--r:' + [3, -2, 1.5][k] + 'deg;left:' + [58, 8, 34][k] + '%;top:' + [8, 62, 84][k] + '%">' + esc(g.title) + ' ' + esc(g.axis.name) + '</p>'; }).join(''); }
  D.nodes.concat(D.under.nodes).forEach(function (n, i) { n.i0 = i; });
  var EX = D.nodes.filter(function (n) { return n.title === 'Machines that do emotional work'; })[0] || D.nodes[6];
  var WCAP = [
    ['Signals', 'Dated events from 2025 and 2026, each linked to its source. They are the evidence. Here, four of them: two laws restricting companion agents for children, a state programme handing companion robots to older adults, and a survey of who children ask first.', EX.id, 'See these signals'],
    ['Insights', 'An insight is written only where several signals point the same way. Each one says what the home will be like, in one of six areas and one of three horizons: by 2035, beyond it, and further out.', EX.id, 'Open this insight'],
    ['Open questions', 'Every insight leaves one thing undecided. It is drawn as a line between two worlds, and you mark where you think it lands. The mark is yours, and you can change it.', EX.id, 'Mark this one'],
    ['Four homes', 'Your marks add up along two questions: who holds control of the home, and who acts in it. Together they place you in one of four homes. Scenario names and the weight each question carries are our judgment.', 'homes', 'See the four homes']];
  function clip(i, k, plain) { var s = D.signals[i]; return '<div class="clip" data-clip style="--r:' + [-1.7, 1.3, -.7, 1.9][k % 4] + 'deg"><button type="button"' + (plain ? ' tabindex="-1"' : ' data-sig aria-expanded="false"') + '><small>' + esc(s.dl) + ' · ' + esc(s.src) + '</small>' + esc(s.ti) + '</button>' + (plain ? '' : '<div class="sig-x" hidden><p>' + esc(s.x) + '</p><a href="' + esc(s.u) + '" target="_blank" rel="noopener">Source ↗</a></div>') + '</div>'; }
  function wallHTML() {
    var a = EX.axis, rest = D.signals.length - EX.sig.length;
    return '<div class="wrap"><p class="eyebrow">Methodology</p><h1 class="h1s">From what has happened to the home you would build.</h1>' +
      '<div class="fi-paper wall" data-paper="wall"' + (wallStep >= 0 ? ' data-step="' + wallStep + '"' : '') + '><svg class="inks" aria-hidden="true"></svg>' + ghosts(EX) +
      '<div class="zone" data-zone="0"><div><p class="hw big" data-ul>' + D.signals.length + '</p><p class="hw">signals</p></div><div class="mid pile" data-pile>' + EX.sig.map(function (i, k) { return clip(i, k, true); }).join('') + '</div><p class="hand" data-heavy>• and ' + rest + ' more. all dated, all sourced.</p></div>' +
      '<div class="zone" data-zone="1"><div><p class="hw big" data-ul>' + D.nodes.length + '</p><p class="hw"><span data-strike>themes</span> insights</p></div><div class="mid"><div class="sobox" data-box><p class="hw sm">so, by 2035 —</p><p class="hand lg">' + esc(EX.title) + '</p></div></div><p class="hand">• only where several point the same way.</p></div>' +
      '<div class="zone" data-zone="2"><div><p class="hw big" data-ul>' + D.axes.length + '</p><p class="hw">open questions</p></div><div class="mid"><p class="hand">' + esc(a.name) + '?</p><div class="axdemo" data-axl style="--p:.63"><i class="xm">✕</i><span class="hw sm l">' + esc(a.L) + '</span><span class="hw sm r">' + esc(a.R) + '</span></div></div><p class="hand">• not decided yet — you mark it.</p></div>' +
      '<div class="zone" data-zone="3"><div><p class="hw big" data-ul>4</p><p class="hw">homes</p></div><div class="mid"><div class="grid2" data-grid2><span>Steward</span><span>Managed</span><span>Workshop</span><span>Subscription</span><i class="dot"></i></div></div><p class="hand">• who holds control?<br>• who acts?</p></div></div>' +
      '<div class="wallcap"><div class="steps4" role="group" aria-label="Steps">' + WCAP.map(function (c, i) { return '<button type="button" data-zone="' + i + '" aria-pressed="' + (i === wallStep) + '">' + (i + 1) + ' ' + c[0] + '</button>'; }).join('') + '</div><p data-wcap aria-live="polite">' + esc(wallStep >= 0 ? WCAP[wallStep][1] : WINTRO) + '</p><button type="button" class="primary" data-go="contents">Contents →</button></div></div>';
  }
  function setWall(i) {
    wallStep = i; var w = $('[data-paper="wall"]'); if (!w) return; w.setAttribute('data-step', i); $('[data-wcap]').textContent = WCAP[i][1];
    $$('.steps4 button').forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
  }
  function workHTML(n) {
    var A = n.area ? area(n.area) : null, a = n.axis, v = a ? state[a.id] : null, set = v != null, sig;
    if (n.sig.length) sig = '<p class="hw sm">what happened</p>' + n.sig.map(function (i, k) { return clip(i, k); }).join('');
    else if (n.link) sig = '<p class="hw sm">from research</p><div class="clip" data-clip style="--r:-1.2deg"><button type="button" tabindex="-1"><small>' + esc(n.link.src) + '</small>Current research on this problem</button><div class="sig-x"><a href="' + esc(n.link.u) + '" target="_blank" rel="noopener">Source ↗</a></div></div>';
    else sig = '<p class="hand" data-clip>nothing dated this far out.<br>it stands on what came before →</p>';
    return '<div class="fi-paper work" data-paper="work"><svg class="inks" aria-hidden="true"></svg>' + ghosts(n) +
      '<header><b class="hw num" data-circ>' + n.num + '</b><h1 class="hw ttl" data-ul>' + esc(n.title) + '</h1><span class="hw sm">' + (A ? 'area ' + A.n + ' · ' + esc(A.short) + ' · ' + HZ[n.kind] : 'underneath · ' + (n.kind === 'driver' ? 'technology' : 'research')) + '</span></header>' +
      '<div class="clips">' + sig + '</div>' +
      '<div class="so" data-box><p class="hw sm">' + (n.now ? 'so, by 2035 —' : 'so —') + '</p><p class="hand lg">' + esc(n.insight) + '</p>' + (n.built.length ? '<p class="hand" style="margin-top:8px">builds on ' + n.built.map(function (b) { return '<button type="button" class="link" data-go="' + b + '">' + byId[b].num + '</button>'; }).join(', ') + '</p>' : '') + '</div>' +
      (n.ask ? '<div class="todo"><p class="hw sm">to build →</p><p class="hand">' + esc(n.ask) + '</p></div>' : '<div class="todo"></div>') +
      (a ? '<div class="axw ax" data-axbox="' + a.id + '" data-set="' + (set ? 1 : 0) + '" style="--p:' + (set ? v / 100 : .5) + '"><p class="hw sm" data-heavy>not decided — <span class="hand" style="display:inline-block;margin-top:14px">' + esc(a.name) + '</span></p>' +
        '<div class="axl" data-axl><i class="xm">✕</i><input type="range" min="0" max="100" step="1" value="' + (set ? v : 50) + '" data-ax="' + a.id + '" aria-label="' + esc(a.name + ': ' + a.L + ' to ' + a.R) + '"></div>' +
        '<div class="poles"><div><b class="hw">' + esc(a.L) + '</b><p class="hand">' + esc(a.lw) + '</p></div><div class="r"><b class="hw">' + esc(a.R) + '</b><p class="hand">' + esc(a.rw) + '</p></div></div>' +
        '<p class="hand st"><span data-axs>' + (set ? 'Marked.' : 'Not marked. Drag along the line to put your mark on it.') + '</span> <button type="button" class="link" data-clear="' + a.id + '"' + (set ? '' : ' hidden') + '>Clear</button></p></div>' : '') + '</div>';
  }
  function redraw(still) {
    var p = $('.fi-paper'); if (!p) return;
    if (!p.getAttribute('data-inked')) { inkText(p); p.setAttribute('data-inked', 1); }
    var svg = $('.inks', p), R = p.getBoundingClientRect(), o = '', seed = at * 31 + 3, wide = R.width > 760;
    var rc = function (el) { var r = el.getBoundingClientRect(); return { x: r.left - R.left, y: r.top - R.top + p.scrollTop, w: r.width, h: r.height }; };
    svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + p.scrollHeight); svg.style.height = p.scrollHeight + 'px';
    $$('[data-ul]', p).forEach(function (el, i) { var r = rc(el), w = Math.min(r.w, el.scrollWidth); o += scribble(r.x - 2, r.x + Math.min(w, r.w) * (el.classList.contains('big') ? .5 : .9), r.y + r.h + 1, seed + i * 5, .1 + i * (p.getAttribute('data-paper') === 'wall' ? .45 : 0)); });
    $$('[data-axl]', p).forEach(function (el, i) { var r = rc(el), y = r.y + r.h / 2, d = p.getAttribute('data-paper') === 'wall' ? 1.15 : .7; o += line(r.x, y, r.x + r.w, y + 1, seed + 40, d, .25) + line(r.x, y - 8, r.x, y + 8, seed + 41, d + .3, 0) + line(r.x + r.w, y - 8, r.x + r.w, y + 8, seed + 42, d + .35, 0); });
    $$('[data-strike]', p).forEach(function (el, i) { var r = rc(el); o += line(r.x - 3, r.y + r.h * .55, r.x + r.w + 3, r.y + r.h * .45, seed + 80 + i, .9, .3) + line(r.x - 2, r.y + r.h * .7, r.x + r.w + 2, r.y + r.h * .38, seed + 84 + i, 1.0, .3); });
    $$('[data-circ]', p).forEach(function (el, i) { var r = rc(el); o += loop(r.x + r.w / 2, r.y + r.h / 2, r.w / 2 + 5, r.h / 2 + 1, seed + 90 + i, .05); });
    $$('[data-heavy]', p).forEach(function (el, i) { var r = rc(el); o += heavy(r.x, r.y - 7, R.width - 30, seed + 95 + i, .2); });
    var bx = $('[data-box]', p), b = bx ? rc(bx) : null;
    if (p.getAttribute('data-paper') === 'wall') {
      if (b) o += box(b.x, b.y, b.w, b.h, seed + 9, .65);
      var pile = $('[data-pile]', p), pr = rc(pile); o += loop(pr.x + pr.w / 2, pr.y + pr.h / 2, pr.w / 2 + 6, pr.h / 2 + 10, seed + 13, .25);
      var g = rc($('[data-grid2]', p)); o += box(g.x, g.y, g.w, g.h, seed + 21, 1.55) + line(g.x + g.w / 2, g.y, g.x + g.w / 2, g.y + g.h, seed + 23, 1.8, .4) + line(g.x, g.y + g.h / 2, g.x + g.w, g.y + g.h / 2, seed + 25, 1.9, .4);
      if (wide) { var ax = rc($('[data-axl]', p)); o += arrow(pr.x + pr.w + 12, pr.y + pr.h * .42, b.x - 12, b.y + b.h / 2, seed + 31, .5) + arrow(b.x + b.w + 12, b.y + b.h * .6, ax.x - 6, ax.y + ax.h * .2, seed + 33, 1.0) + arrow(ax.x + ax.w + 8, ax.y + ax.h / 2, g.x - 12, g.y + g.h / 2, seed + 35, 1.5); }
    } else {
      if (b) o += box(b.x, b.y, b.w, b.h, seed + 9, .3);
      if (wide && b) { var cl = $$('[data-clip]', p); cl.forEach(function (el, i) { var r = rc(el); o += arrow(r.x + r.w + 10, r.y + r.h / 2, b.x - 12, b.y + b.h * ((i + 1) / (cl.length + 1)), seed + 50 + i * 3, .15 + i * .1); });
        var td = $('.todo p', p); if (td) { var t = rc($('.todo', p)); o += arrow(b.x + b.w + 12, b.y + b.h / 2, t.x - 10, t.y + t.h / 2, seed + 70, .55); } }
    }
    svg.innerHTML = o; svg.classList.toggle('still', !!still);
  }
  var axById = {}, axNode = {}, scBy = {}; D.nodes.concat(D.under.nodes).forEach(function (n) { if (n.axis) { axById[n.axis.id] = n.axis; axNode[n.axis.id] = n; } }); D.scen.forEach(function (s) { scBy[s.key] = s; });
  var HK = ['steward', 'managed', 'workshop', 'subscription'];
  function toward(a, side) {
    if (!a.cx && !a.cy) return '';
    var x = a.cx * side, y = a.cy * side, why = [x ? (x < 0 ? 'the household holds control' : 'providers hold control') : '', y ? (y < 0 ? 'people act' : 'the home acts') : ''].filter(Boolean).join(', ');
    return '<p class="to"><span>' + esc(why) + ' →</span>' + D.scen.filter(function (s) { return (!x || s.x === x) && (!y || s.y === y); }).map(function (s) { return '<button type="button" data-go="home-' + s.key + '" style="--h:' + s.hue + '" aria-label="Leads towards ' + esc(s.name) + '">' + esc(s.name.replace(/^The /, '')) + '</button>'; }).join('') + '</p>';
  }
  function mapHTML(y) {
    return '<div class="map2"><span class="lab t">The home acts</span><span class="lab b">People act</span><span class="lab l">Household holds control</span><span class="lab r">Providers hold control</span>' +
      HK.map(function (k) { var im = D.img['home-' + k]; return '<button type="button" data-go="home-' + k + '" class="' + (y.sc && y.sc.key === k ? 'near ' : '') + (im ? 'has' : '') + '" style="--h:' + scBy[k].hue + (im ? ';background-image:url(' + im + ')' : '') + '"><span>Image</span><small>' + esc(scBy[k].line) + '</small><b>' + esc(scBy[k].name) + '</b></button>'; }).join('') +
      (y.n ? '<i class="you" style="left:' + (50 + y.X * 40) + '%;top:' + (50 - y.Y * 40) + '%" title="Your reading"></i>' : '') + '</div>';
  }
  function chain() { return '<ol class="chain"><li><b>' + D.signals.length + '</b><span>signals</span><small>what has already happened</small></li><li><b>' + D.nodes.length + '</b><span>insights</span><small>what the home will have</small></li><li><b>' + D.axes.length + '</b><span>open questions</span><small>what is still undecided</small></li><li><b>4</b><span>homes of 2035</span><small>how it runs, four ways</small></li></ol>'; }
  function cmHTML(names) { var y = you(); return HK.map(function (k) { return '<i class="q" style="--h:' + scBy[k].hue + '">' + (names ? '<span>' + esc(scBy[k].name) + '</span>' : '') + '</i>'; }).join('') + (y.n ? '<b style="left:' + (50 + y.X * 42) + '%;top:' + (50 - y.Y * 42) + '%"></b>' : ''); }
  function sheetHTML() {
    var y = you();
    return '<button type="button" class="x" data-act="compass" aria-label="Close">×</button><p class="eyebrow">Your position</p><div class="cmw"><span class="lab t">The home acts</span><span class="lab b">People act</span><span class="lab l">Household</span><span class="lab r">Providers</span><div class="cm big">' + cmHTML(true) + '</div></div>' +
      '<p class="stat" style="margin:0 0 12px">' + marked() + ' of ' + D.axes.length + ' questions marked.' + (y.sc ? ' You lean towards ' + esc(y.sc.name) + '.' : y.part ? ' So far you lean towards ' + y.part + '.' : ' Mark a question to place yourself.') + '</p><div class="chips" style="margin:0">' + (y.sc ? '<button type="button" class="primary sm" data-go="home-' + y.sc.key + '">Open ' + esc(y.sc.name) + ' →</button>' : '') + '<button type="button" data-go="find-1">Find your home in ' + D.quiz.length + ' questions</button><button type="button" data-go="homes">Four homes</button></div>';
  }
  var lastPlace = null;
  function compass() {
    var y = you(), sh = $('[data-sheet]'), place = y.sc ? y.sc.key : y.tag, h = cmHTML();
    $$('[data-cm]').forEach(function (e) { e.innerHTML = h; }); $$('[data-cml]').forEach(function (e) { e.textContent = y.sc ? y.sc.name : y.tag || 'Find your home'; });
    $$('.cmpb').forEach(function (b) { b.style.setProperty('--h', y.sc ? y.sc.hue : 'var(--text-1)'); if (lastPlace !== null && place && place !== lastPlace) { b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); } });
    lastPlace = place || ''; if (!sh.hidden) sh.innerHTML = sheetHTML();
  }
  function sheet(open) { var sh = $('[data-sheet]'); sh.hidden = !open; $$('.cmpb').forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); }); if (open) sh.innerHTML = sheetHTML(); }
  function posText(s) {
    if (s.t === 'ins' && s.a) return 'Insights · ' + s.a + ' ' + area(s.a).short + ' · ' + s.n.num + ' ' + s.n.title;
    if (s.t === 'ins') return 'Underneath · ' + s.n.num + ' ' + s.n.title;
    if (s.t === 'area') return 'Insights · ' + s.a + ' ' + area(s.a).title;
    return s.name;
  }
  function mk(x) { return esc(x).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>'); }
  function pic(key, alt) { return '<div class="pic">' + (D.img[key] ? '<figure class="slot has"><img src="' + D.img[key] + '" alt="' + esc(alt) + '" decoding="async"></figure>' : '<figure class="slot"><span>Image</span><figcaption>' + esc(alt) + '</figcaption></figure>') + '</div>'; }
  function refs(n) { return D.refs[n].map(function (r) { return '<button type="button" class="link" data-go="' + r + '" title="' + esc(byId[r].axis.name) + '">' + byId[r].num + '</button>'; }).join(' '); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { redraw(true); });
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { redraw(true); }, 120); });

  /* ---------- screens ---------- */
  var T = {
    cover: function () { return '<div class="cover2"><header><div><p class="eyebrow">Future Insight · Home, 2035 · December 2026</p><h1>The home of <em>2035</em>, and after.</h1></div><div><p class="dek">' + D.nodes.length + ' insights on artificial intelligence and the home, drawn from ' + D.signals.length + ' signals already in the world. Mark where you think each one lands, and see which of four homes you are building.</p><div class="chips" style="margin:0"><button type="button" class="primary sm" data-go="frame">Open the issue →</button><button type="button" data-go="find-1">Find your home in ' + D.quiz.length + ' questions</button><a class="fi-companion" href="research/home-2035/">Explore the 2027 companion report</a></div></div></header>' + slot('One house of 2035 with its virtual copy laid over it: a family at home, a relative and a repair technician present only through the copy, and a son running beside a friend who is not there.', 'wide', 'cover') + '</div>'; },
    method: function () { return wallHTML(); },
    frame: function () {
      var y = you();
      return '<div class="split"><div>' + mapHTML(y) + '</div><div class="split-txt"><p class="eyebrow">Where this issue ends</p><h1 class="h1a">Four homes of 2035, and the two questions that separate them</h1><p class="lead hl">' + mk(D.frame) + '</p>' + chain() +
        '<div class="chips" style="margin:18px 0 0"><button type="button" class="primary sm" data-go="method">Read from the start →</button><button type="button" data-go="find-1">Find your home in ' + D.quiz.length + ' questions</button><button type="button" data-go="contents">Contents</button></div></div></div>';
    },
    contents: function () {
      var chip = function (n) { return '<button type="button" class="cp' + (n.axis && state[n.axis.id] != null ? ' on' : '') + '" data-go="' + n.id + '" data-tip="' + esc(n.num + ' · ' + n.title) + '" aria-label="' + esc(n.num + ' ' + n.title) + '">' + n.num + '</button>'; };
      return '<div class="wrap toc3"><p class="eyebrow">Contents</p>' + chain() + '<div class="tb"><div class="th"><span></span><span>To 2035</span><span>Beyond 2035</span><span>Further out</span></div>' +
        D.areas.map(function (A) { var L = D.nodes.filter(function (n) { return n.area === A.n; }), sg = D.signals.filter(function (x) { return x.area === A.n; }).length;
          return '<div class="tr" style="--hue:' + A.hue + '"><div class="ta"><button type="button" data-go="a' + A.n + '"><b>' + A.n + '</b><span>' + esc(A.title) + '</span></button><button type="button" class="sg" data-go="signals" data-f="' + A.n + '">' + sg + ' signals</button></div>' +
            ['near', 'far', 'deep'].map(function (k) { return '<div class="cc" data-n="' + HZ[k] + '">' + L.filter(function (n) { return n.kind === k; }).map(chip).join('') + '</div>'; }).join('') + '</div>'; }).join('') +
        '<div class="tr u"><div class="ta"><button type="button" data-go="under"><b>U</b><span>Underneath: technology and research</span></button></div><div class="cc wide" data-n="Technology and research">' + D.under.nodes.map(chip).join('') + '</div></div></div>' +
        '<p class="tip" data-tip-out>Point at a number to see its title. Filled numbers are questions you have marked.</p>' +
        '<div class="ends"><span>All of it leads to</span>' + D.scen.map(function (o) { return '<button type="button" data-go="home-' + o.key + '" style="--h:' + o.hue + (D.img['home-' + o.key] ? ';background-image:url(' + D.img['home-' + o.key] + ')' : '') + '"><b>' + esc(o.name) + '</b></button>'; }).join('') + '</div><p class="tip" style="margin-top:32px;font-size:12px;color:var(--text-3)">© 2026 True Machines. All rights reserved.</p></div>';
    },
    area: function (s) {
      var A = area(s.a), o = '<div class="split">' + pic('a' + A.n, D.chapalt[A.n]) + '<div class="split-txt"><p class="eyebrow">Area ' + A.n + ' of ' + D.areas.length + '</p><h1 class="h1a">' + esc(A.title) + '</h1><p class="lead">' + esc(A.lead) + '</p><div class="toc2"><div>', first = null;
      ['near', 'far', 'deep'].forEach(function (k) { var L = D.nodes.filter(function (n) { return n.area === A.n && n.kind === k; }); if (!L.length) return; first = first || L[0]; o += (k === 'far' ? '</div><div>' : '') + '<p class="hz">' + HZ[k] + '</p><ul class="toc">' + L.map(nodeBtn).join('') + '</ul>'; });
      return o + '</div></div><button type="button" class="primary" data-go="' + first.id + '">Begin with ' + first.num + ' →</button></div></div>';
    },
    ins: function (s) {
      var n = s.n, A = n.area ? area(n.area) : null;
      if (view === 'work') return workHTML(n);
      return '<article class="ins"><header><p class="eyebrow"><b>' + n.num + '</b> · ' + (A ? 'Area ' + A.n + ' · ' + esc(A.title) + ' · <span class="tag">' + HZ[n.kind] + '</span>' : 'Underneath · ' + (n.kind === 'driver' ? 'Technology' : 'Research')) + '</p><h1>' + esc(n.title) + '</h1></header><div class="ins-grid"><div>' + (n.now ? '<p class="by">By 2035</p>' : '') + '<p class="serif' + (n.insight.length > 230 ? ' long' : '') + '">' + esc(n.insight) + '</p>' + (n.now ? '<section class="blk now"><h4>Where it starts · 2026</h4><p>' + esc(n.now) + '</p></section>' : '') +
        (n.built.length ? '<p class="built">Builds on ' + n.built.map(function (b) { return '<button type="button" class="link" data-go="' + b + '">' + byId[b].num + ' ' + esc(byId[b].title) + '</button>'; }).join(', ') + '</p>' : '') +
        (n.ask ? '<section class="blk"><h4>What to build</h4><p>' + esc(n.ask) + '</p></section>' : '') + '</div><div>' +
        '<section class="blk"><h4>Evidence · ' + (n.sig.length ? n.sig.length + (n.sig.length > 1 ? ' signals' : ' signal') : n.link ? 'source' : 'no signals yet') + '</h4>' + (n.sig.length ? '<ul class="sigs">' + n.sig.map(sigLi).join('') + '</ul>' : (n.link ? '<p>Drawn from current research. <a class="link" href="' + esc(n.link.u) + '" target="_blank" rel="noopener">' + esc(n.link.src) + ' ↗</a></p>' : '<p>This far out there is nothing dated to point to. The insight rests on the ones it builds on.</p>')) + '</section>' +
        (n.axis ? '<section class="blk"><h4>Open question</h4>' + axisHTML(n.axis) + '</section>' : '') + '</div></div></article>';
    },
    under: function () {
      var U = D.under, li = function (k) { return U.nodes.filter(function (n) { return n.kind === k; }).map(nodeBtn).join(''); };
      return '<div class="wrap"><p class="eyebrow">Underneath</p><h1 class="h1s">The technology and research all six areas rest on.</h1><div class="under"><div><h4>Technology</h4><p class="lead">' + esc(U.tlead) + '</p><ul class="toc">' + li('driver') + '</ul></div>' +
        '<div><h4>Research</h4><p class="lead">' + esc(U.rlead) + '</p><ul class="toc">' + li('research') + '</ul></div></div></div>';
    },
    homes: function () {
      var y = you(), ord = ['steward', 'managed', 'workshop', 'subscription'], sc = {}; D.scen.forEach(function (s) { sc[s.key] = s; });
      return '<div class="split"><div><div class="map2"><span class="lab t">The home acts</span><span class="lab b">People act</span><span class="lab l">Household holds control</span><span class="lab r">Providers hold control</span>' +
        ord.map(function (k) { var im = D.img['home-' + k]; return '<button type="button" data-go="home-' + k + '" class="' + (y.sc && y.sc.key === k ? 'near ' : '') + (im ? 'has' : '') + '" style="--h:' + sc[k].hue + (im ? ';background-image:url(' + im + ')' : '') + '"><span>Image</span><small>' + esc(sc[k].line) + '</small><b>' + esc(sc[k].name) + '</b></button>'; }).join('') +
        (y.sc ? '<i class="you" style="left:' + (50 + y.X * 40) + '%;top:' + (50 - y.Y * 40) + '%" title="Your reading"></i>' : '') + '</div></div>' +
        '<div class="split-txt"><p class="eyebrow">Four homes</p><h1>Four homes of 2035</h1><p class="lead">Everything before this page ends here. The signals say what is happening now, the insights say what the home of 2035 will have, and the open questions say what is still undecided. Two of those questions run under all the others: who holds control of the home, and who acts in it. Answer them four ways and you get four different homes.</p><p class="stat">You have marked ' + marked() + ' of ' + D.axes.length + ' questions.' + (y.sc ? ' Your marks lean towards ' + esc(y.sc.name) + '.' : y.part ? ' So far they lean towards ' + y.part + '. Mark a question on the other dimension to land in a home.' : ' Mark a few to see where you land.') + '</p>' +
        '<button type="button" class="primary" data-go="home-' + (y.sc ? y.sc.key : 'workshop') + '">Open ' + esc(y.sc ? y.sc.name : 'The Workshop') + ' →</button><div class="chips" style="margin-top:14px"><button type="button" data-go="homes-moments">The same moment, four ways</button></div></div></div>';
    },
    moments: function () {
      return '<div class="wrap"><p class="eyebrow">Four homes</p><h1 class="h1s">The same moment, four ways</h1><p class="lead" style="margin-bottom:14px">Four things that happen in any home. What differs is who notices, who decides and whose hands do the work.</p><div class="mom"><div class="mh"><span></span>' +
        D.scen.map(function (o) { return '<button type="button" data-go="home-' + o.key + '" style="--h:' + o.hue + '">' + esc(o.name) + '<small>' + esc(o.line) + '</small></button>'; }).join('') + '</div>' +
        D.moments.map(function (m) { return '<div class="mr"><h4>' + esc(m.t) + '</h4>' + D.scen.map(function (o) { return '<p style="--h:' + o.hue + '" data-n="' + esc(o.name) + '">' + mk(m.c[o.key]) + '</p>'; }).join('') + '</div>'; }).join('') + '</div></div>';
    },
    home: function (s) {
      var h = s.s;
      return '<div class="split" style="--h:' + h.hue + '">' + pic('home-' + h.key, h.pic) + '<div class="split-txt"><p class="eyebrow">Four homes · 2035 · ' + esc(h.line) + '</p><h1>' + esc(h.name) + '</h1><p class="lead hl">' + mk(h.text) + '</p><p class="cap"><b>In the picture</b>' + esc(h.pic) + '</p>' +
        '<div class="chips" style="margin-bottom:10px"><button type="button" class="primary sm" data-go="home-' + h.key + '-run">How it runs in 2035 →</button><button type="button" data-go="home-' + h.key + '-parts">Hardware and software as one</button><button type="button" data-go="home-' + h.key + '-scene">' + esc(h.scene.title) + '</button></div><div class="chips" style="margin-bottom:0">' +
        D.scen.map(function (o) { return '<button type="button" data-go="home-' + o.key + '" aria-pressed="' + (o.key === h.key) + '">' + esc(o.name) + '</button>'; }).join('') + '<button type="button" data-go="homes-moments">Four ways</button><button type="button" data-go="homes">The map</button></div></div></div>';
    },
    run: function (s) {
      var h = s.s;
      return '<div class="run" style="--h:' + h.hue + '"><header><p class="eyebrow">' + esc(h.name) + ' · ' + esc(h.line) + '</p><h1 class="h1s">How ' + esc(h.name) + ' runs in 2035</h1></header><div class="run-grid"><div><p class="lead prin">' + mk(h.prin) + '</p>' +
        '<table class="cmp"><thead><tr><th></th>' + D.loophead.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        D.scen.map(function (o) { return '<tr class="' + (o.key === h.key ? 'me' : '') + '" style="--h:' + o.hue + '"><th><button type="button" data-go="home-' + o.key + '-run">' + esc(o.name) + '</button></th>' + o.loop.map(function (c, i) { return '<td data-n="' + esc(D.loophead[i]) + '">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' +
        '<p class="note">The same three questions, answered by all four homes. This home is the highlighted row.</p></div>' +
        '<aside><section class="blk"><h4>Underneath</h4><p>' + esc(h.under) + '</p></section><section class="blk"><h4>What it costs</h4><p>' + esc(h.cost) + '</p></section><section class="blk"><h4>After 2035</h4><p>' + esc(h.after) + '</p></section>' +
        '<div class="chips" style="margin:12px 0 0"><button type="button" class="primary sm" data-go="home-' + h.key + '-parts">Hardware and software as one →</button><button type="button" data-go="homes-moments">Four ways</button></div></aside></div></div>';
    },
    parts: function (s) {
      var h = s.s;
      return '<div class="run" style="--h:' + h.hue + '"><header><p class="eyebrow">' + esc(h.name) + ' · ' + esc(h.line) + '</p><h1 class="h1s">Hardware and software, working as one</h1></header>' +
        '<div class="parts"><div class="ph"><span></span><span>What is in the house</span><span>What runs on it</span><span>What the two do together</span><span></span></div>' +
        D.areas.map(function (A) { var r = h.rows[A.n]; return '<div class="pr" style="--a:' + A.hue + '"><h4>' + esc(A.short) + '</h4><p data-n="Hardware">' + esc(r[0]) + '</p><p data-n="Software">' + esc(r[1]) + '</p><p class="tg" data-n="Together">' + mk(r[2]) + '</p><span>' + refs(A.n) + '</span></div>'; }).join('') + '</div>' +
        '<div class="chips" style="margin:12px 0 0"><button type="button" class="primary sm" data-go="home-' + h.key + '-scene">' + esc(h.scene.title) + ' →</button>' + D.scen.filter(function (o) { return o.key !== h.key; }).map(function (o) { return '<button type="button" data-go="home-' + o.key + '-parts">' + esc(o.name) + '</button>'; }).join('') + '<span class="note" style="margin:0 0 0 6px;align-self:center">The numbers open the questions each line answers.</span></div></div>';
    },
    scene: function (s) {
      var h = s.s, c = h.scene, i = D.scen.indexOf(h), nx = D.scen[i + 1];
      return '<div class="split" style="--h:' + h.hue + '">' + pic('scene-' + h.key, c.what) + '<div class="split-txt"><p class="eyebrow">' + esc(h.name) + ' · One scene from 2035</p><h1 class="h1s">' + esc(c.title) + '</h1><p class="lead hl">' + esc(c.what) + '</p><ol class="notes k">' +
        c.notes.map(function (x) { return '<li><div><h4>' + esc(x[0]) + '</h4><p>' + mk(x[1]) + '</p></div></li>'; }).join('') + '</ol><div class="chips" style="margin:14px 0 0"><button type="button" class="primary sm" data-go="' + (nx ? 'home-' + nx.key : 'homes-moments') + '">' + (nx ? esc(nx.name) + ' →' : 'The same moment, four ways →') + '</button><button type="button" data-go="home-' + h.key + '">Back to ' + esc(h.name) + '</button><button type="button" data-go="homes">The map</button></div></div></div>';
    },
    signals: function () {
      var G = {}, keys = [];
      D.signals.forEach(function (s, i) { if (sigFilter && s.area !== sigFilter) return; var k = s.dk.slice(0, 7); if (!G[k]) { G[k] = []; keys.push(k); } G[k].push(s); });
      keys.sort();
      var MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return '<div><p class="eyebrow">Signals</p><h1 class="h1s">' + D.signals.length + ' things that have already happened.</h1><div class="chips"><button type="button" data-filter="0" aria-pressed="' + (!sigFilter) + '">All</button>' + D.areas.map(function (A) { return '<button type="button" data-filter="' + A.n + '" aria-pressed="' + (sigFilter === A.n) + '">' + A.n + ' ' + esc(A.short) + '</button>'; }).join('') + '</div><div class="tl">' +
        keys.map(function (k) { var mo = +k.slice(5, 7); return '<section><h4>' + (mo ? MON[mo] + ' ' : 'During ') + k.slice(0, 4) + '</h4>' + G[k].map(function (s) { return '<button type="button" data-go="' + s.node + '" style="--h:' + (s.area ? area(s.area).hue : 'var(--text-1)') + '">' + esc(s.ti) + '<small>' + esc(s.src) + '</small></button>'; }).join('') + '</section>'; }).join('') + '</div></div>';
    },
    quiz: function (s) {
      var a = axById[s.ax], n = axNode[s.ax], v = state[a.id], N = D.quiz.length, lab = ['Much closer to the first', 'Closer to the first', 'In between', 'Closer to the second', 'Much closer to the second'];
      return '<div class="quiz"><p class="eyebrow">Find your home · Question ' + (s.k + 1) + ' of ' + N + '</p><div class="qbar" aria-hidden="true">' + D.quiz.map(function (id, i) { return '<i class="' + (state[id] != null ? 'on' : '') + (i === s.k ? ' cur' : '') + '"></i>'; }).join('') + '</div><h1 class="h1s">' + esc(a.name) + '</h1><p class="lead" style="margin-bottom:16px">By 2035, which of these is closer to the home you expect, or would choose?</p>' +
        '<div class="qw"><div class="qc"><b>' + esc(a.L) + '</b><p>' + esc(a.lw) + '</p></div><div class="qc r"><b>' + esc(a.R) + '</b><p>' + esc(a.rw) + '</p></div></div>' +
        '<div class="qo" role="group" aria-label="Your answer">' + [0, 25, 50, 75, 100].map(function (o, i) { return '<button type="button" data-q="' + a.id + '" data-v="' + o + '" aria-pressed="' + (v != null && Math.abs(v - o) <= 12) + '" aria-label="' + lab[i] + '"><span></span></button>'; }).join('') + '</div><div class="ql"><span>← ' + esc(a.L) + '</span><span>In between</span><span>' + esc(a.R) + ' →</span></div>' +
        '<div class="chips" style="margin:18px 0 0;justify-content:center">' + (s.k ? '<button type="button" data-go="find-' + s.k + '">← Back</button>' : '') + '<button type="button" data-go="' + (s.k + 1 < N ? 'find-' + (s.k + 2) : 'you') + '">' + (s.k + 1 < N ? 'Skip' : 'See your home →') + '</button><button type="button" data-go="' + n.id + '">Read ' + n.num + ' first</button></div></div>';
    },
    you: function () {
      var y = you(), k = marked();
      var bar = function (lab, l, r, v) { return '<div class="dim"><h4>' + lab + '</h4><div class="dbar"><i style="left:' + (50 + v * 50) + '%"></i></div><p><span>' + l + '</span><span>' + r + '</span></p></div>'; };
      return '<div class="split"><div>' + mapHTML(y) + '</div><div class="split-txt"><p class="eyebrow">Your reading</p><h1 class="h1s">' + (y.sc ? 'So far, you are building ' + esc(y.sc.name) + '.' : y.part ? 'So far, you lean towards ' + y.part + '.' : 'Nothing marked yet.') + '</h1><p class="lead hl"' + (y.sc ? ' style="--h:' + y.sc.hue + '"' : '') + '>' + (y.sc ? mk(y.sc.text) : y.part ? 'Your marks so far all bear on one of the two dimensions. Mark a question on the other, or take the short route of ' + D.quiz.length + ' questions, and this page will name a home.' : 'Each insight ends in an open question. Mark a few, or take the short route of ' + D.quiz.length + ' questions, and this page will show which of the four homes you are building.') + '</p>' +
        (y.nx ? bar('Who holds control', 'The household', 'Providers', y.X) : '') + (y.ny ? bar('Who acts', 'People', 'The home', y.Y) : '') + '<p class="stat" style="margin:14px 0">' + k + ' of ' + D.axes.length + ' questions marked</p>' +
        '<div class="chips">' + (y.sc ? '<button type="button" class="primary sm" data-go="home-' + y.sc.key + '">Open ' + esc(y.sc.name) + ' →</button>' : '<button type="button" class="primary sm" data-go="find-1">Find your home in ' + D.quiz.length + ' questions →</button>') + '<button type="button" data-go="homes-moments">The same moment, four ways</button><button type="button" data-act="copy">Copy a link to this reading</button><button type="button" data-act="reset">Clear all marks</button></div><p class="stat" data-say aria-live="polite"></p></div></div>';
    }
  };

  /* ---------- moving ---------- */
  function go(i, quiet) {
    i = Math.max(0, Math.min(S.length - 1, i)); var dir = i >= at ? 'r' : 'l', s = S[i]; at = i;
    var el = $('[data-scr]'); el.className = 'scr'; void el.offsetWidth; el.innerHTML = T[s.t](s); if (s.t === 'ins') el.insertAdjacentHTML('beforeend', '<button type="button" class="vt" data-act="view">' + (view === 'work' ? 'Clean view' : 'Working view') + '</button>');
    el.className = 'scr ' + dir; el.scrollTop = 0; redraw();
    var hue = s.a ? area(s.a).hue : s.s ? s.s.hue : 'var(--accent)'; document.body.style.setProperty('--hue', hue);
    $$('[data-idx] button').forEach(function (b) { var on = b.getAttribute('data-go') === s.sec; b.setAttribute('aria-current', on ? 'true' : 'false'); if (on && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
    $('[data-pos]').innerHTML = '<b>' + (i + 1) + ' / ' + S.length + '</b>' + esc(posText(s)); sheet(false); compass();
    $('[data-prog]').style.width = ((i + 1) / S.length * 100) + '%';
    $('[data-step="-1"]').disabled = i === 0; $('[data-step="1"]').disabled = i === S.length - 1;
    $('[data-count]').textContent = marked();
    if (!quiet && location.hash !== '#' + s.id) { try { history.replaceState(null, '', '#' + s.id); } catch (e) {} }
  }
  function setAx(id, v) {
    if (v == null) delete state[id]; else state[id] = v; save();
    var b = $('[data-axbox="' + id + '"]'); if (b) { b.setAttribute('data-set', v == null ? 0 : 1); b.style.setProperty('--p', v == null ? .5 : v / 100); $('[data-axs]', b).textContent = v == null ? 'Not marked. Drag to mark where you think this lands.' : 'Marked.'; $('[data-clear]', b).hidden = v == null; if (v == null) $('input', b).value = 50; }
    $('[data-count]').textContent = marked(); compass();
  }
  document.addEventListener('input', function (e) { var t = e.target; if (t.matches && t.matches('input[data-ax]')) setAx(t.getAttribute('data-ax'), +t.value); });
  document.addEventListener('click', function (e) {
    if (!$('[data-sheet]').hidden && !e.target.closest('[data-sheet],.cmpb')) sheet(false);
    var a = e.target.closest('.mini a'); if (a) { e.preventDefault(); return go(idxOf[a.getAttribute('href').slice(1)]); }
    var t = e.target.closest('[data-go],[data-step],[data-sig],[data-clear],[data-filter],[data-act],[data-zone],[data-q]'); if (!t) return;
    if (t.hasAttribute('data-q')) { var qs = S[at]; setAx(t.getAttribute('data-q'), +t.getAttribute('data-v')); $$('[data-q]').forEach(function (b) { b.setAttribute('aria-pressed', b === t ? 'true' : 'false'); }); return setTimeout(function () { if (S[at] === qs) go(at + 1); }, 320); }
    if (t.hasAttribute('data-f')) sigFilter = +t.getAttribute('data-f');
    if (t.hasAttribute('data-zone')) return setWall(+t.getAttribute('data-zone'));
    if (t.hasAttribute('data-go')) { var gi = idxOf[t.getAttribute('data-go')]; return gi == null ? null : go(gi); }
    if (t.hasAttribute('data-step')) return go(at + (+t.getAttribute('data-step')));
    if (t.hasAttribute('data-sig')) { var x = t.nextElementSibling, open = x.hidden; x.hidden = !open; t.setAttribute('aria-expanded', open ? 'true' : 'false'); return redraw(true); }
    if (t.hasAttribute('data-clear')) return setAx(t.getAttribute('data-clear'), null);
    if (t.hasAttribute('data-filter')) { sigFilter = +t.getAttribute('data-filter'); return go(at); }
    var act = t.getAttribute('data-act');
    if (act === 'compass') return sheet($('[data-sheet]').hidden);
    if (act === 'reset') { state = {}; save(); go(at); }
    if (act === 'view') { view = view === 'work' ? 'clean' : 'work'; try { localStorage.setItem(KEY + '-view', view); } catch (x) {} go(at); }
    if (act === 'copy') { var url = location.href.split(/[?#]/)[0] + '?y=' + code() + '#you', say = function (m) { var p = $('[data-say]'); if (p) p.textContent = m; }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { say('Link copied.'); }, function () { say(url); }); else say(url); }
  });
  function tip(e) { var c = e.target.closest && e.target.closest('[data-tip]'), o = $('[data-tip-out]'); if (c && o) o.textContent = c.getAttribute('data-tip'); }
  document.addEventListener('mouseover', tip); document.addEventListener('focusin', tip);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('[data-sheet]').hidden) { sheet(false); var cb = $$('.cmpb').filter(function (b) { return b.offsetParent; })[0]; if (cb) cb.focus(); return; }
    if (e.target.tagName === 'INPUT' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(at + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(at - 1); }
  });
  var tx = 0, ty = 0, st = $('[data-stage]');
  st.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  st.addEventListener('touchend', function (e) { if (e.target.tagName === 'INPUT' || e.target.closest('.tl')) return; var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 70 && Math.abs(dy) < 50) go(at + (dx < 0 ? 1 : -1)); }, { passive: true });
  window.addEventListener('hashchange', function () { var i = idxOf[location.hash.slice(1)]; if (i != null && i !== at) go(i, true); });
  go(idxOf[location.hash.slice(1)] || 0, true);
})();
