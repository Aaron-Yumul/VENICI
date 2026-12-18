import { COPY, STAGE, INK } from "./config.js";

// Canvas drawing for every page layer. All coordinates come from the design frame via L.X / L.Y and are scaled by L.S.
const FALLBACK = { cap: 0.735, asc: 1.1768, desc: 0.3281 };
const withTimeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);

export function loadImage(src) {
  return new Promise((res, rej) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

export async function loadAssets() {
  const fonts = Promise.all(['400 100px Anton', '400 20px Newsreader', '600 20px "Archivo Narrow"'].map((f) => document.fonts.load(f)));
  const [gym] = await Promise.all([loadImage("/images/gym.jpg"), withTimeout(fonts, 4000)]);
  return { gym };
}

// Anton's cap height and line-box metrics, measured at runtime (about 0.735 em for the cap).
export function measureFonts() {
  const ctx = document.createElement("canvas").getContext("2d"); ctx.font = "100px Anton";
  const m = ctx.measureText("H");
  const cap = m.actualBoundingBoxAscent / 100 || FALLBACK.cap, asc = m.fontBoundingBoxAscent / 100 || FALLBACK.asc, desc = m.fontBoundingBoxDescent / 100 || FALLBACK.desc;
  const baseline = (1 - (asc + desc)) / 2 + asc; // baseline offset inside a line-height:1 box, in em
  return { cap, asc, desc, capTop: baseline - cap, capCentre: baseline - cap / 2 };
}

export function makeCanvas(w, h, dpr) {
  const c = document.createElement("canvas"); c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  const ctx = c.getContext("2d"); ctx.scale(dpr, dpr); ctx.textBaseline = "alphabetic"; return { c, ctx };
}

const anton = (L, F, cap) => `${(cap * L.S) / F.cap}px Anton`;

function outline(ctx, lines, cfg, L, F, ink) {
  ctx.font = anton(L, F, cfg.cap); ctx.lineWidth = 1.7 * L.S; ctx.lineJoin = "round"; ctx.strokeStyle = ink; ctx.textAlign = "left";
  lines.forEach((t, i) => ctx.strokeText(t, L.X(cfg.x), L.Y(cfg.cy[i]) + (cfg.cap * L.S) / 2));
}

function copy(ctx, lines, cfg, L, color) {
  ctx.font = `${cfg.size * L.S}px Newsreader`; ctx.fillStyle = color; ctx.textAlign = "left";
  lines.forEach((t, i) => ctx.fillText(t, L.X(cfg.x), L.Y(cfg.base[i])));
}

function wrap(ctx, text, maxW) {
  const out = []; let line = "";
  for (const w of text.split(" ")) { const t = line ? `${line} ${w}` : w; if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line); return out;
}

function roundClip(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else { ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
}

// Hero layer 1: background colour and the two-line copy.
export function heroStatic(f, L, dpr) {
  const { c, ctx } = makeCanvas(L.vw, L.vh, dpr);
  ctx.fillStyle = f.bg; ctx.fillRect(0, 0, L.vw, L.vh);
  const cp = L.hero.copy; ctx.font = `${cp.size * L.S}px Newsreader`; ctx.fillStyle = f.copy; ctx.textAlign = "left";
  const lines = cp.wrap ? wrap(ctx, f.lines.join(" "), cp.wrap * L.S) : f.lines;
  lines.forEach((t, i) => ctx.fillText(t, L.X(cp.x), L.Y(cp.base[0]) + i * (cp.lead || 33) * L.S));
  return c;
}

// Hero layer 2: the giant word, white on transparent, fitted so its ink is exactly the design width.
export function heroWord(f, L, F, dpr) {
  const { c, ctx } = makeCanvas(L.vw, L.vh, dpr), w = L.hero.word;
  ctx.font = "200px Anton"; ctx.textAlign = "left";
  const m = ctx.measureText(f.word), size = (200 * w.w * L.S) / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight);
  ctx.font = `${size}px Anton`; const m2 = ctx.measureText(f.word), ink = m2.actualBoundingBoxLeft + m2.actualBoundingBoxRight;
  const cap = F.cap * size, cy = L.Y(w.cy), base = cy + cap / 2;
  ctx.fillStyle = "#fff"; ctx.fillText(f.word, L.X(w.cx) - ink / 2 + m2.actualBoundingBoxLeft, base);
  return { c, cap, base };
}

// Hero layer 3: the starburst badge. It is drawn on top of the word and is never displaced.
export function heroOverlay(f, L, F, dpr) {
  const { c, ctx } = makeCanvas(L.vw, L.vh, dpr), b = L.hero.badge, cx = L.X(b.x), cy = L.Y(b.y), r = b.r * L.S;
  ctx.fillStyle = f.badge; ctx.beginPath();
  for (let i = 0; i < 44; i++) { const a = (i * Math.PI) / 22 - Math.PI / 2, rad = i % 2 ? r * 0.86 : r; ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); }
  ctx.closePath(); ctx.fill();
  const cap = 0.4 * r; ctx.font = `${cap / F.cap}px Anton`; ctx.fillStyle = f.badgeText; ctx.textAlign = "center";
  ctx.fillText("SOON", cx, cy + 0.2 * r); return c;
}

// Sections 1-3: one canvas each, drawn on the stage colour.
export function sectionCanvas(i, L, F, assets, dpr) {
  const { c, ctx } = makeCanvas(L.vw, L.vh, dpr);
  ctx.fillStyle = STAGE; ctx.fillRect(0, 0, L.vw, L.vh);
  if (i === 1) { outline(ctx, COPY.s1.outline, L.s1.outline, L, F, INK); copy(ctx, COPY.s1.copy, L.s1.copy, L, INK); }
  if (i === 2) {
    outline(ctx, COPY.s2.outline, L.s2.outline, L, F, INK); copy(ctx, COPY.s2.copy, L.s2.copy, L, INK);
    const p = L.s2.photo, w = p.w * L.S, h = p.h * L.S, x = L.X(p.x), y = L.Y(p.cy) - h / 2, img = assets.gym;
    ctx.save(); roundClip(ctx, x, y, w, h, p.r * L.S); ctx.clip();
    const k = Math.max(w / img.width, h / img.height), dw = img.width * k, dh = img.height * k; ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); ctx.restore();
  }
  if (i === 3) {
    const s = L.s3; outline(ctx, COPY.s3.outline, s.outline, L, F, INK); ctx.textAlign = "left";
    COPY.s3.blurbs.forEach((b, k) => {
      const cfg = s.blurbs[k], x = L.X(cfg.x), ls = "letterSpacing" in ctx;
      ctx.font = `600 ${s.titleSize * L.S}px "Archivo Narrow"`; ctx.fillStyle = "#9aa0bd"; if (ls) ctx.letterSpacing = `${1.4 * L.S}px`; ctx.fillText(b.title, x, L.Y(cfg.tb)); if (ls) ctx.letterSpacing = "0px";
      ctx.font = `${s.bodySize * L.S}px Newsreader`; ctx.fillStyle = INK;
      (cfg.join ? [b.lines.join(" ")] : b.lines).forEach((t, j) => ctx.fillText(t, x, L.Y(cfg.bb[j])));
    });
    if (s.dividers) { ctx.fillStyle = "#3a3a42"; s.dividers.xs.forEach((x) => ctx.fillRect(L.X(x), L.Y(s.dividers.y0), 1, (s.dividers.y1 - s.dividers.y0) * L.S)); }
  }
  return c;
}
