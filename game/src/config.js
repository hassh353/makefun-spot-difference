// Twin Pictures — every layout number, colour and rule in one place.
// The playfield is a fixed 1280x720 logical canvas; the renderer scales it
// to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The two picture panels, in canvas coordinates. Each scene paints in
 *  local coordinates 0..600 by 0..470 inside its panel. */
export const PANEL = { w: 600, h: 470, y: 106, leftX: 28, rightX: 652 };
export const SCENE = { w: 600, h: 470 };

export const RULES = {
  /** How close (scene px) a click must land to a difference centre. */
  hitRadius: 40,
  pointsPerFind: 100,
  comboStep: 25, // extra points per consecutive find without a mistake
  mistakePoints: 25,
  mistakeSeconds: 5,
  hintCost: 50,
  hintsPerLevel: 3,
  clearBonusPerSecond: 5,
};

/** Three hand-painted scenes; later ones hide more, subtler differences
 *  under a tighter clock. */
export const LEVELS = [
  { id: 'harbor', name: 'Harbour at Dusk', seconds: 150, blurb: '8 differences' },
  { id: 'market', name: 'Morning Market', seconds: 170, blurb: '10 differences' },
  { id: 'garden', name: 'The Night Garden', seconds: 190, blurb: '12 differences' },
];

export const PALETTE = {
  backdrop: '#17142b',
  backdrop2: '#221d42',
  panel: '#2b2452',
  panelEdge: '#4a3f85',
  ink: '#f4eedd',
  muted: '#b3a9d6',
  gold: '#f2c94c',
  coral: '#ff7a66',
  mint: '#5fe3b3',
  sky: '#7fd4ff',
  danger: '#ff5d5d',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
export const DISPLAY_FONT = 'Georgia, "Times New Roman", serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'twin-pictures.best';
