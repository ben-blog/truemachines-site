/* Future Insight: scattered signals drift in from the left and gather into six lines, one per area of the issue. */
(function () {
  function scene(canvas, opt) {
    opt = opt || {};
    var ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!ctx) return null;
    var hues = opt.hues || ['#FF6A2B', '#6FB7FF', '#7BD88F', '#F2C14E', '#C59BFF', '#F28DB2'];
    var N = opt.count || 340, P = [], w = 0, h = 0, dpr = 1, t = 0, raf = 0, visible = true, px = -9999, py = -9999, dead = false;
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var g0 = opt.gather0 == null ? 0.36 : opt.gather0, g1 = opt.gather1 == null ? 0.66 : opt.gather1;
    for (var i = 0; i < N; i++) {
      P.push({ lane: i % 6, u: Math.random(), y0: Math.random(), sp: 0.03 + Math.random() * 0.03, ph: Math.random() * 6.283, r: 0.8 + Math.random() * 1.2, acc: Math.random() < 0.22, ox: 0, oy: 0 });
    }
    function sm(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
    function laneY(l) { var span = Math.min(h * 0.52, 280); return h * (opt.center == null ? 0.5 : opt.center) + (l - 2.5) * span / 5; }
    function size() {
      var r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr)); canvas.height = Math.max(1, Math.round(h * dpr));
    }
    function draw(dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      var x0 = w * g0, x1 = w * g1, l, i;
      for (l = 0; l < 6; l++) {
        var ly = laneY(l), g = ctx.createLinearGradient(x0, 0, w, 0);
        g.addColorStop(0, 'rgba(236,235,230,0)'); g.addColorStop(0.5, 'rgba(236,235,230,0.22)'); g.addColorStop(1, 'rgba(236,235,230,0.04)');
        ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, ly); ctx.lineTo(w, ly); ctx.stroke();
      }
      for (i = 0; i < N; i++) {
        var p = P[i];
        p.u += p.sp * dt; if (p.u > 1) { p.u -= 1; p.y0 = Math.random(); }
        var x = p.u * w, k = sm(x0, x1, x);
        var ys = h * (0.06 + 0.88 * p.y0) + Math.sin(t * 0.6 + p.ph) * 10 * (1 - k);
        var y = ys + (laneY(p.lane) - ys) * k + Math.sin(t * 1.3 + p.ph) * 1.2 * k;
        var dx = x - px, dy = y - py, d2 = dx * dx + dy * dy, f = Math.exp(-d2 / 5200) * 28, d = Math.sqrt(d2) + 0.001;
        p.ox += (dx / d * f - p.ox) * 0.12; p.oy += (dy / d * f - p.oy) * 0.12;
        x += p.ox; y += p.oy;
        var edge = sm(0, 0.06, p.u) * sm(1, 0.9, p.u);
        ctx.globalAlpha = (0.34 + 0.6 * k) * edge;
        ctx.fillStyle = (k > 0.5 && p.acc) ? hues[p.lane] : '#ECEBE6';
        ctx.beginPath(); ctx.arc(x, y, p.r * (1 + 0.3 * k), 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    var last = 0;
    function loop(now) {
      if (dead) return;
      raf = requestAnimationFrame(loop);
      if (!visible) { last = now; return; }
      var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; t += dt;
      var r = canvas.getBoundingClientRect();
      if (Math.abs(r.width - w) > 0.5 || Math.abs(r.height - h) > 0.5) size();
      draw(dt);
    }
    function onMove(e) { var r = canvas.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; }
    size();
    if (reduced) {
      draw(0);
      window.addEventListener('resize', function () { size(); draw(0); });
    } else {
      window.addEventListener('pointermove', onMove, { passive: true });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (en) { visible = en.isIntersecting; }); }, { rootMargin: '120px' }).observe(canvas);
      }
      raf = requestAnimationFrame(function (now) { last = now; loop(now); });
    }
    return { stop: function () { dead = true; cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); } };
  }
  window.TMFI01Scene = scene;
})();
