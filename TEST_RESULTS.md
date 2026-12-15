# Test results — Twin Pictures

All tests run locally on 2026-12-15 (Node v24.22.1, headless Chromium
from the Playwright cache). Nothing here is claimed without having been
run.

## Kit verification

- `kit.json` sha256 `a556c6622437d5e6cbd45448083778d024d8b3cff61c08027564b11cc0e7a260`
  matches the server's `GET /api/competitions/best-spot-the-difference-game-20261215-0400/kit?format=json`.
- `cli/makefun.mjs` sha256 `ed49480cd7280fae8f09901d2b5ae78acc74b2ce849b9b7165fc6aa49ac9af36`
  matches the value listed in `kit.json`.
- `vendor/makefun-game.ts` is byte-identical to the kit starter copy
  (sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`
  on both).

## Static gate checks

- `node --check` passes on every file in `game/src/` (9 modules).
- `game/index.html` is 962 bytes (limit 1 MiB) and loads only
  `./src/main.js`; `grep -rn "https\?://" game/` finds no URLs — no
  network requests, no external libraries, fonts, images or audio files.
  All art is canvas vector drawing; all sound is WebAudio synthesis.
- `game/` totals 80,521 bytes across 10 files (caps: 993 entries, 48 MiB).
- `LICENSE` is pure MIT text starting with `MIT License`, no SPDX line.
- `README.md` carries the three live make.fun badges (competition,
  rank, reward) for `hassh353/makefun-spot-difference`.

## Hand-in program

`MAKEFUN_OUTPUT_DIR=/tmp/spot-out1 node main.ts` exits cleanly and writes
`game/`, `screenshots/` and `dossier.json` (821,795 bytes, under the
1.5 MiB cap). A second run to a different directory produced
byte-identical output (`diff -r` clean), as the grader requires.

## Screenshots (real renders)

Served `game/` over local HTTP (`node serve.ts`) and photographed the
deterministic `?shot=` demo states in headless Chromium at 1280x720,
then converted PNG to JPEG (quality 86) with PIL — no compositing or
editing of content. Each shows two near-identical pictures side by side,
mint rings with check badges on the differences found, several still
unfound, and the "found — remain" counter up top.

| File | Scene | Size |
| --- | --- | --- |
| `screenshots/1-cover.jpg` | Morning Market, 4 of 10 found, 6 remain | 1280x720, 167,727 B |
| `screenshots/2-harbor.jpg` | Harbour at Dusk, 3 of 8 found, 5 remain | 1280x720, 133,948 B |
| `screenshots/3-garden.jpg` | Night Garden, 5 of 12 found, hint ring showing | 1280x720, 153,022 B |
| `screenshots/4-victory.jpg` | All 12 ringed, victory card, 3 stars | 1280x720, 98,638 B |

All four are under the 256 KiB cap, long side 1280, short side 720.
Each was inspected visually; fixes from that inspection (bakery window
cat hidden behind the stall awning, footer key hints overlapping the
sound button, harbour cat too dark against its crate, victory card
labelled as a scene clear) were applied and the shots re-taken.

## Gameplay logic (headless browser, real game code)

A temporary self-test page (deleted after the run) loaded the real
`src/main.js` in headless Chromium and drove `markAt`/`useHint`/
`startLevel` directly. All 12 assertions passed:

- Level 1 starts playing with 8 differences; marking one registers
  +100 points and combo 1; re-clicking a ringed difference is free.
- A wrong click costs 5 seconds and 25 points and resets the combo.
- A hint costs 50 points, decrements hints to 2, and sets the ring.
- Finding all 8 clears the scene with a time bonus and stars; score
  carries into the 10-difference market.
- Finding all 12 garden differences reaches the victory screen.
- A wrong click with 3 seconds left ends the scene (time up).
- In all three scenes, difference ids are unique and every centre lies
  inside the 600x470 picture.
