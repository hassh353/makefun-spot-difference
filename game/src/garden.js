// Scene 3 — The Night Garden. Same contract as the other scenes: local
// 600x470 coordinates, `variant` switches on the right twin's differences,
// `t` is shared seconds for gentle motion (fireflies, pond sparkle).

import { circle, curve, ellipse, glow, gradientRect, line, poly, rect, roundRect, seeded, star } from './paint.js';

export function paintGarden(ctx, variant, t) {
  gradientRect(ctx, 0, 0, 600, 470, [[0, '#141433'], [0.55, '#26305e'], [1, '#1d2b45']]);

  // Scattered stars (seeded, so both twins match) and one constellation.
  const rand = seeded(23);
  for (let i = 0; i < 110; i++) {
    const x = rand() * 600;
    const y = rand() * 250;
    const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.8 + i * 2.3));
    circle(ctx, x, y, rand() * 1.7 + 0.5, `rgba(255,248,220,${0.35 + 0.6 * twinkle})`);
  }
  constellation(ctx, variant);
  moon(ctx, variant);

  // Rolling hills and the cottage.
  poly(ctx, [[0, 470], [0, 330], [150, 300], [330, 330], [470, 305], [600, 335], [600, 470]], '#23402f');
  poly(ctx, [[0, 470], [0, 385], [200, 360], [420, 382], [600, 368], [600, 470]], '#1b3327');
  cottage(ctx, variant);
  telescope(ctx, variant);
  bigTree(ctx, variant);
  stringLights(ctx, variant, t);
  fence(ctx, variant);
  pond(ctx, variant, t);
  fox(ctx, 392, 432, variant);
  mushrooms(ctx, variant);
  fireflies(ctx, variant, t);
  foregroundPlants(ctx);
}

function constellation(ctx, variant) {
  // A little ladle of stars; the middle star is a difference (122, 88).
  const points = [[58, 62], [90, 84], [122, 88], [152, 68], [182, 94], [210, 82]];
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.strokeStyle = 'rgba(180,200,255,0.4)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  points.forEach(([x, y], i) => {
    if (i === 2 && variant.has('constellation')) return;
    glow(ctx, x, y, 13, 'rgba(200,220,255,0.5)');
    star(ctx, x, y, 6, '#fff8dc');
  });
}

function moon(ctx, variant) {
  glow(ctx, 502, 80, 95, 'rgba(255,243,196,0.4)');
  circle(ctx, 502, 80, 42, '#f7ecc8');
  circle(ctx, 488, 96, 9, '#e6d7ae');
  circle(ctx, 522, 94, 6.5, '#e6d7ae');
  if (!variant.has('moon')) circle(ctx, 514, 66, 8, '#e6d7ae'); // crater (514, 66)
  circle(ctx, 492, 62, 5, '#e6d7ae');
  // Sleepy face.
  curve(ctx, 484, 80, 490, 85, 496, 80, '#c9b384', 2.4);
  curve(ctx, 508, 80, 514, 85, 520, 80, '#c9b384', 2.4);
  curve(ctx, 496, 94, 502, 98, 508, 94, '#c9b384', 2.4);
  ellipse(ctx, 482, 90, 6, 4, 'rgba(240,170,150,0.55)');
  ellipse(ctx, 522, 90, 6, 4, 'rgba(240,170,150,0.55)');
}

function cottage(ctx, variant) {
  // Chimney with a curl of smoke.
  rect(ctx, 164, 218, 20, 42, '#6b5a6e');
  circle(ctx, 176, 204, 9, 'rgba(220,225,245,0.5)');
  circle(ctx, 190, 186, 12, 'rgba(220,225,245,0.38)');
  circle(ctx, 208, 166, 15, 'rgba(220,225,245,0.26)');
  // Walls, thatched roof, door.
  rect(ctx, 48, 282, 156, 104, '#e9dcc0');
  poly(ctx, [[36, 286], [126, 226], [216, 286]], '#8a5a44');
  poly(ctx, [[36, 286], [126, 226], [216, 286], [200, 286], [126, 240], [52, 286]], '#75503c');
  for (let i = 0; i < 7; i++) line(ctx, 58 + i * 22, 278, 70 + i * 19, 256, 'rgba(60,38,24,0.35)', 2.5);
  roundRect(ctx, 66, 322, 40, 64, 18, '#6b4a3a');
  circle(ctx, 86, 344, 11, '#ffd98a');
  circle(ctx, 98, 356, 3.2, '#f2c94c');
  // Round window (126, 298): curtains open, or closed in the twin.
  circle(ctx, 126, 298, 25, '#8a6a4a');
  circle(ctx, 126, 298, 21, '#ffd98a');
  if (variant.has('window')) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(126, 298, 21, 0, Math.PI * 2);
    ctx.clip();
    rect(ctx, 105, 277, 42, 42, '#c45a7a');
    for (let x = 110; x < 148; x += 8) line(ctx, x, 277, x, 319, 'rgba(120,40,70,0.5)', 3);
    ctx.restore();
  } else {
    poly(ctx, [[105, 282], [120, 290], [118, 314], [106, 310]], '#c45a7a');
    poly(ctx, [[147, 282], [132, 290], [134, 314], [146, 310]], '#c45a7a');
    circle(ctx, 126, 300, 5, '#fff3c4'); // lamp inside
  }
  line(ctx, 126, 277, 126, 319, '#8a6a4a', 3);
  // Square window and flower box.
  rect(ctx, 158, 318, 32, 36, '#ffd98a');
  line(ctx, 174, 318, 174, 354, '#8a6a4a', 3);
  rect(ctx, 154, 354, 40, 9, '#a34a4a');
  for (let i = 0; i < 4; i++) circle(ctx, 161 + i * 9, 352, 4.2, ['#ff7a66', '#e88bd0', '#f2c94c', '#ff7a66'][i]);
  // Path of stepping stones.
  for (const [x, y, r] of [[86, 398, 15], [104, 418, 17], [128, 440, 19]]) {
    ellipse(ctx, x, y, r, r * 0.36, '#9aa5b5');
    ellipse(ctx, x - 3, y - 2, r * 0.6, r * 0.2, '#b9c4d4');
  }
}

function telescope(ctx, variant) {
  // On the hill crest; the tube aims higher in the twin (332, 282).
  const pivotX = 322; const pivotY = 312;
  line(ctx, pivotX, pivotY, pivotX - 26, pivotY + 52, '#8a6a4a', 6);
  line(ctx, pivotX, pivotY, pivotX + 26, pivotY + 52, '#8a6a4a', 6);
  line(ctx, pivotX, pivotY, pivotX + 2, pivotY + 54, '#75503c', 6);
  const angle = variant.has('telescope') ? -1.02 : -0.62; // radians from horizontal
  const len = 78;
  const tipX = pivotX + Math.cos(angle) * len;
  const tipY = pivotY + Math.sin(angle) * len;
  const tailX = pivotX - Math.cos(angle) * 26;
  const tailY = pivotY - Math.sin(angle) * 26;
  line(ctx, tailX, tailY, tipX, tipY, '#b08a4a', 17);
  line(ctx, tailX, tailY, tipX, tipY, '#c9a25e', 11);
  const rimX = pivotX + Math.cos(angle) * (len - 14);
  const rimY = pivotY + Math.sin(angle) * (len - 14);
  line(ctx, rimX, rimY, tipX, tipY, '#7a5a8e', 19);
  circle(ctx, tipX, tipY, 8, '#aee3f5');
  circle(ctx, tailX, tailY, 6, '#5d4038');
  circle(ctx, pivotX, pivotY, 8, '#5d4038');
  // A star chart and stool beside it.
  rect(ctx, 268, 344, 30, 22, '#f4eedd');
  star(ctx, 278, 353, 4, '#7a5af8');
  star(ctx, 290, 359, 3, '#e88bd0');
  rect(ctx, 352, 348, 26, 7, '#8a6a4a');
  line(ctx, 356, 355, 354, 370, '#75503c', 4);
  line(ctx, 374, 355, 376, 370, '#75503c', 4);
}

function bigTree(ctx, variant) {
  // Trunk and canopy on the right; the owl roosts on a branch (452, 198).
  poly(ctx, [[512, 400], [524, 290], [540, 290], [552, 400]], '#4a3628');
  line(ctx, 530, 320, 452, 262, '#4a3628', 13);
  line(ctx, 532, 300, 580, 252, '#4a3628', 11);
  line(ctx, 528, 288, 470, 226, '#4a3628', 10);
  const blobs = [[532, 196, 72], [468, 228, 48], [588, 232, 46], [500, 158, 52], [566, 160, 48]];
  for (const [x, y, r] of blobs) circle(ctx, x, y, r, '#26503a');
  for (const [x, y, r] of blobs) circle(ctx, x - r * 0.25, y - r * 0.25, r * 0.55, '#2f6247');
  const rand = seeded(31);
  for (let i = 0; i < 26; i++) {
    const [bx, by, br] = blobs[i % blobs.length];
    circle(ctx, bx + (rand() - 0.5) * br * 1.5, by + (rand() - 0.5) * br * 1.3, 3.2, '#e88bd0');
  }
  // Rope swing.
  line(ctx, 470, 232, 462, 322, '#c9a876', 3);
  line(ctx, 492, 240, 490, 322, '#c9a876', 3);
  rect(ctx, 454, 322, 44, 8, '#8a6248');
  owl(ctx, 452, 210, variant);
}

function owl(ctx, x, y, variant) {
  ellipse(ctx, x, y + 12, 17, 22, '#8a6a8e'); // body
  ellipse(ctx, x, y + 18, 11, 15, '#d9c8e0'); // belly
  circle(ctx, x, y - 12, 15, '#8a6a8e'); // head
  poly(ctx, [[x - 13, y - 22], [x - 11, y - 34], [x - 3, y - 24]], '#8a6a8e');
  poly(ctx, [[x + 13, y - 22], [x + 11, y - 34], [x + 3, y - 24]], '#8a6a8e');
  circle(ctx, x - 6, y - 13, 6.5, '#f4eedd');
  circle(ctx, x + 6, y - 13, 6.5, '#f4eedd');
  if (variant.has('owl')) {
    curve(ctx, x - 10, y - 13, x - 6, y - 9, x - 2, y - 13, '#3a2c4e', 2.4); // closed eyes
    curve(ctx, x + 2, y - 13, x + 6, y - 9, x + 10, y - 13, '#3a2c4e', 2.4);
  } else {
    circle(ctx, x - 6, y - 13, 3.2, '#2e2a4e');
    circle(ctx, x + 6, y - 13, 3.2, '#2e2a4e');
    circle(ctx, x - 7, y - 14.5, 1.1, '#ffffff');
    circle(ctx, x + 5, y - 14.5, 1.1, '#ffffff');
  }
  poly(ctx, [[x - 3.4, y - 6], [x + 3.4, y - 6], [x, y - 1]], '#f2994a'); // beak
  ellipse(ctx, x - 16, y + 12, 7, 16, '#755a7e', 0.35); // wings
  ellipse(ctx, x + 16, y + 12, 7, 16, '#755a7e', -0.35);
  line(ctx, x - 7, y + 34, x - 7, y + 39, '#f2994a', 3);
  line(ctx, x + 7, y + 34, x + 7, y + 39, '#f2994a', 3);
}

function stringLights(ctx, variant, t) {
  // From the cottage eave to the tree; the middle bulb is a difference.
  const x1 = 196; const y1 = 262; const x2 = 452; const y2 = 244; const sag = 26;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.strokeStyle = 'rgba(20,18,40,0.85)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const colours = ['#ffd98a', '#ff9d8a', '#a8e6c9', '#a8d8ff', '#f0b8e0'];
  for (let i = 0; i < 9; i++) {
    const u = (i + 0.5) / 9;
    const x = x1 + (x2 - x1) * u;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag * 2) + u * u * y2;
    const dark = i === 4 && variant.has('bulb');
    line(ctx, x, y, x, y + 7, '#2e2a4e', 2.5);
    if (!dark) glow(ctx, x, y + 13, 17, 'rgba(255,217,138,0.45)');
    circle(ctx, x, y + 13, 5.5, dark ? '#4a4666' : colours[i % colours.length]);
  }
}

function fence(ctx, variant) {
  // Picket fence across the middle ground; one picket shrank (252, 380).
  line(ctx, 196, 384, 452, 376, '#8a7a68', 5);
  line(ctx, 196, 402, 452, 394, '#8a7a68', 5);
  for (let x = 204; x <= 444; x += 24) {
    const y = 372 - (x - 204) * 0.033;
    const h = variant.has('picket') && x === 252 ? 26 : 44;
    poly(ctx, [[x - 6, y + 44], [x - 6, y + 44 - h + 8], [x, y + 44 - h], [x + 6, y + 44 - h + 8], [x + 6, y + 44]], '#a8937a');
  }
}

function pond(ctx, variant, t) {
  ellipse(ctx, 222, 436, 158, 32, '#2a4a72');
  ellipse(ctx, 222, 432, 150, 28, '#35608e');
  // Moonlight path and sparkles.
  const rand = seeded(53);
  for (let i = 0; i < 34; i++) {
    const x = 90 + rand() * 270;
    const y = 414 + rand() * 38;
    const shimmer = 0.5 + 0.5 * Math.sin(t * 2 + i * 2.1);
    ctx.fillStyle = `rgba(200,225,255,${0.15 + 0.4 * shimmer})`;
    ctx.fillRect(x, y, 7 + rand() * 16, 2);
  }
  ellipse(ctx, 330, 428, 26, 5, 'rgba(247,236,200,0.5)');
  // Lily pads; the flower changes colour (182, 418), the frog hops off.
  lilyPad(ctx, 150, 438, 24);
  lilyPad(ctx, 214, 448, 19);
  lilyPad(ctx, 288, 438, 22);
  lilyPad(ctx, 116, 424, 15);
  const petal = variant.has('lily') ? '#ffffff' : '#f0a8c8';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ellipse(ctx, 182 + Math.cos(a) * 8, 418 + Math.sin(a) * 4.5, 8, 5, petal, a * 0.4);
  }
  circle(ctx, 182, 418, 4.5, '#ffd98a');
  if (!variant.has('frog')) frog(ctx, 288, 430);
  // Reeds at the bank.
  for (const x of [66, 80, 368, 382]) {
    curve(ctx, x, 448, x - 4, 416, x - 10, 398, '#3f7a52', 4);
    curve(ctx, x + 8, 448, x + 12, 420, x + 18, 404, '#35684a', 4);
    ellipse(ctx, x - 9, 396, 4, 10, '#8a6248');
  }
}

function lilyPad(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.ellipse(x, y, r, r * 0.42, 0, 0.5, Math.PI * 2 - 0.5);
  ctx.closePath();
  ctx.fillStyle = '#3f8a5c';
  ctx.fill();
  line(ctx, x, y, x + r * 0.7, y - r * 0.2, 'rgba(20,60,35,0.5)', 2);
}

function frog(ctx, x, y) {
  ellipse(ctx, x, y, 15, 10, '#5ab87a');
  circle(ctx, x - 8, y - 10, 6, '#5ab87a');
  circle(ctx, x + 8, y - 10, 6, '#5ab87a');
  circle(ctx, x - 8, y - 11, 3.4, '#ffffff');
  circle(ctx, x + 8, y - 11, 3.4, '#ffffff');
  circle(ctx, x - 8, y - 11, 1.8, '#1d2b1d');
  circle(ctx, x + 8, y - 11, 1.8, '#1d2b1d');
  curve(ctx, x - 7, y + 1, x, y + 5, x + 7, y + 1, '#2e6b44', 2.2);
  ellipse(ctx, x - 15, y + 7, 8, 4, '#4aa068');
  ellipse(ctx, x + 15, y + 7, 8, 4, '#4aa068');
  ellipse(ctx, x, y + 4, 8, 5, '#cdeac9');
}

function fox(ctx, x, y, variant) {
  // Sitting fox; its tail tip loses the white in the twin (428, 418).
  const fur = '#e07a3f';
  // Tail sweeping round the side, tip at the right.
  curve(ctx, x + 8, y + 16, x + 42, y + 22, x + 44, y - 8, fur, 17);
  circle(ctx, x + 43, y - 12, 10, variant.has('fox') ? fur : '#f7efe0');
  ellipse(ctx, x, y, 22, 26, fur); // body
  ellipse(ctx, x - 4, y + 8, 13, 17, '#f7efe0'); // chest
  circle(ctx, x - 6, y - 34, 17, fur); // head
  poly(ctx, [[x - 20, y - 44], [x - 19, y - 62], [x - 8, y - 48]], fur);
  poly(ctx, [[x + 8, y - 44], [x + 10, y - 62], [x - 1, y - 48]], fur);
  poly(ctx, [[x - 18, y - 47], [x - 17, y - 57], [x - 11, y - 48]], '#5d4038');
  poly(ctx, [[x + 7, y - 47], [x + 8, y - 57], [x + 2, y - 48]], '#5d4038');
  poly(ctx, [[x - 22, y - 28], [x - 6, y - 20], [x + 8, y - 28], [x - 7, y - 14]], '#f7efe0'); // muzzle
  circle(ctx, x - 7, y - 19, 3.6, '#2e2a2e');
  circle(ctx, x - 14, y - 36, 2.6, '#2e2a2e');
  circle(ctx, x + 1, y - 36, 2.6, '#2e2a2e');
  rect(ctx, x - 16, y + 12, 9, 20, fur); // front legs
  rect(ctx, x - 2, y + 12, 9, 20, fur);
  ellipse(ctx, x - 12, y + 33, 8, 4, '#5d4038');
  ellipse(ctx, x + 2, y + 33, 8, 4, '#5d4038');
}

function mushrooms(ctx, variant) {
  // Cluster bottom-right; the big cap loses its spots (524, 436).
  mushroom(ctx, 556, 452, 15, '#e88bd0', true);
  mushroom(ctx, 524, 448, 21, '#e5534b', !variant.has('mushroom'));
  mushroom(ctx, 496, 456, 12, '#f2994a', true);
}

function mushroom(ctx, x, y, r, cap, spots) {
  rect(ctx, x - r * 0.32, y - r * 0.7, r * 0.64, r * 0.75, '#f0e4cc');
  ctx.beginPath();
  ctx.ellipse(x, y - r * 0.62, r, r * 0.72, 0, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = cap;
  ctx.fill();
  if (spots) {
    circle(ctx, x - r * 0.42, y - r * 0.95, r * 0.2, '#fff8e6');
    circle(ctx, x + r * 0.1, y - r * 1.12, r * 0.24, '#fff8e6');
    circle(ctx, x + r * 0.52, y - r * 0.85, r * 0.16, '#fff8e6');
  }
}

function fireflies(ctx, variant, t) {
  const rand = seeded(67);
  for (let i = 0; i < 22; i++) {
    const x = 40 + rand() * 520;
    const y = 270 + rand() * 170;
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.7 + i * 2.9);
    if (pulse > 0.25) glow(ctx, x, y, 9, `rgba(255,240,160,${0.35 * pulse})`);
    circle(ctx, x, y, 1.9, `rgba(255,244,180,${0.4 + 0.6 * pulse})`);
  }
  // One big firefly by the swing is a difference (418, 302).
  if (!variant.has('firefly')) {
    const bobY = 302 + Math.sin(t * 1.4) * 3;
    glow(ctx, 418, bobY, 24, 'rgba(255,240,160,0.65)');
    ellipse(ctx, 418, bobY, 6, 8, '#ffe98a');
    ellipse(ctx, 411, bobY - 6, 7, 3.6, 'rgba(230,240,255,0.75)', -0.6);
    ellipse(ctx, 425, bobY - 6, 7, 3.6, 'rgba(230,240,255,0.75)', 0.6);
    circle(ctx, 418, bobY - 8, 3.6, '#5d5040');
  }
}

function foregroundPlants(ctx) {
  const rand = seeded(71);
  for (let i = 0; i < 46; i++) {
    const x = rand() * 600;
    const y = 420 + rand() * 46;
    if (x > 60 && x < 390 && y > 404) continue; // keep the pond clear
    curve(ctx, x, y, x - 3, y - 12, x - 7, y - 18, '#2f6247', 2.6);
    curve(ctx, x + 4, y, x + 6, y - 11, x + 11, y - 15, '#35684a', 2.6);
    if (i % 5 === 0) circle(ctx, x, y - 16, 3.4, ['#e88bd0', '#ffd98a', '#a8d8ff'][i % 3]);
  }
}
