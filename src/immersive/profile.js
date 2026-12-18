// Bottle profile (a solid of revolution). u runs from the base (0) to the cap end (686); r is the radius.
export const R = 90;           // body radius
export const LENGTH = 686;     // base to cap end
export const NECK_END = 590;   // where the cap starts

const PU = [0, 2, 3, 5, 9, 16, 30, 296, 316, 336, 356, 376, 416, 456, 496, 536, 576, 590];
const PR = [0.1, 30, 58, 74, 84, 89, 90, 90, 87.5, 83, 78, 71, 59, 47, 40, 34.6, 33, 33.3];

// Sampled every 2 units with linear interpolation, then Gaussian-smoothed (sigma 9, window +-30, u < 20 untouched).
// A spline overshoots and leaves a ridge where the body meets the shoulder, so this is deliberately not a spline.
export function outerProfile() {
  const step = 2, n = Math.floor(NECK_END / step) + 1, u = [], r = [];
  for (let i = 0; i < n; i++) {
    const x = i * step; let k = 0;
    while (k < PU.length - 2 && x > PU[k + 1]) k++;
    const t = (x - PU[k]) / (PU[k + 1] - PU[k]);
    u.push(x); r.push(PR[k] + (PR[k + 1] - PR[k]) * Math.min(1, Math.max(0, t)));
  }
  const win = Math.round(30 / step), sig = 9 / step, w = [];
  for (let k = -win; k <= win; k++) w.push(Math.exp(-(k * k) / (2 * sig * sig)));
  const out = r.slice();
  for (let i = 0; i < n; i++) {
    if (u[i] < 20) continue;
    let s = 0, ws = 0;
    for (let k = -win; k <= win; k++) { const j = Math.min(n - 1, Math.max(0, i + k)), wt = w[k + win]; s += r[j] * wt; ws += wt; }
    out[i] = s / ws;
  }
  return { u, r: out };
}

// Point lists are [radius, height] pairs, bottom to top, ready for LatheGeometry.
export function shellPoints() {
  const { u, r } = outerProfile(), pts = [];
  for (let i = 0; i <= 20; i++) { const rr = (58 * i) / 20; pts.push([Math.max(rr, 0.01), 3 + 11 * (1 - (rr / 58) ** 2)]); } // base punt, 14 units deep
  for (let i = 0; i < u.length; i++) if (r[i] > 58 || u[i] >= 3) { if (!(r[i] <= 58 && u[i] < 5)) pts.push([r[i], u[i]]); }
  pts.push([0.01, NECK_END]);
  return pts;
}

export function saucePoints() {
  const { u, r } = outerProfile(), pts = [[0.01, 12]];
  for (let i = 0; i < u.length; i++) if (u[i] >= 12 && u[i] <= 586) pts.push([Math.max(r[i] - 2.2, 0.05), u[i]]);
  pts.push([0.01, 586]);
  return pts;
}

// Screw cap: flares over the neck, a plain barrel with one groove, then a rounded end over the last 18 units.
export function capPoints() {
  const pts = [[0.01, 588], [34.5, 588.5], [37, 591], [39.2, 595], [39.8, 600]];
  for (let u = 606; u <= 668; u += 6) pts.push([u >= 618 && u <= 624 ? 38.9 : 39.8, u]);
  for (let i = 1; i <= 10; i++) { const e = i / 10; pts.push([39.8 * Math.sqrt(1 - 0.92 * e * e), 668 + 18 * e]); }
  pts.push([0.01, LENGTH]);
  return pts;
}
