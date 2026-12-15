// The three scenes and where their differences hide. Each difference has a
// centre (scene coordinates, 600x470), a label revealed when found, and an
// id the scene painter checks: the left picture paints with no variants,
// the right picture paints with every variant switched on, so each listed
// difference is exactly one changed detail between the twins.

import { paintHarbor } from './harbor.js';
import { paintMarket } from './market.js';
import { paintGarden } from './garden.js';

export const SCENES = {
  harbor: {
    paint: paintHarbor,
    differences: [
      { id: 'beam', x: 425, y: 112, label: 'The lighthouse beam is gone' },
      { id: 'bird', x: 238, y: 78, label: 'One gull has flown away' },
      { id: 'window', x: 96, y: 244, label: 'A cottage window went dark' },
      { id: 'sail', x: 338, y: 272, label: 'The sail lost its coral stripe' },
      { id: 'lantern', x: 500, y: 334, label: 'The dock lantern is unlit' },
      { id: 'flag', x: 300, y: 362, label: 'The middle bunting flag changed colour' },
      { id: 'buoy', x: 408, y: 380, label: 'The buoy turned teal' },
      { id: 'cat', x: 484, y: 414, label: "The cat's tail curls the other way" },
    ],
  },
  market: {
    paint: paintMarket,
    differences: [
      { id: 'smoke', x: 74, y: 66, label: 'A chimney smoke puff vanished' },
      { id: 'clock', x: 300, y: 118, label: 'The tower clock tells a new time' },
      { id: 'balloon', x: 540, y: 198, label: 'One balloon escaped' },
      { id: 'sign', x: 108, y: 224, label: 'The bakery sign shows a loaf now' },
      { id: 'awning', x: 116, y: 290, label: 'An awning stripe changed colour' },
      { id: 'window-cat', x: 171, y: 240, label: 'The cat left the bakery window' },
      { id: 'apples', x: 68, y: 338, label: 'One green apple turned red' },
      { id: 'fountain', x: 300, y: 362, label: "The fountain's top ball changed colour" },
      { id: 'basket', x: 529, y: 382, label: 'The bicycle basket holds new flowers' },
      { id: 'dog', x: 254, y: 418, label: "The dog lost its spot" },
    ],
  },
  garden: {
    paint: paintGarden,
    differences: [
      { id: 'constellation', x: 122, y: 88, label: 'A constellation star went out' },
      { id: 'moon', x: 514, y: 66, label: 'A moon crater is missing' },
      { id: 'owl', x: 452, y: 198, label: 'The owl closed its eyes' },
      { id: 'bulb', x: 324, y: 283, label: 'One string-light bulb went dark' },
      { id: 'telescope', x: 332, y: 282, label: 'The telescope aims higher' },
      { id: 'window', x: 126, y: 298, label: 'The round window curtain changed' },
      { id: 'firefly', x: 418, y: 302, label: 'A big firefly drifted off' },
      { id: 'picket', x: 252, y: 380, label: 'A fence picket shrank' },
      { id: 'lily', x: 182, y: 418, label: 'The lily flower turned white' },
      { id: 'frog', x: 288, y: 430, label: 'The frog hopped away' },
      { id: 'fox', x: 428, y: 418, label: "The fox's tail tip lost its white" },
      { id: 'mushroom', x: 524, y: 436, label: 'The mushroom lost its spots' },
    ],
  },
};
