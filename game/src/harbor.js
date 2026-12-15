// Scene 1 — Harbour at Dusk. Paints one picture in local 600x470
// coordinates; `variant` holds the difference ids switched on for the
// right-hand twin (empty for the left). `t` is seconds, shared by both
// panels so gentle motion (water, beam) never looks like a difference.

import { bird, circle, cloud, curve, ellipse, glow, gradientRect, line, poly, rect, roundRect, seeded } from './paint.js';

export function paintHarbor(ctx, variant, t) {
  // Sky and setting sun.
  gradientRect(ctx, 0, 0, 600, 305, [[0, '#3b3a6e'], [0.45, '#8a5a8e'], [0.78, '#e8836b'], [1, '#f7b267']]);
  glow(ctx, 158, 238, 120, 'rgba(247,178,103,0.5)');
  circle(ctx, 158, 238, 37, '#ffd98a');
  circle(ctx, 158, 238, 30, '#ffe9b0');
  cloud(ctx, 92, 70, 0.9, 'rgba(88,64,110,0.85)');
  cloud(ctx, 330, 52, 0.7, 'rgba(96,70,116,0.8)');
  cloud(ctx, 470, 150, 0.55, 'rgba(120,80,110,0.55)');
  cloud(ctx, 205, 140, 0.5, 'rgba(150,96,110,0.5)');

  // Gulls (one is a difference).
  bird(ctx, 196, 96, 13, '#2e2a4e');
  if (!variant.has('bird')) bird(ctx, 238, 78, 15, '#2e2a4e');
  bird(ctx, 282, 104, 11, '#2e2a4e');
  bird(ctx, 130, 128, 10, '#3a3460');

  // Headland cottages on the left.
  poly(ctx, [[0, 305], [0, 258], [70, 232], [168, 252], [205, 305]], '#4a3d63');
  cottage(ctx, 34, 252, 74, 52, '#e8dcc3', '#a34a4a', variant);
  cottage(ctx, 122, 266, 58, 40, '#d9c8a9', '#7a4a63', variant, true);

  // Lighthouse on its rocks, right.
  poly(ctx, [[438, 308], [472, 272], [540, 272], [576, 308]], '#3d3557');
  poly(ctx, [[462, 308], [492, 284], [528, 286], [552, 308]], '#4c4270');
  lighthouse(ctx, 507, variant, t);

  // Sea with sun glitter.
  gradientRect(ctx, 0, 305, 600, 100, [[0, '#e8836b'], [0.25, '#7a5a8e'], [1, '#353a6e']]);
  const rand = seeded(41);
  for (let i = 0; i < 90; i++) {
    const x = rand() * 600;
    const y = 310 + rand() * 88;
    const w = 8 + rand() * 26;
    const nearSun = Math.max(0, 1 - Math.abs(x - 158) / 130);
    const shimmer = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.7);
    ctx.fillStyle = nearSun > 0.25
      ? `rgba(255,205,130,${0.25 + 0.45 * nearSun * shimmer})`
      : `rgba(180,190,235,${0.12 + 0.2 * shimmer})`;
    ctx.fillRect(x, y, w, 2.4);
  }
  ellipse(ctx, 158, 312, 46, 5, 'rgba(255,217,138,0.65)');

  // Boats.
  sailboat(ctx, 318, 338, variant);
  fishingBoat(ctx, 112, 362);
  buoy(ctx, 408, 380, variant, t);

  // Dock foreground: planks, posts, lanterns and bunting.
  gradientRect(ctx, 0, 402, 600, 68, [[0, '#6b4a3a'], [1, '#4a3028']]);
  for (let x = 0; x < 600; x += 46) line(ctx, x, 404, x - 8, 470, 'rgba(0,0,0,0.25)', 2);
  line(ctx, 0, 404, 600, 404, '#8a6248', 4);
  for (const x of [26, 190, 356, 566]) rect(ctx, x, 388, 12, 34, '#54382c');
  lanternPost(ctx, 78, variant, false);
  lanternPost(ctx, 522, variant, true);
  bunting(ctx, variant);

  // Crates, a barrel and the harbour cat.
  crate(ctx, 34, 424, 52);
  crate(ctx, 92, 434, 42);
  barrel(ctx, 148, 428);
  ropeCoil(ctx, 238, 452);
  crate(ctx, 424, 432, 62);
  cat(ctx, 455, 432, variant);
  bucket(ctx, 540, 444);
}

function cottage(ctx, x, y, w, h, wall, roof, variant, small = false) {
  rect(ctx, x, y, w, h, wall);
  poly(ctx, [[x - 6, y + 2], [x + w / 2, y - h * 0.52], [x + w + 6, y + 2]], roof);
  rect(ctx, x + w - 16, y - h * 0.44, 9, 18, '#8a7a68');
  const lit = '#ffd98a';
  const dark = '#4a4266';
  // Upper window of the big cottage is the 'window' difference (96, 244):
  // cottage(34,252,74,52) puts it at x+48..62, y-16..-2.
  if (!small) {
    rect(ctx, x + 14, y + 12, 14, 16, lit);
    rect(ctx, x + 48, y - 16, 14, 14, variant.has('window') ? dark : lit);
    line(ctx, x + 55, y - 16, x + 55, y - 2, '#6b5a4a', 2);
    rect(ctx, x + 30, y + 24, 16, h - 24, '#6b4a3a');
    circle(ctx, x + 42, y + 40, 2.4, '#f2c94c');
  } else {
    rect(ctx, x + 10, y + 10, 12, 13, lit);
    rect(ctx, x + 34, y + 10, 12, 13, lit);
    rect(ctx, x + 22, y + 24, 13, h - 24, '#5d4038');
  }
}

function lighthouse(ctx, cx, variant, t) {
  // Beam first, behind the tower, sweeping gently. Missing in the twin.
  if (!variant.has('beam')) {
    const sway = Math.sin(t * 0.5) * 14;
    const grad = ctx.createLinearGradient(cx, 104, cx - 190, 104 + sway);
    grad.addColorStop(0, 'rgba(255,236,170,0.55)');
    grad.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = grad;
    poly(ctx, [[cx - 6, 96], [cx - 195, 78 + sway], [cx - 195, 140 + sway], [cx - 6, 114]], null);
    ctx.fill();
  }
  // Tapered striped tower.
  const top = 118;
  const base = 282;
  for (let i = 0; i < 5; i++) {
    const y1 = top + ((base - top) * i) / 5;
    const y2 = top + ((base - top) * (i + 1)) / 5;
    const w1 = 17 + i * 2.6;
    const w2 = 17 + (i + 1) * 2.6;
    poly(ctx, [[cx - w1, y1], [cx + w1, y1], [cx + w2, y2], [cx - w2, y2]], i % 2 ? '#e8e2d4' : '#c44b4b');
  }
  rect(ctx, cx - 7, 196, 14, 20, '#353a5e'); // tower window
  circle(ctx, cx, 206, 3, '#ffd98a');
  rect(ctx, cx - 9, 252, 18, 30, '#4a3550'); // door
  // Lamp room and cap.
  rect(ctx, cx - 21, 112, 42, 8, '#353a5e');
  rect(ctx, cx - 14, 88, 28, 24, '#2e2a4e');
  glow(ctx, cx, 100, 42, 'rgba(255,236,170,0.55)');
  circle(ctx, cx, 100, 9, '#fff3c4');
  poly(ctx, [[cx - 19, 88], [cx, 66], [cx + 19, 88]], '#353a5e');
  circle(ctx, cx, 63, 4, '#f2c94c');
}

function sailboat(ctx, cx, waterY, variant) {
  // Reflection.
  ellipse(ctx, cx, waterY + 16, 52, 6, 'rgba(40,36,80,0.45)');
  // Hull.
  poly(ctx, [[cx - 52, waterY], [cx + 52, waterY], [cx + 36, waterY + 18], [cx - 34, waterY + 18]], '#7a3b3b');
  rect(ctx, cx - 52, waterY - 5, 104, 7, '#e8dcc3');
  // Mast and sails. Mainsail centre sits near (318, 252).
  line(ctx, cx, waterY - 4, cx, waterY - 128, '#4a3428', 4);
  poly(ctx, [[cx + 5, waterY - 124], [cx + 5, waterY - 12], [cx + 52, waterY - 12]], '#f4eedd');
  poly(ctx, [[cx - 5, waterY - 118], [cx - 5, waterY - 12], [cx - 44, waterY - 12]], '#e8dcc3');
  if (!variant.has('sail')) {
    // Coral stripe across the mainsail.
    poly(ctx, [[cx + 5, waterY - 74], [cx + 30, waterY - 74], [cx + 38, waterY - 52], [cx + 5, waterY - 52]], '#ff7a66');
  }
  poly(ctx, [[cx, waterY - 128], [cx + 20, waterY - 121], [cx, waterY - 114]], '#f2c94c');
  circle(ctx, cx - 24, waterY - 16, 7, '#3a3460'); // sailor's head
  rect(ctx, cx - 31, waterY - 12, 14, 10, '#3f6ea5');
}

function fishingBoat(ctx, cx, waterY) {
  ellipse(ctx, cx, waterY + 14, 48, 5, 'rgba(40,36,80,0.45)');
  poly(ctx, [[cx - 48, waterY], [cx + 48, waterY], [cx + 32, waterY + 16], [cx - 30, waterY + 16]], '#3f6ea5');
  rect(ctx, cx - 48, waterY - 5, 96, 7, '#2e527a');
  rect(ctx, cx - 16, waterY - 30, 34, 26, '#e8dcc3'); // cabin
  poly(ctx, [[cx - 20, waterY - 30], [cx + 1, waterY - 44], [cx + 22, waterY - 30]], '#a34a4a');
  rect(ctx, cx - 9, waterY - 23, 12, 12, '#ffd98a');
  line(ctx, cx + 30, waterY - 4, cx + 30, waterY - 52, '#4a3428', 3);
  glow(ctx, cx + 30, waterY - 56, 20, 'rgba(255,217,138,0.6)');
  circle(ctx, cx + 30, waterY - 56, 5, '#ffe9b0');
  // Fish crates on deck.
  rect(ctx, cx - 42, waterY - 16, 20, 12, '#8a6248');
  ellipse(ctx, cx - 32, waterY - 18, 8, 3.4, '#b9c9d9');
}

function buoy(ctx, x, y, variant, t) {
  const bob = Math.sin(t * 1.8) * 2.5;
  ellipse(ctx, x, y + 14, 22, 4, 'rgba(40,36,80,0.4)');
  const body = variant.has('buoy') ? '#2a9d8f' : '#e5534b';
  poly(ctx, [[x - 13, y + 10 + bob], [x + 13, y + 10 + bob], [x + 8, y - 12 + bob], [x - 8, y - 12 + bob]], body);
  rect(ctx, x - 11, y - 2 + bob, 22, 6, '#f4eedd');
  line(ctx, x, y - 12 + bob, x, y - 24 + bob, '#4a3428', 3);
  circle(ctx, x, y - 27 + bob, 4.5, '#ffd98a');
}

function lanternPost(ctx, x, variant, isRight) {
  line(ctx, x, 406, x, 318, '#3a2c34', 6);
  curve(ctx, x, 318, x + (isRight ? -16 : 16), 306, x + (isRight ? -22 : 22), 320, '#3a2c34', 5);
  const lx = x + (isRight ? -22 : 22);
  const lit = !(isRight && variant.has('lantern'));
  if (lit) glow(ctx, lx, 336, 46, 'rgba(255,205,120,0.55)');
  roundRect(ctx, lx - 9, 322, 18, 26, 4, '#2e2a3e');
  roundRect(ctx, lx - 6, 326, 12, 18, 3, lit ? '#ffd98a' : '#4a4666');
  poly(ctx, [[lx - 12, 322], [lx, 312], [lx + 12, 322]], '#2e2a3e');
}

function bunting(ctx, variant) {
  // String between the lantern posts, sagging to y≈344 at the middle.
  const x1 = 100; const x2 = 500; const yTop = 324; const sag = 30;
  ctx.beginPath();
  ctx.moveTo(x1, yTop);
  ctx.quadraticCurveTo(300, yTop + sag * 2, x2, yTop);
  ctx.strokeStyle = 'rgba(30,26,50,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const colours = ['#ff7a66', '#f2c94c', '#5fe3b3', '#7fd4ff', '#e88bd0'];
  for (let i = 0; i < 11; i++) {
    const u = (i + 0.5) / 11;
    const x = x1 + (x2 - x1) * u;
    const y = yTop + 4 * sag * u * (1 - u); // point on the quadratic string
    let colour = colours[i % colours.length];
    if (i === 5 && variant.has('flag')) colour = '#7a5af8'; // middle flag (300, ~354)
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 20]], colour);
  }
}

function crate(ctx, x, y, size) {
  rect(ctx, x, y, size, size * 0.72, '#8a6248');
  rect(ctx, x, y, size, 6, '#a87c58');
  line(ctx, x + 3, y + size * 0.72 - 3, x + size - 3, y + 6, 'rgba(60,38,24,0.55)', 3);
  line(ctx, x + 3, y + 6, x + size - 3, y + size * 0.72 - 3, 'rgba(60,38,24,0.35)', 3);
}

function barrel(ctx, x, y) {
  ellipse(ctx, x + 17, y, 17, 6, '#9a7050');
  rect(ctx, x, y, 34, 40, '#7c563c');
  ellipse(ctx, x + 17, y + 40, 17, 6, '#6b4a34');
  rect(ctx, x, y + 9, 34, 5, '#4a4a5e');
  rect(ctx, x, y + 27, 34, 5, '#4a4a5e');
}

function ropeCoil(ctx, x, y) {
  for (let r = 20; r > 6; r -= 6) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.38, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#c9a876';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
}

function bucket(ctx, x, y) {
  poly(ctx, [[x - 14, y], [x + 14, y], [x + 10, y + 24], [x - 10, y + 24]], '#5a6a8a');
  ellipse(ctx, x, y, 14, 4, '#7fd4ff');
  curve(ctx, x - 14, y, x, y - 18, x + 14, y, '#3a4666', 2.5);
}

function cat(ctx, x, y, variant) {
  // Sitting cat on the crate; tail curl direction is the difference.
  const fur = '#554e78';
  ellipse(ctx, x, y - 2, 20, 15, fur); // haunches
  ellipse(ctx, x - 2, y - 22, 14, 18, fur); // chest
  circle(ctx, x - 3, y - 44, 13, fur); // head
  poly(ctx, [[x - 14, y - 52], [x - 12, y - 66], [x - 3, y - 55]], fur); // ears
  poly(ctx, [[x + 8, y - 52], [x + 7, y - 66], [x - 2, y - 55]], fur);
  circle(ctx, x - 8, y - 45, 2.2, '#ffd98a'); // eyes
  circle(ctx, x + 2, y - 45, 2.2, '#ffd98a');
  curve(ctx, x - 16, y - 40, x - 24, y - 39, x - 30, y - 41, 'rgba(244,238,221,0.7)', 1.4);
  curve(ctx, x + 10, y - 40, x + 18, y - 39, x + 24, y - 41, 'rgba(244,238,221,0.7)', 1.4);
  rect(ctx, x - 12, y - 34, 18, 5, '#e5534b'); // collar
  circle(ctx, x - 3, y - 27, 3.4, '#f2c94c'); // bell
  if (variant.has('cat')) {
    // Tail wrapped around the front paws.
    curve(ctx, x + 16, y + 4, x + 2, y + 16, x - 20, y + 8, fur, 8);
    circle(ctx, x - 21, y + 8, 5, fur);
  } else {
    // Tail curled up behind, tip near (476, 428) when x=455, y=432.
    curve(ctx, x + 16, y + 2, x + 34, y - 6, x + 24, y - 30, fur, 8);
    circle(ctx, x + 23, y - 32, 5.5, fur);
  }
  ellipse(ctx, x - 10, y + 11, 9, 4.5, fur); // front paws
  ellipse(ctx, x + 6, y + 11, 9, 4.5, fur);
}
