// Tiny synthesised sound effects — no audio files. The context is created
// on the first user gesture, as browsers require, and every cue is a short
// oscillator envelope so the game stays fully offline.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

/** Create/resume the context from a click or key press. */
export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

/** A bright two-note chime; rises with the combo streak. */
export function playFind(combo = 0) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.08);
}

/** A soft low thud for a wrong click. */
export function playMistake() {
  tone(150, 0, 0.22, 'triangle', 0.2);
  tone(110, 0.05, 0.26, 'sine', 0.18);
}

/** A questioning two-note cue for a hint. */
export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.12);
  tone(1174, 0.12, 0.24, 'sine', 0.12);
}

export function playClick() { tone(520, 0, 0.08, 'triangle', 0.08); }

/** Little fanfare when a scene is cleared. */
export function playClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.4, 'triangle', 0.16));
  tone(1318, 0.46, 0.6, 'sine', 0.14);
}

/** Descending cue when the clock runs out. */
export function playTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.16));
}
