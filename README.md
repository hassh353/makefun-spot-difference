# Twin Pictures — Make the Best Spot the Difference Game

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hassh353/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hassh353/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty "Make the best spot the difference game":
**Twin Pictures**, an original spot-the-difference game with three
hand-painted scenes. Every picture is drawn with plain canvas vector
shapes — no image files, no libraries, no network requests.

## How it plays

- Two near-identical pictures sit side by side: **Original** and **The
  twin**. Click a difference in either picture and it is ringed in both,
  with a chime, a score popup and a caption naming what changed.
- The counter up top always says how many are found and how many remain;
  progress dots under the pictures fill in as you hunt.
- Three scenes of rising difficulty: **Harbour at Dusk** (8 differences),
  **Morning Market** (10) and **The Night Garden** (12) — a lighthouse
  beam gone, a tower clock telling a new time, an owl that closed its
  eyes, a frog that hopped away.
- A clock ticks down per scene. Wrong clicks cost 5 seconds and break
  your combo; consecutive finds earn combo points. Three hints per scene
  draw a breathing dashed ring near a hiding difference, for 50 points.
- Clear a scene for a time bonus and up to three stars; run out of time
  and the ones that stayed hidden are revealed in coral.
- Keyboard play too: arrows/WASD move a crosshair, Tab switches picture,
  Enter marks, H hints, P pauses, R restarts, M mutes. Sound effects are
  synthesised with WebAudio — there are no audio files either.

## Layout

- `game/` — the playable game as static files (`game/index.html` plus ES
  modules under `game/src/`, one job per file: scenes, painters, HUD,
  audio, input/state).
- `screenshots/` — four real renders of the game mid-hunt.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with `vendor/makefun-game.ts`.
- `serve.ts` — tiny local static server: `node serve.ts`, then open
  http://localhost:8080.

## License

MIT — see `LICENSE`.
