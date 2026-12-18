import { clamp } from "./math.js";

export const STAGE = "#0f0f12";
export const INK = "#eeede8";

// The two hero states. Only the hero changes colour; sections 2-4 always sit on the dark stage.
export const FLAVOURS = [
  { id: "a", word: "FUEL", bg: STAGE, wordColor: "#f26a1b", copy: INK, badge: "#3c3d4d", badgeText: "#f26a1b",
    lines: ["Eat well. Log it fast. Venici tracks every meal and macro,", "so what you eat finally lines up with how you train."],
    sauce: "#f4781c", att: "#b8480d", emissive: "#ff5a00", attMul: 3.2, ink: "#fbf3e6", tagline: "FUEL YOUR WEEK" },
  { id: "b", word: "MOVE", bg: "#f26a1b", wordColor: "#0f0f12", copy: "#0f0f12", badge: "#0f0f12", badgeText: "#f26a1b",
    lines: ["Train hard. Sync it all. Venici logs every set, run and ride,", "so your effort adds up in one place you can read."],
    sauce: "#e0206f", att: "#9c1049", emissive: "#ff2d7a", attMul: 3.8, ink: "#fff1e0", tagline: "MOVE YOUR WEEK" },
];

// Words for the front layer and for screen readers / the no-WebGL fallback.
export const COPY = {
  s1: { outline: ["EVERY", "MEAL", "COUNTS."], copy: ["Search the food database, pick a serving,", "and watch calories and macros add up."], solid: ["EAT", "SMART"], pill: { text: "SEE NUTRITION", to: "/features/nutrition" } },
  s2: { outline: ["BUILT IN", "SETS, FELT", "FOR DAYS."], copy: ["Templates, reps and weights in a few taps,", "then your personal records climb on their own."] },
  s3: { outline: ["NOT YOUR", "AVERAGE", "TRACKER."], solid: ["ALL IN", "ONE"], pill: { text: "GET THE APP", to: "/download" },
    blurbs: [
      { title: "NUTRITION", lines: ["Meals, calories and", "macros in one log."] },
      { title: "TRAINING", lines: ["Sets, reps, runs and", "rides, all recorded."] },
      { title: "WEARABLES", lines: ["Heart rate, steps and", "active minutes sync in."] },
    ] },
  hero: { pill: { text: "HOW IT WORKS", to: "/how-it-works" } },
};

// Cells of the object sheet, as fractions of 2048 (x, y from the top-left).
export const CELLS = [
  { x: 0.079, y: 0.114, w: 0.358, h: 0.308 }, // dumbbell, diagonal
  { x: 0.586, y: 0.136, w: 0.341, h: 0.286 }, // banana, curved
  { x: 0.16, y: 0.617, w: 0.213, h: 0.219 },  // one blueberry
  { x: 0.584, y: 0.649, w: 0.324, h: 0.171 }, // two blueberries
];

const o = (sec, cell, x, y, w, rot, par = 1.5, float = false) => ({ sec, cell, x, y, w, rot, par, float });

const DESKTOP = {
  mobile: false, fw: 1440, fh: 900,
  bottle: { len: 864, cx: 735, cy: 450 },
  hero: { word: { w: 1209, cx: 725, cy: 453 }, copy: { size: 23, x: 55, base: [770, 803], wrap: false }, badge: { x: 137, y: 252, r: 70 } },
  s1: { outline: { cap: 163, x: 55, cy: [222, 412, 603] }, copy: { size: 23, x: 55, base: [754, 789] } },
  s2: { outline: { cap: 124, x: 55, cy: [203, 354, 506] }, copy: { size: 23, x: 55, base: [686, 721] }, photo: { x: 763, w: 622, h: 555, cy: 453, r: 40 } },
  s3: { outline: { cap: 124, x: 55, cy: [177, 321, 456] },
    blurbs: [{ x: 55, tb: 587, bb: [618, 647] }, { x: 477, tb: 587, bb: [618, 647] }, { x: 825, tb: 587, bb: [618, 647] }], titleSize: 13, bodySize: 16, dividers: { xs: [420, 768], y0: 572, y1: 664 } },
  solids: { s1a: { edge: "right", x: 1338, cy: 222, cap: 163 }, s1b: { edge: "right", x: 1388, cy: 417, cap: 160 }, s3a: { edge: "right", x: 1384, cy: 244, cap: 132 }, s3b: { edge: "left", x: 1036, cy: 401, cap: 139 } },
  pills: { hero: { x: 1225, cy: 775, w: 159, h: 52, cap: 15 }, s1: { x: 760, cy: 676, w: 160, h: 52, cap: 15 }, s3: { x: 1226, cy: 616, w: 158, h: 50, cap: 15 } },
  hit: { w: 1209, cx: 725, cy: 453, k: 0.4 }, navCy: 58,
  objects: [
    o(0, 0, 880, 220, 205, -2.34, 1, true),
    o(1, 0, 697, 177, 205, 0.05), o(1, 2, 805, 166, 44, 0), o(1, 2, 888, 244, 50, 1.2), o(1, 2, 1248, 588, 50, 2.0), o(1, 2, 1025, 669, 50, 0.6), o(1, 2, 1265, 726, 52, 2.6), o(1, 1, 1084, 738, 150, 0.1),
    o(2, 0, 812, 732, 160, 0.1), o(2, 1, 1360, 664, 120, 0.5), o(2, 2, 1208, 727, 44, 0.3),
    o(3, 0, 825, 173, 180, 3.14), o(3, 0, 404, 762, 290, 3.3), o(3, 2, 187, 786, 32, 0),
  ],
};

const MOBILE = {
  mobile: true, fw: 390, fh: 844,
  bottle: { len: 330, cx: 195, cy: 470 },
  hero: { word: { w: 350, cx: 195, cy: 470 }, copy: { size: 17, x: 20, base: [650], wrap: 350, lead: 26 }, badge: { x: 300, y: 300, r: 40 } },
  s1: { outline: { cap: 66, x: 20, cy: [190, 270, 350] }, copy: { size: 15, x: 20, base: [730, 754] } },
  s2: { outline: { cap: 50, x: 20, cy: [120, 180, 240] }, copy: { size: 15, x: 20, base: [300, 324] }, photo: { x: 20, w: 350, h: 300, cy: 610, r: 26 } },
  s3: { outline: { cap: 50, x: 20, cy: [120, 180, 240] },
    blurbs: [{ x: 20, tb: 600, bb: [620], join: true }, { x: 20, tb: 660, bb: [680], join: true }, { x: 20, tb: 720, bb: [740], join: true }], titleSize: 13, bodySize: 15, dividers: null },
  solids: { s1a: { edge: "right", x: 370, cy: 585, cap: 66 }, s1b: { edge: "right", x: 370, cy: 662, cap: 66 }, s3a: { edge: "right", x: 370, cy: 330, cap: 54 }, s3b: { edge: "right", x: 370, cy: 392, cap: 54 } },
  pills: { hero: { x: 20, cy: 760, w: 130, h: 42, cap: 13 }, s1: { x: 20, cy: 800, w: 150, h: 42, cap: 13 }, s3: { x: 20, cy: 795, w: 130, h: 42, cap: 13 } },
  hit: { w: 350, cx: 195, cy: 470, k: 0.4 }, navCy: 38,
  objects: [
    o(0, 0, 230, 330, 120, -2.34, 1, true),
    o(1, 0, 305, 120, 110, 0.05), o(1, 2, 52, 440, 34, 1.2), o(1, 2, 345, 500, 40, 2.0), o(1, 1, 300, 640, 100, 0.1),
    o(2, 0, 320, 150, 120, 0.1), o(2, 1, 62, 730, 90, 0.5), o(2, 2, 340, 770, 36, 0.3),
    o(3, 0, 320, 450, 110, 3.14), o(3, 0, 80, 810, 150, 3.3), o(3, 2, 340, 800, 28, 0),
  ],
};

// Desktop uses a 1440x900 design frame; narrow or portrait screens use a 390x844 frame. The frame is centred.
export function getLayout(vw, vh) {
  const mobile = vw < 820 || vw / vh < 0.9;
  const base = mobile ? MOBILE : DESKTOP;
  const S = Math.min(vw / base.fw, vh / base.fh);
  const OX = (vw - base.fw * S) / 2, OY = (vh - base.fh * S) / 2;
  return { ...base, S, OX, OY, vw, vh, X: (x) => OX + x * S, Y: (y) => OY + y * S };
}

// Textures are drawn at the device pixel ratio, capped at 2 and by total pixel count so big screens stay smooth.
export const textureRatio = (vw, vh, devicePixelRatio = 1) => clamp(Math.min(devicePixelRatio, 2, Math.sqrt(4.6e6 / (vw * vh))), 1, 2);
