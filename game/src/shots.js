// Deterministic demo states for screenshots: ?shot=cover|harbor|garden|clear
// freezes the clock and pre-finds some differences, so the pictures can be
// photographed mid-hunt — markers on the found ones, several still hiding,
// and the remaining counter doing its job. Real play never uses these.

import { LEVELS } from './config.js';
import { SCENES } from './scenes.js';

export function shotName() {
  const params = new URLSearchParams(window.location.search);
  return params.get('shot');
}

function preset(state, levelIndex, foundCount, extra = {}) {
  const level = LEVELS[levelIndex];
  const diffs = SCENES[level.id].differences;
  state.levelIndex = levelIndex;
  state.screen = 'playing';
  state.frozen = true;
  state.t = 2.4;
  state.found = new Set(diffs.slice(0, foundCount).map((d) => d.id));
  state.foundAt = {};
  for (const id of state.found) state.foundAt[id] = -10; // rings settled
  state.score = extra.score ?? foundCount * 125;
  state.combo = extra.combo ?? 2;
  state.mistakes = extra.mistakes ?? 1;
  state.hintsLeft = extra.hintsLeft ?? 2;
  state.hintsUsed = 3 - state.hintsLeft;
  state.timeLeft = extra.timeLeft ?? level.seconds * 0.58;
  state.message = extra.message
    ? { text: extra.message, until: Number.POSITIVE_INFINITY }
    : null;
  state.hint = extra.hint
    ? { x: extra.hint.x, y: extra.hint.y, until: Number.POSITIVE_INFINITY }
    : null;
  return state;
}

export function applyShot(state, name) {
  switch (name) {
    case 'cover': // Morning Market, 4 of 10 ringed, 6 still hiding.
      return preset(state, 1, 4, {
        score: 575, combo: 3, timeLeft: 97,
        message: 'Found: The bakery sign shows a loaf now',
      });
    case 'harbor': // Harbour at Dusk, early in the hunt.
      return preset(state, 0, 3, {
        score: 350, combo: 2, timeLeft: 118,
        message: 'Found: The sail lost its coral stripe',
      });
    case 'garden': // Night Garden with a hint ring breathing.
      return preset(state, 2, 5, {
        score: 725, combo: 4, timeLeft: 84, hintsLeft: 1,
        hint: { x: 430, y: 300 },
        message: 'Hint: look inside the dashed ring',
      });
    case 'clear': { // Scene-clear card over a fully ringed garden.
      preset(state, 2, 12, { score: 2140, combo: 0, timeLeft: 63, mistakes: 1 });
      state.screen = 'victory';
      state.best = state.score;
      state.stars = 3;
      state.clearBonus = 315;
      state.message = null;
      return state;
    }
    default:
      return state;
  }
}
