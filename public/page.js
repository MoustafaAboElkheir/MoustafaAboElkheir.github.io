(function () {
  var c = document.getElementById('lines'), ctx = c.getContext('2d'), d, vis = true;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit() { d = Math.min(devicePixelRatio || 1, 2); c.width = c.clientWidth * d; c.height = c.clientHeight * d; }
  function draw(t) { drawLines(ctx, c.width, c.height, { rgb: 'rgba(127,196,178,', t: t / 9000, width: 1.3 * d, fade: 0.45 }); }
  function loop(t) { if (vis) draw(t); requestAnimationFrame(loop); }
  fit(); draw(0); addEventListener('resize', function () { fit(); draw(0); });
  if (!still) { new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(c); requestAnimationFrame(loop); }
})();
