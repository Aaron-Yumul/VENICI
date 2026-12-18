import { CELLS } from "./config.js";

// Everything the scene needs as artwork is drawn here, so there are no external image dependencies.
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
const vgrad = (ctx, y0, y1, stops) => { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; };

function dumbbell(ctx, w, h) {
  ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(0.7); // about 40 degrees below horizontal, as the spec's first object
  ctx.fillStyle = vgrad(ctx, -17, 17, [[0, "#5b5b63"], [0.45, "#d4d4db"], [1, "#55555c"]]); rrect(ctx, -215, -17, 430, 34, 17); ctx.fill();
  for (const s of [-1, 1]) {
    const plate = (x0, pw, ph, c0, c1) => { ctx.fillStyle = vgrad(ctx, -ph / 2, ph / 2, [[0, c0], [1, c1]]); rrect(ctx, s > 0 ? x0 : -x0 - pw, -ph / 2, pw, ph, 12); ctx.fill(); };
    plate(118, 72, 224, "#34343c", "#16161a"); plate(190, 58, 172, "#2c2c33", "#131317"); plate(248, 48, 84, "#b9b9c2", "#6d6d76");
    ctx.fillStyle = "#f26a1b"; ctx.fillRect(s > 0 ? 142 : -156, -112, 14, 224);
    ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s * 124, -100); ctx.lineTo(s * 124, 100); ctx.stroke();
  }
  ctx.restore();
}

function banana(ctx, w, h) {
  const g = ctx.createLinearGradient(w * 0.9, h * 0.1, w * 0.1, h * 0.9);
  g.addColorStop(0, "#c9a227"); g.addColorStop(0.18, "#e8c13a"); g.addColorStop(0.6, "#f4d65a"); g.addColorStop(1, "#d9a818");
  ctx.beginPath(); ctx.moveTo(w * 0.86, h * 0.16);
  ctx.bezierCurveTo(w * 0.97, h * 0.6, w * 0.62, h * 0.95, w * 0.1, h * 0.84);
  ctx.bezierCurveTo(w * 0.4, h * 0.78, w * 0.7, h * 0.62, w * 0.76, h * 0.18); ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = "rgba(120,82,0,.55)"; ctx.lineJoin = "round"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.8, h * 0.2); ctx.bezierCurveTo(w * 0.86, h * 0.56, w * 0.56, h * 0.82, w * 0.2, h * 0.82);
  ctx.lineWidth = 5; ctx.strokeStyle = "rgba(140,95,10,.32)"; ctx.stroke();
  ctx.fillStyle = "#7a6a2a"; ctx.beginPath(); ctx.moveTo(w * 0.76, h * 0.18); ctx.lineTo(w * 0.86, h * 0.16); ctx.lineTo(w * 0.85, h * 0.04); ctx.lineTo(w * 0.77, h * 0.05); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#3d2a12"; ctx.beginPath(); ctx.ellipse(w * 0.1, h * 0.84, 18, 14, 0.5, 0, 6.3); ctx.fill();
}

function berry(ctx, cx, cy, r) {
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r * 1.05);
  g.addColorStop(0, "#6c7bd8"); g.addColorStop(0.55, "#3b4aa8"); g.addColorStop(1, "#1c2559");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.3); ctx.fill();
  const b = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, 0, cx - r * 0.3, cy - r * 0.35, r * 0.9);
  b.addColorStop(0, "rgba(255,255,255,.2)"); b.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = b; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.3); ctx.fill();
  ctx.save(); ctx.translate(cx, cy - r * 0.6); ctx.fillStyle = "#11163a"; ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.1 : r * 0.24; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
  ctx.closePath(); ctx.fill(); ctx.fillStyle = "#05081f"; ctx.beginPath(); ctx.arc(0, 0, r * 0.07, 0, 6.3); ctx.fill(); ctx.restore();
}

// 2048x2048 transparent sheet: dumbbell, banana, one blueberry, two blueberries (same cell layout as the spec's object sheet).
export function drawSheet() {
  const c = mk(2048, 2048), ctx = c.getContext("2d");
  CELLS.forEach((cell, i) => {
    const x = cell.x * 2048, y = cell.y * 2048, w = cell.w * 2048, h = cell.h * 2048;
    ctx.save(); ctx.translate(x, y);
    if (i === 0) dumbbell(ctx, w, h); else if (i === 1) banana(ctx, w, h);
    else if (i === 2) berry(ctx, w / 2, h / 2, Math.min(w, h) * 0.44);
    else { berry(ctx, w * 0.68, h * 0.45, 120); berry(ctx, w * 0.3, h * 0.55, 140); }
    ctx.restore();
  });
  return c;
}

const DROP = "M12 3c3 4 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 3-6 6-10z";

// 2048x1360 label art: white on black (luminance becomes the label's alpha). The flavour word fills x 669-1377, baseline 652, cap 368.
export function drawLabel(f, F) {
  const W = 2048, H = 1360, c = mk(W, H), ctx = c.getContext("2d"), ls = "letterSpacing" in ctx;
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#fff"; ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center"; ctx.font = `${130 / F.cap}px Anton`; if (ls) ctx.letterSpacing = "22px"; ctx.fillText("VENICI", W / 2 + 11, 205);
  ctx.font = `${368 / F.cap}px Anton`; ctx.textAlign = "left"; if (ls) ctx.letterSpacing = "0px";
  const m = ctx.measureText(f.word), ink = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  ctx.save(); ctx.translate(669, 652); ctx.scale((1377 - 669) / ink, 1); ctx.fillText(f.word, m.actualBoundingBoxLeft, 0); ctx.restore();
  const k = 190 / 24; ctx.save(); ctx.translate(1024 - 12 * k, 870 - 12 * k); ctx.scale(k, k); ctx.fill(new Path2D(DROP));
  ctx.strokeStyle = "#000"; ctx.lineWidth = 1.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(new Path2D("M7 14h2.5l1.5-3 2 6 1.5-3H17")); ctx.restore();
  ctx.textAlign = "center"; ctx.font = '600 62px "Archivo Narrow"'; if (ls) ctx.letterSpacing = "16px";
  ctx.fillText("NUTRITION  ·  WORKOUTS  ·  CARDIO", W / 2 + 8, 1085); ctx.fillRect(560, 1020, 928, 4);
  if (ls) ctx.letterSpacing = "0px"; ctx.font = "italic 118px Newsreader";
  const t = f.tagline.charAt(0) + f.tagline.slice(1).toLowerCase(); ctx.fillText(t, W / 2, 1255);
  return c;
}

// Soft ellipse under the bottle: black 0.85 in the centre, 0.35 at 55%, 0 at the edge, squashed to a quarter of the height.
export function drawShadow() {
  const c = mk(512, 128), ctx = c.getContext("2d");
  ctx.translate(256, 64); ctx.scale(1, 0.25);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 256);
  g.addColorStop(0, "rgba(0,0,0,.85)"); g.addColorStop(0.55, "rgba(0,0,0,.35)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(-256, -256, 512, 512);
  return c;
}
