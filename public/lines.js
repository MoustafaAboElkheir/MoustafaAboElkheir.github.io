// Abstract flowing lines. Decorative only.
window.drawLines = function (ctx, W, H, o) {
  var n = o.count || 34, t = o.t || 0, i, x, step = Math.max(6, W / 260);
  ctx.clearRect(0, 0, W, H); ctx.lineWidth = o.width || 1.4;
  for (i = 0; i < n; i++) {
    var u = i / (n - 1), g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, o.rgb + '0)'); g.addColorStop(o.fade || 0.35, o.rgb + (0.05 + 0.12 * u) + ')'); g.addColorStop(1, o.rgb + (0.16 + 0.5 * u) + ')');
    ctx.strokeStyle = g; ctx.beginPath();
    for (x = 0; x <= W + step; x += step) {
      var v = x / W, y = H * (0.2 + 0.62 * u) + H * 0.2 * Math.sin(v * 4.1 + u * 2.3 + t) * (0.35 + v) + H * 0.09 * Math.sin(v * 8.3 - u * 3.4 - t * 0.7) * v;
      x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
};
