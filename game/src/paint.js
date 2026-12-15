// Shared painting helpers for the three scenes. Every scene is drawn with
// plain canvas vector shapes — no image files — and any scattered detail
// (stars, cobbles, sparkles) comes from a seeded generator that is reset
// for each panel, so both pictures scatter identically.

/** Deterministic pseudo-random generator (mulberry32). */
export function seeded(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

/** Vertical gradient filling a rectangle. */
export function gradientRect(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** Soft radial glow (lanterns, lamps, the moon). */
export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** A puffy cloud from overlapping ellipses. */
export function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 46 * scale, 17 * scale, fill);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 32 * scale, 13 * scale, fill);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 34 * scale, 14 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 30 * scale, 16 * scale, fill);
}

/** A simple flying bird: two arcs meeting at the body. */
export function bird(ctx, x, y, size, stroke) {
  curve(ctx, x - size, y, x - size * 0.45, y - size * 0.75, x, y, stroke, 2.4);
  curve(ctx, x, y, x + size * 0.45, y - size * 0.75, x + size, y, stroke, 2.4);
}

/** A five-point star centred on (x, y). */
export function star(ctx, x, y, r, fill, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rotation + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** A leafy round tree: trunk plus layered canopy blobs. */
export function tree(ctx, x, groundY, h, trunk, leaves, dark) {
  rect(ctx, x - 5, groundY - h * 0.42, 10, h * 0.42, trunk);
  line(ctx, x, groundY - h * 0.4, x - h * 0.2, groundY - h * 0.62, trunk, 6);
  line(ctx, x, groundY - h * 0.44, x + h * 0.22, groundY - h * 0.66, trunk, 6);
  const cy = groundY - h * 0.72;
  circle(ctx, x, cy, h * 0.34, leaves);
  circle(ctx, x - h * 0.26, cy + h * 0.1, h * 0.24, leaves);
  circle(ctx, x + h * 0.26, cy + h * 0.1, h * 0.24, leaves);
  circle(ctx, x - h * 0.12, cy - h * 0.14, h * 0.2, dark);
  circle(ctx, x + h * 0.14, cy + h * 0.16, h * 0.18, dark);
}
