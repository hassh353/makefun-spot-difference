// Scene 2 — Morning Market. Same contract as the other scenes: local
// 600x470 coordinates, `variant` switches on the right twin's differences,
// `t` is shared seconds for gentle motion (fountain, balloons).

import { bird, circle, cloud, curve, ellipse, gradientRect, line, poly, rect, roundRect, seeded } from './paint.js';

export function paintMarket(ctx, variant, t) {
  gradientRect(ctx, 0, 0, 600, 470, [[0, '#aee3f5'], [0.5, '#fdf0d0'], [1, '#f7dcb0']]);
  circle(ctx, 548, 52, 26, '#fff3c4');
  cloud(ctx, 150, 48, 0.65, 'rgba(255,255,255,0.9)');
  cloud(ctx, 420, 66, 0.55, 'rgba(255,255,255,0.85)');
  bird(ctx, 210, 84, 10, '#5a6a8a');
  bird(ctx, 246, 66, 8, '#5a6a8a');

  bakery(ctx, variant);
  clockTower(ctx, variant);
  rightHouses(ctx);
  buntingString(ctx);

  fruitStall(ctx, variant);
  flowerStall(ctx);
  balloons(ctx, variant, t);
  fountain(ctx, variant, t);
  shopper(ctx, 238, 428);
  bicycle(ctx, variant);
  dog(ctx, 250, 438, variant);

  // Cobblestone street in the foreground.
  gradientRect(ctx, 0, 428, 600, 42, [[0, '#cbb59a'], [1, '#a98f72']]);
  const rand = seeded(7);
  for (let i = 0; i < 70; i++) {
    const x = rand() * 600;
    const y = 432 + rand() * 34;
    ellipse(ctx, x, y, 13 + rand() * 10, 4.5, 'rgba(120,95,70,0.35)');
  }
  crateStack(ctx, 16, 438);
  sack(ctx, 566, 446);
}

function bakery(ctx, variant) {
  // Chimney smoke: the middle puff is a difference, near (74, 66).
  circle(ctx, 67, 88, 9, 'rgba(255,255,255,0.85)');
  if (!variant.has('smoke')) circle(ctx, 74, 66, 12, 'rgba(255,255,255,0.8)');
  circle(ctx, 86, 44, 15, 'rgba(255,255,255,0.65)');
  rect(ctx, 56, 92, 20, 34, '#a9705a');
  // Walls and roof.
  rect(ctx, 24, 150, 182, 196, '#f7e3c0');
  poly(ctx, [[14, 152], [115, 102], [216, 152]], '#c45a4a');
  poly(ctx, [[14, 152], [115, 102], [216, 152], [202, 152], [115, 114], [28, 152]], '#a84a3e');
  rect(ctx, 24, 150, 182, 10, '#e8cfa4');
  // Upper windows with flower boxes.
  for (const x of [44, 96, 148]) {
    rect(ctx, x, 162, 30, 34, '#7fb6c9');
    rect(ctx, x, 162, 30, 34, 'rgba(255,255,255,0.18)');
    line(ctx, x + 15, 162, x + 15, 196, '#8a6a4a', 3);
    rect(ctx, x - 3, 196, 36, 9, '#a34a4a');
    for (let i = 0; i < 4; i++) circle(ctx, x + 4 + i * 8, 194, 4, ['#ff7a66', '#f2c94c', '#e88bd0', '#ff7a66'][i]);
  }
  // Door and step.
  roundRect(ctx, 42, 252, 42, 94, 18, '#7a4a3a');
  circle(ctx, 63, 282, 13, '#ffd98a');
  circle(ctx, 76, 304, 3.4, '#f2c94c');
  rect(ctx, 36, 344, 54, 8, '#cbb59a');
  // Big shop window above the stall awning; the cat sits in it (171, 240).
  roundRect(ctx, 140, 208, 64, 56, 8, '#8a6a4a');
  roundRect(ctx, 145, 213, 54, 46, 6, '#ffe9b8');
  for (const y of [228, 248]) {
    line(ctx, 149, y + 6, 195, y + 6, '#c9a876', 3);
    for (let i = 0; i < 3; i++) ellipse(ctx, 157 + i * 16, y, 7, 5, '#d99a55');
  }
  if (!variant.has('window-cat')) {
    const cx = 171; const cy = 244;
    ellipse(ctx, cx, cy + 7, 12, 9, '#4a4266');
    circle(ctx, cx, cy - 8, 9, '#4a4266');
    poly(ctx, [[cx - 8, cy - 14], [cx - 7, cy - 23], [cx - 1, cy - 15]], '#4a4266');
    poly(ctx, [[cx + 8, cy - 14], [cx + 7, cy - 23], [cx + 1, cy - 15]], '#4a4266');
    circle(ctx, cx - 3.4, cy - 9, 1.6, '#ffd98a');
    circle(ctx, cx + 3.4, cy - 9, 1.6, '#ffd98a');
    curve(ctx, cx + 11, cy + 11, cx + 20, cy + 5, cx + 17, cy - 6, '#4a4266', 5);
  }
  // Hanging sign below the upper windows: croissant, or a loaf in the
  // twin (108, 224).
  line(ctx, 86, 196, 86, 206, '#5d4038', 3);
  line(ctx, 130, 196, 130, 206, '#5d4038', 3);
  roundRect(ctx, 80, 204, 56, 40, 8, '#5d4038');
  roundRect(ctx, 85, 209, 46, 30, 6, '#fdf0d0');
  if (variant.has('sign')) {
    ellipse(ctx, 108, 227, 17, 10, '#c9853f');
    for (let i = -1; i <= 1; i++) line(ctx, 108 + i * 8 - 3, 220, 108 + i * 8 + 3, 226, '#8a5a28', 2.4);
  } else {
    curve(ctx, 92, 232, 108, 210, 124, 232, '#c9853f', 9);
    curve(ctx, 96, 228, 108, 216, 120, 228, '#e0a558', 5);
  }
}

function clockTower(ctx, variant) {
  rect(ctx, 262, 96, 76, 250, '#e6d3ae');
  rect(ctx, 262, 96, 76, 12, '#cbb59a');
  for (let y = 150; y < 340; y += 34) line(ctx, 262, y, 338, y, 'rgba(150,120,85,0.35)', 2);
  poly(ctx, [[252, 98], [300, 42], [348, 98]], '#5a7a8a');
  line(ctx, 300, 42, 300, 26, '#5d4038', 3);
  poly(ctx, [[300, 26], [320, 31], [300, 37]], '#ff7a66');
  // Clock face (300, 118); hands move in the twin.
  circle(ctx, 300, 118, 31, '#8a6a4a');
  circle(ctx, 300, 118, 27, '#fff8e6');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, 300 + Math.sin(a) * 22, 118 - Math.cos(a) * 22, i % 3 === 0 ? 2.6 : 1.5, '#5d4038');
  }
  const hourAngle = variant.has('clock') ? (3.4 / 12) * Math.PI * 2 : (9.1 / 12) * Math.PI * 2;
  const minuteAngle = variant.has('clock') ? (25 / 60) * Math.PI * 2 : (5 / 60) * Math.PI * 2;
  line(ctx, 300, 118, 300 + Math.sin(hourAngle) * 14, 118 - Math.cos(hourAngle) * 14, '#3a2c34', 4.5);
  line(ctx, 300, 118, 300 + Math.sin(minuteAngle) * 21, 118 - Math.cos(minuteAngle) * 21, '#3a2c34', 3);
  circle(ctx, 300, 118, 3.4, '#c45a4a');
  // Arched window and door.
  roundRect(ctx, 286, 176, 28, 46, 14, '#7fb6c9');
  line(ctx, 300, 176, 300, 222, '#8a6a4a', 3);
  roundRect(ctx, 282, 272, 36, 74, 17, '#6b4a3a');
  circle(ctx, 310, 310, 3, '#f2c94c');
  // Ivy climbing one corner.
  const rand = seeded(19);
  for (let i = 0; i < 26; i++) {
    circle(ctx, 264 + rand() * 20, 330 - rand() * 130, 5 + rand() * 5, i % 2 ? '#5a9e6f' : '#47855c');
  }
}

function rightHouses(ctx) {
  rect(ctx, 380, 176, 96, 170, '#f3d9c8');
  poly(ctx, [[372, 178], [428, 132], [484, 178]], '#7a5a8e');
  rect(ctx, 496, 196, 88, 150, '#d9e6d0');
  poly(ctx, [[490, 198], [540, 158], [590, 198]], '#a34a4a');
  for (const [x, y] of [[398, 196], [436, 196], [398, 248], [514, 216], [548, 216]]) {
    rect(ctx, x, y, 24, 32, '#8fc3d9');
    line(ctx, x + 12, y, x + 12, y + 32, '#8a6a4a', 2.5);
    rect(ctx, x - 3, y + 32, 30, 7, '#8a6248');
  }
  roundRect(ctx, 420, 292, 34, 54, 14, '#5a7a8a');
  roundRect(ctx, 524, 288, 32, 58, 14, '#7a4a3a');
}

function buntingString(ctx) {
  const x1 = 206; const x2 = 380; const y = 158;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.quadraticCurveTo(293, y + 44, x2, y - 6);
  ctx.strokeStyle = 'rgba(90,70,50,0.7)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const colours = ['#ff7a66', '#f2c94c', '#5fe3b3', '#7fd4ff', '#e88bd0'];
  for (let i = 0; i < 8; i++) {
    const u = (i + 0.5) / 8;
    const x = x1 + (x2 - x1) * u;
    const yy = y + 88 * u * (1 - u) - 6 * u * u;
    poly(ctx, [[x - 9, yy], [x + 9, yy], [x, yy + 16]], colours[i % colours.length]);
  }
}

function stallFrame(ctx, x, w, awningA, awningB, variant) {
  line(ctx, x + 8, 312, x + 8, 424, '#7c563c', 6);
  line(ctx, x + w - 8, 312, x + w - 8, 424, '#7c563c', 6);
  // Striped awning with a scalloped edge.
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    let colour = i % 2 ? awningA : awningB;
    if (variant && i === 3 && variant.has('awning')) colour = '#2a9d8f';
    const sx = x + (w * i) / stripes;
    poly(ctx, [[sx + 6, 272], [sx + w / stripes + 6, 272], [sx + w / stripes, 308], [sx, 308]], colour);
    circle(ctx, sx + w / stripes / 2, 308, w / stripes / 2, colour);
  }
  rect(ctx, x + 2, 266, w + 8, 8, '#7c563c');
  // Counter.
  rect(ctx, x, 368, w, 58, '#a87c58');
  rect(ctx, x - 4, 360, w + 8, 12, '#8a6248');
  for (let px = x + 18; px < x + w; px += 34) line(ctx, px, 374, px, 422, 'rgba(90,60,35,0.4)', 2.5);
}

function fruitStall(ctx, variant) {
  stallFrame(ctx, 28, 200, '#e5534b', '#fdf0d0', variant);
  // Vendor behind the counter.
  circle(ctx, 178, 330, 13, '#e8b08a');
  poly(ctx, [[163, 322], [193, 322], [186, 308], [170, 308]], '#f2c94c'); // straw hat
  ellipse(ctx, 178, 322, 20, 5, '#e8b84a');
  rect(ctx, 164, 342, 28, 24, '#5a7a8a');
  // Crates of fruit on the counter. Apple pile centre near (84, 344).
  fruitCrate(ctx, 40, 336, '#e5534b', variant, true);
  fruitCrate(ctx, 104, 336, '#f2994a', variant, false);
  fruitCrate(ctx, 168, 344, '#8e6cc8', variant, false);
  // Hanging scale.
  line(ctx, 214, 308, 214, 330, '#5d4038', 2.5);
  ellipse(ctx, 214, 336, 16, 5, '#b9c9d9');
  circle(ctx, 208, 330, 6, '#f2c94c');
  circle(ctx, 220, 330, 6, '#f2c94c');
}

function fruitCrate(ctx, x, y, colour, variant, apples) {
  rect(ctx, x, y + 12, 56, 22, '#8a6248');
  line(ctx, x, y + 20, x + 56, y + 20, 'rgba(60,38,24,0.5)', 2.5);
  const rows = [[10, 8], [24, 4], [38, 8], [17, -4], [31, -4], [24, -13]];
  rows.forEach(([dx, dy], i) => {
    let fill = colour;
    if (apples && i === 5) fill = variant.has('apples') ? '#e5534b' : '#7ac74f';
    if (apples && i !== 5) fill = '#e5534b';
    circle(ctx, x + dx + 4, y + dy + 8, 8, fill);
    circle(ctx, x + dx + 1, y + dy + 5, 2.4, 'rgba(255,255,255,0.55)');
  });
}

function flowerStall(ctx) {
  stallFrame(ctx, 372, 200, '#5a9e6f', '#fdf0d0', null);
  // Vendor with a bun.
  circle(ctx, 420, 330, 13, '#c98a5e');
  circle(ctx, 420, 315, 7, '#3a2c34');
  rect(ctx, 406, 342, 28, 24, '#c45a7a');
  // Buckets of flowers.
  const bunches = [
    [396, '#ff7a66'], [448, '#f2c94c'], [500, '#e88bd0'], [544, '#7fd4ff'],
  ];
  for (const [x, colour] of bunches) {
    poly(ctx, [[x - 15, 372], [x + 15, 372], [x + 10, 402], [x - 10, 402]], '#7a8aa0');
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.32;
      const fx = x + Math.cos(a) * 26;
      const fy = 368 + Math.sin(a) * 26;
      line(ctx, x, 372, fx, fy, '#47855c', 2.5);
      circle(ctx, fx, fy, 7, colour);
      circle(ctx, fx, fy, 2.8, '#fff3c4');
    }
  }
  // Potted plants on the ground.
  for (const x of [392, 556]) {
    poly(ctx, [[x - 13, 410], [x + 13, 410], [x + 9, 432], [x - 9, 432]], '#c45a4a');
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.45;
      ellipse(ctx, x + Math.cos(a) * 14, 404 + Math.sin(a) * 14, 9, 5, '#5a9e6f', a);
    }
  }
}

function balloons(ctx, variant, t) {
  // Bunch tied to the flower stall's corner; one balloon is a difference.
  const sway = Math.sin(t * 0.9) * 4;
  const bunch = [
    [522, 196, '#ff7a66'], [548, 178, '#f2c94c'], [566, 206, '#7fd4ff'],
    [536, 222, '#e88bd0'], [558, 238, '#5fe3b3'],
  ];
  bunch.forEach(([x, y, colour], i) => {
    if (i === 1 && variant.has('balloon')) return; // the yellow one escaped
    const bx = x + sway * (0.5 + i * 0.14);
    curve(ctx, 552, 318, (bx + 552) / 2 + 6, (y + 318) / 2, bx, y + 24, 'rgba(90,70,50,0.65)', 1.6);
    ellipse(ctx, bx, y, 17, 21, colour);
    ellipse(ctx, bx - 6, y - 8, 5, 8, 'rgba(255,255,255,0.55)');
    poly(ctx, [[bx - 4, y + 21], [bx + 4, y + 21], [bx, y + 27]], colour);
  });
}

function fountain(ctx, variant, t) {
  // Basin and pedestal; the top ball changes colour in the twin (300, 362).
  ellipse(ctx, 300, 424, 58, 14, '#8aa0b5');
  ellipse(ctx, 300, 418, 58, 14, '#a9bfd2');
  ellipse(ctx, 300, 416, 48, 10, '#7fd4ff');
  rect(ctx, 292, 378, 16, 38, '#8aa0b5');
  ellipse(ctx, 300, 380, 30, 8, '#a9bfd2');
  ellipse(ctx, 300, 378, 24, 6, '#7fd4ff');
  rect(ctx, 296, 360, 8, 18, '#8aa0b5');
  circle(ctx, 300, 354, 9, variant.has('fountain') ? '#e88bd0' : '#f2c94c');
  // Falling water arcs, identical in both panels.
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const reach = 22 + i * 9;
      const drop = 30 + i * 12 + Math.sin(t * 3 + i) * 1.5;
      curve(ctx, 300, 362, 300 + dir * reach, 362 + drop * 0.3, 300 + dir * (reach + 8), 362 + drop + 22,
        'rgba(127,212,255,0.75)', 2.4);
    }
  }
  ellipse(ctx, 276, 414, 10, 3, 'rgba(255,255,255,0.7)');
  ellipse(ctx, 326, 420, 12, 3, 'rgba(255,255,255,0.6)');
}

function shopper(ctx, x, groundY) {
  circle(ctx, x, groundY - 78, 12, '#e8b08a');
  ellipse(ctx, x, groundY - 88, 17, 6, '#e88bd0'); // sun hat
  poly(ctx, [[x - 13, groundY - 64], [x + 13, groundY - 64], [x + 18, groundY - 8], [x - 18, groundY - 8]], '#7a5af8');
  line(ctx, x - 12, groundY - 56, x - 26, groundY - 30, '#e8b08a', 7);
  line(ctx, x + 12, groundY - 56, x + 24, groundY - 34, '#e8b08a', 7);
  // Shopping basket with a baguette.
  poly(ctx, [[x - 40, groundY - 30], [x - 14, groundY - 30], [x - 18, groundY - 8], [x - 36, groundY - 8]], '#c9a876');
  line(ctx, x - 34, groundY - 30, x - 44, groundY - 52, '#d99a55', 8);
  circle(ctx, x - 22, groundY - 32, 6, '#7ac74f');
  ellipse(ctx, x - 8, groundY - 2, 8, 4, '#5d4038');
  ellipse(ctx, x + 9, groundY - 2, 8, 4, '#5d4038');
}

function bicycle(ctx, variant) {
  // Leaning by the flower stall; basket flowers change colour (490, 374).
  const frame = '#c44b6b';
  for (const [x, y] of [[462, 428], [534, 428]]) {
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.strokeStyle = '#3a3550';
    ctx.lineWidth = 4;
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      line(ctx, x, y, x + Math.cos(a) * 22, y + Math.sin(a) * 22, 'rgba(120,130,150,0.8)', 1.6);
    }
    circle(ctx, x, y, 4, '#8a94a8');
  }
  line(ctx, 462, 428, 494, 392, frame, 5);
  line(ctx, 494, 392, 528, 396, frame, 5);
  line(ctx, 528, 396, 534, 428, frame, 5);
  line(ctx, 494, 392, 498, 428, frame, 5);
  line(ctx, 462, 428, 498, 428, frame, 4);
  line(ctx, 488, 392, 484, 380, '#3a3550', 4); // seat post
  ellipse(ctx, 482, 378, 12, 4.5, '#5d4038'); // saddle
  line(ctx, 528, 396, 534, 378, '#3a3550', 4); // handlebar stem
  curve(ctx, 524, 376, 534, 368, 544, 376, '#3a3550', 4);
  // Front basket with flowers.
  poly(ctx, [[512, 388], [546, 388], [540, 410], [518, 410]], '#c9a876');
  line(ctx, 514, 398, 544, 398, 'rgba(120,85,45,0.6)', 2.5);
  const flower = variant.has('basket') ? '#7fd4ff' : '#ff7a66';
  for (const [dx, dy] of [[518, 382], [529, 376], [540, 382], [524, 386], [535, 386]]) {
    circle(ctx, dx, dy, 6.5, flower);
    circle(ctx, dx, dy, 2.4, '#fff3c4');
  }
}

function dog(ctx, x, y, variant) {
  // Standing dog facing left; its flank spot is a difference (250, 430).
  const fur = '#e8dcc3';
  ellipse(ctx, x, y - 18, 30, 17, fur); // body
  if (!variant.has('dog')) ellipse(ctx, x + 4, y - 22, 13, 10, '#a9705a'); // spot
  circle(ctx, x - 34, y - 32, 15, fur); // head
  ellipse(ctx, x - 46, y - 26, 10, 7, fur); // muzzle
  circle(ctx, x - 54, y - 28, 3.6, '#3a2c34'); // nose
  circle(ctx, x - 36, y - 36, 2.6, '#3a2c34'); // eye
  ellipse(ctx, x - 26, y - 38, 7, 13, '#a9705a', 0.5); // floppy ear
  curve(ctx, x + 28, y - 28, x + 44, y - 44, x + 40, y - 58, fur, 8); // tail up
  for (const dx of [-20, -8, 14, 24]) rect(ctx, x + dx - 4, y - 12, 8, 16, fur);
  for (const dx of [-20, -8, 14, 24]) ellipse(ctx, x + dx, y + 5, 6, 3.4, '#d9c8a9');
  curve(ctx, x - 24, y - 22, x - 16, y - 16, x - 24, y - 12, '#e5534b', 6); // collar
}

function crateStack(ctx, x, y) {
  rect(ctx, x, y, 44, 30, '#8a6248');
  rect(ctx, x + 6, y - 24, 36, 26, '#a87c58');
  line(ctx, x + 4, y + 26, x + 40, y + 4, 'rgba(60,38,24,0.5)', 3);
}

function sack(ctx, x, y) {
  ellipse(ctx, x, y, 20, 24, '#c9b18a');
  poly(ctx, [[x - 8, y - 20], [x + 8, y - 20], [x + 3, y - 32], [x - 3, y - 32]], '#b39a72');
  ellipse(ctx, x, y - 4, 12, 8, 'rgba(150,120,80,0.5)');
}
