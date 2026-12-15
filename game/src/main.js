// Twin Pictures — game state, input and the main loop. Rules: click (or
// keyboard-mark) a difference in either picture to ring it in both; find
// them all before the clock ends. Wrong clicks cost time, hints cost
// points, consecutive finds build a combo. Three scenes, rising counts.

import { BEST_KEY, FIELD, LEVELS, PANEL, RULES } from './config.js';
import { SCENES } from './scenes.js';
import { drawGame, footerButtons, overlayButton } from './hud.js';
import { applyShot, shotName } from './shots.js';
import {
  isMuted, playClear, playClick, playFind, playHint, playMistake,
  playTimeUp, setMuted, unlockAudio,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const state = {
  screen: 'title',
  levelIndex: 0,
  found: new Set(),
  foundAt: {},
  score: 0,
  combo: 0,
  mistakes: 0,
  hintsLeft: RULES.hintsPerLevel,
  hintsUsed: 0,
  timeLeft: LEVELS[0].seconds,
  t: 0,
  frozen: false,
  message: null,
  hint: null,
  effects: [],
  stars: 0,
  clearBonus: 0,
  muted: false,
  best: Number(localStorage.getItem(BEST_KEY) || 0),
  crosshair: { panel: 1, x: 300, y: 235, visible: false },
  levelStartScore: 0,
};

const shot = shotName();
if (shot) applyShot(state, shot);

function announce(text) {
  status.textContent = text;
}

function say(text, seconds = 2.6) {
  state.message = { text, until: performance.now() / 1000 + seconds };
  announce(text);
}

function startLevel(index, keepScore) {
  state.levelIndex = index;
  state.screen = 'playing';
  state.found = new Set();
  state.foundAt = {};
  state.combo = 0;
  state.mistakes = 0;
  state.hintsLeft = RULES.hintsPerLevel;
  state.hintsUsed = 0;
  state.timeLeft = LEVELS[index].seconds;
  state.hint = null;
  state.effects = [];
  state.message = null;
  state.crosshair.visible = false;
  if (!keepScore) state.score = 0;
  state.levelStartScore = state.score;
  announce(`${LEVELS[index].name}. ${SCENES[LEVELS[index].id].differences.length} differences to find.`);
}

function currentDiffs() {
  return SCENES[LEVELS[state.levelIndex].id].differences;
}

function markAt(panel, x, y) {
  if (state.screen !== 'playing') return;
  const now = performance.now() / 1000;
  const diffs = currentDiffs();
  const hit = diffs.find((d) => !state.found.has(d.id)
    && Math.hypot(d.x - x, d.y - y) <= RULES.hitRadius);
  if (hit) {
    state.found.add(hit.id);
    state.foundAt[hit.id] = now;
    state.combo += 1;
    const points = RULES.pointsPerFind + (state.combo - 1) * RULES.comboStep;
    state.score += points;
    state.effects.push({ type: 'float', panel, x: hit.x, y: hit.y, label: `+${points}`, started: now });
    if (state.hint && Math.hypot(state.hint.x - hit.x, state.hint.y - hit.y) < 90) state.hint = null;
    playFind(state.combo);
    const remain = diffs.length - state.found.size;
    say(remain === 0 ? `Found: ${hit.label}` : `Found: ${hit.label} — ${remain} remain`);
    if (remain === 0) clearLevel();
    return;
  }
  // Clicking an already-ringed difference is free.
  const already = diffs.some((d) => state.found.has(d.id)
    && Math.hypot(d.x - x, d.y - y) <= RULES.hitRadius);
  if (already) return;
  state.combo = 0;
  state.mistakes += 1;
  state.score = Math.max(0, state.score - RULES.mistakePoints);
  state.timeLeft = Math.max(0, state.timeLeft - RULES.mistakeSeconds);
  state.effects.push({ type: 'wrong', panel, x, y, started: now });
  playMistake();
  say(`Not there — minus ${RULES.mistakeSeconds} seconds`);
  if (state.timeLeft <= 0) timeUp();
}

function clearLevel() {
  state.clearBonus = Math.ceil(state.timeLeft) * RULES.clearBonusPerSecond;
  state.score += state.clearBonus;
  state.stars = state.mistakes === 0 && state.hintsUsed === 0 ? 3
    : state.mistakes <= 3 && state.hintsUsed <= 1 ? 2 : 1;
  const last = state.levelIndex === LEVELS.length - 1;
  state.screen = last ? 'victory' : 'clear';
  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem(BEST_KEY, String(state.best));
  }
  playClear();
  announce(last ? `Every twin solved. Final score ${state.score}.`
    : `Scene clear. Score ${state.score}.`);
}

function timeUp() {
  state.screen = 'timeup';
  state.combo = 0;
  playTimeUp();
  announce("Time's up.");
}

function useHint() {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return;
  const unfound = currentDiffs().filter((d) => !state.found.has(d.id));
  if (unfound.length === 0) return;
  const target = unfound[Math.floor(Math.random() * unfound.length)];
  // Centre the ring near, not exactly on, the difference.
  const angle = Math.random() * Math.PI * 2;
  const offset = 18 + Math.random() * 22;
  state.hint = {
    x: Math.max(50, Math.min(550, target.x + Math.cos(angle) * offset)),
    y: Math.max(50, Math.min(420, target.y + Math.sin(angle) * offset)),
    until: performance.now() / 1000 + 3.2,
  };
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - RULES.hintCost);
  playHint();
  say('Hint: look inside the dashed ring');
}

function pressButton(id) {
  unlockAudio();
  if (id === 'start' || id === 'again') { playClick(); startLevel(0, false); }
  else if (id === 'next') { playClick(); startLevel(state.levelIndex + 1, true); }
  else if (id === 'retry') { state.score = state.levelStartScore; playClick(); startLevel(state.levelIndex, true); }
  else if (id === 'restart' && state.screen !== 'title') {
    state.score = state.levelStartScore;
    playClick();
    startLevel(state.levelIndex, true);
  } else if (id === 'hint') useHint();
  else if (id === 'pause' || id === 'resume') {
    if (state.screen === 'playing') state.screen = 'paused';
    else if (state.screen === 'paused') state.screen = 'playing';
    playClick();
  } else if (id === 'sound') {
    state.muted = !state.muted;
    setMuted(state.muted);
    if (!state.muted) playClick();
  }
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * FIELD.width,
    y: ((event.clientY - rect.top) / rect.height) * FIELD.height,
  };
}

function inside(point, box) {
  return point.x >= box.x && point.x <= box.x + box.w
    && point.y >= box.y && point.y <= box.y + box.h;
}

canvas.addEventListener('pointerdown', (event) => {
  unlockAudio();
  const point = canvasPoint(event);
  const overlay = overlayButton(state);
  if (overlay && inside(point, overlay)) { pressButton(overlay.id); return; }
  if (state.screen !== 'playing' && state.screen !== 'paused') {
    for (const button of footerButtons(state)) {
      if (button.enabled && inside(point, button)) { pressButton(button.id); return; }
    }
    return;
  }
  for (const button of footerButtons(state)) {
    if (button.enabled && inside(point, button)) { pressButton(button.id); return; }
  }
  if (state.screen !== 'playing') return;
  state.crosshair.visible = false;
  for (const [panel, px] of [[0, PANEL.leftX], [1, PANEL.rightX]]) {
    if (point.x >= px && point.x <= px + PANEL.w
      && point.y >= PANEL.y && point.y <= PANEL.y + PANEL.h) {
      markAt(panel, point.x - px, point.y - PANEL.y);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  unlockAudio();
  const key = event.key.toLowerCase();
  if (key === 'tab') {
    event.preventDefault();
    state.crosshair.panel = state.crosshair.panel === 0 ? 1 : 0;
    state.crosshair.visible = true;
    return;
  }
  if (key === 'h') { useHint(); return; }
  if (key === 'p' || key === 'escape') { pressButton('pause'); return; }
  if (key === 'r') { pressButton('restart'); return; }
  if (key === 'm') { pressButton('sound'); return; }
  if (key === 'enter' || key === ' ') {
    event.preventDefault();
    const overlay = overlayButton(state);
    if (overlay && state.screen !== 'playing') { pressButton(overlay.id); return; }
    if (state.screen === 'playing') {
      state.crosshair.visible = true;
      markAt(state.crosshair.panel, state.crosshair.x, state.crosshair.y);
    }
    return;
  }
  const step = event.shiftKey ? 3 : 15;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  const move = moves[key];
  if (move && state.screen === 'playing') {
    event.preventDefault();
    state.crosshair.visible = true;
    state.crosshair.x = Math.max(8, Math.min(PANEL.w - 8, state.crosshair.x + move[0]));
    state.crosshair.y = Math.max(8, Math.min(PANEL.h - 8, state.crosshair.y + move[1]));
  }
});

// Fit the 1280x720 canvas into the window, keeping its shape.
function fitCanvas() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  canvas.style.width = `${Math.floor(FIELD.width * scale)}px`;
  canvas.style.height = `${Math.floor(FIELD.height * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

let last = performance.now();
function frame(nowMs) {
  const now = nowMs / 1000;
  const dt = Math.min(0.1, (nowMs - last) / 1000);
  last = nowMs;
  if (!state.frozen) {
    state.t += dt;
    if (state.screen === 'playing') {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        timeUp();
      }
    }
  }
  state.effects = state.effects.filter((fx) => now - fx.started < 1.3);
  // Screenshot states freeze message/hint expiry too.
  drawGame(ctx, state, state.frozen ? 1000 : now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Exposed for local logic tests; harmless in play.
window.__twinPictures = { state, markAt, startLevel, useHint, isMuted };
