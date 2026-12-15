// Rendering the frame around the pictures: header with the remaining
// counter, timer bar, the two panels with found markers, footer progress
// dots and buttons, and the title / pause / clear overlays. Pure drawing —
// game rules live in main.js, which also reads the button rectangles here
// so clicks always match what is on screen.

import { DISPLAY_FONT, FIELD, FONT, LEVELS, PALETTE, PANEL } from './config.js';
import { SCENES } from './scenes.js';
import { circle, glow, gradientRect, line, roundRect, star } from './paint.js';

export function footerButtons(state) {
  const y = 664;
  return [
    { id: 'hint', x: 28, y, w: 168, h: 42, label: `Hint (${state.hintsLeft})  [H]`, enabled: state.screen === 'playing' && state.hintsLeft > 0 },
    { id: 'pause', x: 208, y, w: 132, h: 42, label: state.screen === 'paused' ? 'Resume  [P]' : 'Pause  [P]', enabled: state.screen === 'playing' || state.screen === 'paused' },
    { id: 'restart', x: 352, y, w: 150, h: 42, label: 'Restart  [R]', enabled: state.screen !== 'title' },
    { id: 'sound', x: 514, y, w: 140, h: 42, label: state.muted ? 'Sound off  [M]' : 'Sound on  [M]', enabled: true },
  ];
}

export function overlayButton(state) {
  if (state.screen === 'title') return { id: 'start', x: 490, y: 492, w: 300, h: 58, label: 'Start hunting' };
  if (state.screen === 'clear') return { id: 'next', x: 490, y: 486, w: 300, h: 58, label: 'Next scene' };
  if (state.screen === 'timeup') return { id: 'retry', x: 490, y: 486, w: 300, h: 58, label: 'Try this scene again' };
  if (state.screen === 'victory') return { id: 'again', x: 490, y: 500, w: 300, h: 58, label: 'Play again' };
  if (state.screen === 'paused') return { id: 'resume', x: 490, y: 420, w: 300, h: 58, label: 'Resume' };
  return null;
}

export function drawGame(ctx, state, now) {
  drawBackdrop(ctx);
  drawHeader(ctx, state, now);
  drawPanels(ctx, state, now);
  drawFooter(ctx, state, now);
  if (state.screen !== 'playing') drawOverlay(ctx, state, now);
  if (state.timeLeft <= 30 && state.screen === 'playing') drawDangerFrame(ctx, now);
}

function drawBackdrop(ctx) {
  gradientRect(ctx, 0, 0, FIELD.width, FIELD.height, [[0, PALETTE.backdrop2], [1, PALETTE.backdrop]]);
  glow(ctx, 180, 60, 260, 'rgba(122,90,248,0.16)');
  glow(ctx, 1120, 660, 280, 'rgba(255,122,102,0.10)');
}

function text(ctx, value, x, y, size, colour, align = 'left', weight = 600, font = FONT) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = colour;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function drawHeader(ctx, state, now) {
  const level = LEVELS[state.levelIndex];
  const total = SCENES[level.id].differences.length;
  const found = state.found.size;
  const remain = total - found;

  text(ctx, 'Twin Pictures', 28, 30, 27, PALETTE.ink, 'left', 700, DISPLAY_FONT);
  text(ctx, `Scene ${state.levelIndex + 1} of 3 · ${level.name}`, 28, 62, 17, PALETTE.muted);

  // The counter the whole game is about, big in the middle.
  roundRect(ctx, 400, 12, 480, 66, 33, 'rgba(23,20,43,0.72)');
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(400, 12, 480, 66, 33);
  ctx.stroke();
  const pulse = remain > 0 && remain <= 3 && state.screen === 'playing'
    ? 1 + 0.05 * Math.sin(now * 6) : 1;
  ctx.save();
  ctx.translate(640, 45);
  ctx.scale(pulse, pulse);
  text(ctx, `${found} of ${total} found — ${remain} remain`, 0, 0, 31, remain === 0 ? PALETTE.mint : PALETTE.gold, 'center', 800);
  ctx.restore();

  text(ctx, `Score ${state.score}`, 1252, 30, 25, PALETTE.ink, 'right', 800);
  const secs = Math.max(0, Math.ceil(state.timeLeft));
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  text(ctx, clock, 1252, 62, 21, state.timeLeft <= 30 ? PALETTE.danger : PALETTE.muted, 'right', 700);

  // Timer bar.
  const frac = Math.max(0, Math.min(1, state.timeLeft / level.seconds));
  roundRect(ctx, 28, 88, 1224, 9, 4.5, 'rgba(255,255,255,0.12)');
  if (frac > 0) {
    roundRect(ctx, 28, 88, 1224 * frac, 9, 4.5,
      state.timeLeft <= 30 ? PALETTE.danger : state.timeLeft <= 60 ? '#f2994a' : PALETTE.mint);
  }
}

function drawPanels(ctx, state, now) {
  const level = LEVELS[state.levelIndex];
  const scene = SCENES[level.id];
  const allIds = new Set(scene.differences.map((d) => d.id));
  drawPanel(ctx, PANEL.leftX, 'Original', () => scene.paint(ctx, new Set(), state.t));
  drawPanel(ctx, PANEL.rightX, 'The twin', () => scene.paint(ctx, allIds, state.t));

  // Hint region, dashed and breathing, on both pictures.
  if (state.hint && now < state.hint.until) {
    const r = 74 - 14 * Math.sin(now * 5);
    for (const px of [PANEL.leftX, PANEL.rightX]) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px, PANEL.y, PANEL.w, PANEL.h, 14);
      ctx.clip();
      ctx.setLineDash([10, 8]);
      ctx.strokeStyle = PALETTE.sky;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(px + state.hint.x, PANEL.y + state.hint.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Found markers ring the difference in both pictures. When time runs
  // out, the ones that stayed hidden are revealed in coral.
  for (const diff of scene.differences) {
    if (!state.found.has(diff.id)) {
      if (state.screen === 'timeup') {
        for (const px of [PANEL.leftX, PANEL.rightX]) {
          ctx.beginPath();
          ctx.arc(px + diff.x, PANEL.y + diff.y, 31, 0, Math.PI * 2);
          ctx.strokeStyle = PALETTE.coral;
          ctx.lineWidth = 4.5;
          ctx.setLineDash([9, 7]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      continue;
    }
    const age = now - (state.foundAt[diff.id] ?? 0);
    const pop = age < 0.45 ? 1 + 0.55 * Math.sin((age / 0.45) * Math.PI) : 1;
    for (const px of [PANEL.leftX, PANEL.rightX]) {
      marker(ctx, px + diff.x, PANEL.y + diff.y, 31 * pop);
    }
  }

  // Wrong-click ripples and floating score popups.
  for (const fx of state.effects) {
    const age = now - fx.started;
    if (fx.type === 'wrong') {
      const px = fx.panel === 0 ? PANEL.leftX : PANEL.rightX;
      const x = px + fx.x; const y = PANEL.y + fx.y;
      ctx.strokeStyle = `rgba(255,93,93,${Math.max(0, 1 - age / 0.7)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, y, 12 + age * 46, 0, Math.PI * 2);
      ctx.stroke();
      line(ctx, x - 11, y - 11, x + 11, y + 11, PALETTE.danger, 5);
      line(ctx, x + 11, y - 11, x - 11, y + 11, PALETTE.danger, 5);
    } else if (fx.type === 'float') {
      const px = fx.panel === 0 ? PANEL.leftX : PANEL.rightX;
      text(ctx, fx.label, px + fx.x, PANEL.y + fx.y - 44 - age * 42, 24,
        `rgba(95,227,179,${Math.max(0, 1 - age / 1.2)})`, 'center', 800);
    }
  }

  // Keyboard crosshair.
  if (state.crosshair.visible && state.screen === 'playing') {
    const px = state.crosshair.panel === 0 ? PANEL.leftX : PANEL.rightX;
    const x = px + state.crosshair.x;
    const y = PANEL.y + state.crosshair.y;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, x - 26, y, x - 9, y, '#ffffff', 2.5);
    line(ctx, x + 9, y, x + 26, y, '#ffffff', 2.5);
    line(ctx, x, y - 26, x, y - 9, '#ffffff', 2.5);
    line(ctx, x, y + 9, x, y + 26, '#ffffff', 2.5);
    circle(ctx, x, y, 2.6, PALETTE.coral);
  }
}

function drawPanel(ctx, px, label, paint) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, px, PANEL.y, PANEL.w, PANEL.h, 14, PALETTE.panel);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.clip();
  ctx.translate(px, PANEL.y);
  paint();
  ctx.restore();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(px, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.stroke();
  // Label tab.
  roundRect(ctx, px + 14, PANEL.y + 12, label === 'Original' ? 96 : 86, 30, 15, 'rgba(23,20,43,0.68)');
  text(ctx, label, px + 14 + (label === 'Original' ? 48 : 43), PANEL.y + 28, 16, PALETTE.ink, 'center', 700);
}

function marker(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(23,20,43,0.75)';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.mint;
  ctx.lineWidth = 4.5;
  ctx.stroke();
  // Check badge at the ring's shoulder.
  const bx = x + r * 0.72; const by = y - r * 0.72;
  circle(ctx, bx, by, 12, PALETTE.mint);
  ctx.strokeStyle = '#17352a';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5.5, by + 0.5);
  ctx.lineTo(bx - 1.5, by + 4.5);
  ctx.lineTo(bx + 6, by - 4.5);
  ctx.stroke();
}

function drawFooter(ctx, state, now) {
  const level = LEVELS[state.levelIndex];
  const total = SCENES[level.id].differences.length;
  // Progress dots: one per difference.
  for (let i = 0; i < total; i++) {
    const x = 44 + i * 34;
    const done = i < state.found.size;
    circle(ctx, x, 612, 12, done ? PALETTE.mint : 'rgba(255,255,255,0.10)');
    ctx.strokeStyle = done ? PALETTE.mint : PALETTE.panelEdge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, 612, 12, 0, Math.PI * 2);
    ctx.stroke();
    if (done) text(ctx, '✓', x, 613, 15, '#17352a', 'center', 800);
  }
  text(ctx, state.found.size === total ? 'All found!' : `${total - state.found.size} still hiding`,
    44 + total * 34 + 6, 612, 18, PALETTE.muted);

  if (state.combo >= 2 && state.screen === 'playing') {
    text(ctx, `Combo x${state.combo}`, 1252, 612, 21, PALETTE.coral, 'right', 800);
  } else if (state.best > 0) {
    text(ctx, `Best ${state.best}`, 1252, 612, 18, PALETTE.muted, 'right', 600);
  }

  // Message toast (what you just found, or why a click missed).
  if (state.message && now < state.message.until) {
    text(ctx, state.message.text, 640, 644, 21, PALETTE.ink, 'center', 700);
  } else {
    text(ctx, 'Click a difference in either picture. Wrong clicks cost 5 seconds.',
      640, 644, 17, PALETTE.muted, 'center', 500);
  }

  for (const button of footerButtons(state)) drawButton(ctx, button, false);
  text(ctx, 'Arrows + Enter mark · Tab switch picture · H hint · P pause',
    1252, 685, 15.5, PALETTE.muted, 'right', 500);
}

function drawButton(ctx, button, primary) {
  const enabled = button.enabled !== false;
  roundRect(ctx, button.x, button.y, button.w, button.h, button.h / 2,
    primary ? PALETTE.coral : enabled ? 'rgba(74,63,133,0.85)' : 'rgba(74,63,133,0.35)');
  if (!primary) {
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(button.x, button.y, button.w, button.h, button.h / 2);
    ctx.stroke();
  }
  text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1,
    primary ? 23 : 17, enabled || primary ? '#ffffff' : PALETTE.muted, 'center', 750);
}

function drawDangerFrame(ctx, now) {
  const alpha = 0.25 + 0.3 * Math.abs(Math.sin(now * 4));
  ctx.strokeStyle = `rgba(255,93,93,${alpha})`;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, FIELD.width - 10, FIELD.height - 10);
}

function drawOverlay(ctx, state, now) {
  ctx.fillStyle = state.screen === 'title' ? 'rgba(17,14,36,0.55)' : 'rgba(17,14,36,0.62)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  const card = { x: 340, y: 118, w: 600, h: 484 };
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  roundRect(ctx, card.x, card.y, card.w, card.h, 24, '#2b2452');
  ctx.restore();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(card.x, card.y, card.w, card.h, 24);
  ctx.stroke();
  const cx = 640;

  if (state.screen === 'title') {
    text(ctx, 'Twin Pictures', cx, 190, 58, PALETTE.ink, 'center', 700, DISPLAY_FONT);
    text(ctx, 'Spot the difference', cx, 238, 24, PALETTE.gold, 'center', 700);
    const lines = [
      'Two pictures look the same. They are not.',
      'Click each difference in either picture to ring it.',
      'Find them all before the clock runs out —',
      'wrong clicks cost 5 seconds, hints cost 50 points.',
    ];
    lines.forEach((lineText, i) => text(ctx, lineText, cx, 292 + i * 30, 20, PALETTE.muted, 'center', 500));
    LEVELS.forEach((level, i) => {
      text(ctx, `${i + 1}. ${level.name} — ${level.blurb}`,
        cx, 428 + i * 26, 18, PALETTE.ink, 'center', 600);
    });
    if (state.best > 0) text(ctx, `Best score ${state.best}`, cx, 578, 17, PALETTE.muted, 'center', 600);
  } else if (state.screen === 'paused') {
    text(ctx, 'Paused', cx, 270, 48, PALETTE.ink, 'center', 700, DISPLAY_FONT);
    text(ctx, 'The twins are holding still for you.', cx, 330, 20, PALETTE.muted, 'center', 500);
    text(ctx, `${state.found.size} found · score ${state.score}`, cx, 372, 20, PALETTE.gold, 'center', 700);
  } else if (state.screen === 'clear' || state.screen === 'victory') {
    const victory = state.screen === 'victory';
    text(ctx, victory ? 'Every twin solved!' : 'Scene clear!', cx, 196, 46, PALETTE.ink, 'center', 700, DISPLAY_FONT);
    for (let i = 0; i < 3; i++) {
      const earned = i < state.stars;
      const bob = earned ? Math.sin(now * 3 + i) * 3 : 0;
      star(ctx, cx - 64 + i * 64, 262 + bob, 30, earned ? PALETTE.gold : 'rgba(255,255,255,0.16)');
    }
    const rows = [
      ['Differences found', `${state.found.size} of ${SCENES[LEVELS[state.levelIndex].id].differences.length}`],
      ['Time left', `${Math.ceil(state.timeLeft)}s  (+${state.clearBonus})`],
      ['Mistakes', `${state.mistakes}`],
      ['Hints used', `${state.hintsUsed}`],
      [victory ? 'Final score' : 'Score so far', `${state.score}`],
    ];
    rows.forEach(([label, value], i) => {
      text(ctx, label, cx - 190, 330 + i * 32, 19, PALETTE.muted, 'left', 500);
      text(ctx, value, cx + 190, 330 + i * 32, 19, PALETTE.ink, 'right', 750);
    });
    if (victory && state.best > 0) {
      text(ctx, state.score >= state.best ? 'A new best score!' : `Best score ${state.best}`,
        cx, 484, 17, PALETTE.gold, 'center', 700);
    }
  } else if (state.screen === 'timeup') {
    text(ctx, "Time's up", cx, 230, 48, PALETTE.ink, 'center', 700, DISPLAY_FONT);
    const total = SCENES[LEVELS[state.levelIndex].id].differences.length;
    text(ctx, `You found ${state.found.size} of ${total} — ${total - state.found.size} stayed hidden.`,
      cx, 300, 21, PALETTE.muted, 'center', 500);
    text(ctx, 'The unfound differences are ringed in coral behind this card.',
      cx, 338, 18, PALETTE.muted, 'center', 500);
    text(ctx, `Score ${state.score}`, cx, 396, 24, PALETTE.gold, 'center', 800);
  }

  const button = overlayButton(state);
  if (button) drawButton(ctx, button, true);
}
