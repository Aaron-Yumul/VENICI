import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import Lenis from "lenis";
import { FLAVOURS, CELLS, STAGE, getLayout, textureRatio } from "./config.js";
import { clamp, smooth, easeIn, easeOut, easeInOut, invEaseInOut } from "./math.js";
import { loadAssets, measureFonts, heroStatic, heroWord, heroOverlay, sectionCanvas } from "./draw.js";
import { drawSheet, drawShadow } from "./art.js";
import { buildBottle } from "./bottle.js";
import { LENGTH, R } from "./profile.js";

const HERO_VERT = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
// The flavour switch: a wavy edge sweeps right to left; the old word is dragged left and bent into S-curves, the new one slides in from the right.
const HERO_FRAG = `
uniform sampler2D tA, tB, wA, wB, oA, oB;
uniform vec3 cwA, cwB;
uniform float pw, baseUv, capUv;
varying vec2 vUv;
float inside(vec2 p){ return step(0.0, p.x) * step(p.x, 1.0) * step(0.0, p.y) * step(p.y, 1.0); }
void main(){
  vec2 uv = vUv;
  float wave = 0.045 * sin(uv.y * 7.0 + pw * 6.28318) + 0.025 * sin(uv.y * 15.0 - pw * 9.0);
  float edge = mix(1.12, -0.12, pw) + wave * smoothstep(0.0, 0.15, pw) * smoothstep(1.0, 0.85, pw);
  float onNew = step(edge, uv.x);
  float d = (uv.x - edge) / 0.16;
  float near = exp(-d * d);
  float s = sin((uv.y - baseUv) / capUv * 6.28318 + 1.2);
  float bend = 0.07 * near * s * smoothstep(0.0, 0.12, pw) * smoothstep(1.0, 0.88, pw);
  vec2 uo = uv + vec2(pw * 0.30 + bend, 0.0);
  vec2 un = uv + vec2(-(1.0 - pw) * 0.22 + bend, 0.0);
  float mo = texture2D(wA, uo).a * inside(uo);
  float mn = texture2D(wB, un).a * inside(un);
  vec3 col = mix(texture2D(tA, uv).rgb, texture2D(tB, uv).rgb, onNew);
  col = mix(col, cwA, mo * (1.0 - onNew));
  col = mix(col, cwB, mn * onNew);
  vec4 ov = mix(texture2D(oA, uv), texture2D(oB, uv), onNew);
  col = mix(col, ov.rgb, ov.a);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

function tex(canvas, mips = false) {
  const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = mips; t.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.magFilter = THREE.LinearFilter; return t;
}

export async function startImmersive(host) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = host.querySelector(".im-canvas");
  const assets = await loadAssets();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  if (!renderer.getContext()) throw new Error("WebGL unavailable");
  const root = document.documentElement, q = (id) => host.querySelector(`[data-id="${id}"]`);

  let L, F = measureFonts(), vw = 0, vh = 0, dpr = 1, CAMZ = 1, KZ = 1;
  let T = { hero: [], sec: [] }, objs = [], dead = false, raf = 0, lenis = null, lastY = -1, dirty = true, ready = false;
  let cur = 0, sw = null, lastSwitch = performance.now(), recolourTimer = 0, resizeTimer = 0, autoTimer = 0;

  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(STAGE);
  const camera = new THREE.PerspectiveCamera(18, 1, 1, 10000);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-0.6, 1, 0.9).multiplyScalar(1000); scene.add(sun);

  // ---- page layers: hero (shader) + three section planes, all deep at z = -1100 ----
  const quad = new THREE.PlaneGeometry(1, 1);
  const U = { tA: { value: null }, tB: { value: null }, wA: { value: null }, wB: { value: null }, oA: { value: null }, oB: { value: null },
    cwA: { value: new THREE.Color(FLAVOURS[0].wordColor) }, cwB: { value: new THREE.Color(FLAVOURS[0].wordColor) }, pw: { value: 0 }, baseUv: { value: 0.5 }, capUv: { value: 0.5 } };
  const heroMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: HERO_VERT, fragmentShader: HERO_FRAG });
  const secMats = [1, 2, 3].map(() => new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const planes = [new THREE.Mesh(quad, heroMat), ...secMats.map((m) => new THREE.Mesh(quad, m))];
  planes.forEach((p) => { p.position.z = -1100; scene.add(p); });

  // ---- floating objects (one shared sheet, UV-cropped per cell, alpha-tested so the glass can refract them) ----
  const sheet = new THREE.CanvasTexture(drawSheet()); sheet.colorSpace = THREE.SRGBColorSpace; sheet.anisotropy = 4;
  const sheetMat = new THREE.MeshBasicMaterial({ map: sheet, alphaTest: 0.5, side: THREE.DoubleSide });
  const cellGeo = CELLS.map((c) => {
    const g = new THREE.PlaneGeometry(1, 1), uv = g.attributes.uv, u0 = c.x, u1 = c.x + c.w, v0 = 1 - (c.y + c.h), v1 = 1 - c.y;
    uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0); uv.needsUpdate = true; return g;
  });
  const objGroup = new THREE.Group(); scene.add(objGroup);

  // ---- bottle + shadow ----
  const B = buildBottle(F, FLAVOURS); scene.add(B.root);
  const shadowTex = new THREE.CanvasTexture(drawShadow()); shadowTex.colorSpace = THREE.SRGBColorSpace;
  const shadow = new THREE.Mesh(quad, new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.5, depthWrite: false })); scene.add(shadow);

  function disposeTextures() {
    [...T.hero.flatMap((h) => [h.stat, h.word, h.over]), ...T.sec].forEach((t) => t && t.dispose()); T = { hero: [], sec: [] };
  }
  function setHero(a, b) {
    const A = T.hero[a], Bn = T.hero[b];
    U.tA.value = A.stat; U.tB.value = Bn.stat; U.wA.value = A.word; U.wB.value = Bn.word; U.oA.value = A.over; U.oB.value = Bn.over;
    U.cwA.value.set(FLAVOURS[a].wordColor); U.cwB.value.set(FLAVOURS[b].wordColor);
    U.baseUv.value = 1 - Bn.base / vh; U.capUv.value = Bn.cap / vh;
  }

  function layoutFront() {
    host.style.setProperty("--vh", `${vh}px`); host.style.setProperty("--cap-shift", String(F.capCentre - 0.5));
    root.style.setProperty("--nav-cy", `${Math.max(L.Y(L.navCy), 40)}px`);
    for (const [id, s] of Object.entries(L.solids)) {
      const el = q(id); if (!el) continue; const size = (s.cap * L.S) / F.cap;
      Object.assign(el.style, { fontSize: `${size}px`, top: `${L.Y(s.cy) - F.capCentre * size}px`, left: `${L.X(s.x)}px`, transform: s.edge === "right" ? "translateX(-100%)" : "none" });
    }
    for (const [id, p] of Object.entries(L.pills)) {
      const el = q(`pill-${id}`); if (!el) continue;
      Object.assign(el.style, { left: `${L.X(p.x)}px`, top: `${L.Y(p.cy) - (p.h * L.S) / 2}px`, width: `${p.w * L.S}px`, height: `${p.h * L.S}px`, fontSize: `${(p.cap * L.S) / F.cap}px` });
    }
    const hit = q("word-hit");
    if (hit) { const w = L.hit.w * L.S, h = w * L.hit.k; Object.assign(hit.style, { width: `${w}px`, height: `${h}px`, left: `${L.X(L.hit.cx) - w / 2}px`, top: `${L.Y(L.hit.cy) - h / 2}px` }); }
  }

  function buildObjects() {
    objGroup.clear();
    objs = L.objects.map((o) => {
      const c = CELLS[o.cell], mesh = new THREE.Mesh(cellGeo[o.cell], sheetMat); objGroup.add(mesh);
      return { mesh, sec: o.sec, rx: L.X(o.x), ry: L.Y(o.y), w: o.w * L.S, h: o.w * (c.h / c.w) * L.S, rot: o.rot, par: o.par, float: o.float, phase: Math.random() * 6.28 };
    });
  }

  function applyLayout() {
    vw = innerWidth; vh = innerHeight; L = getLayout(vw, vh); dpr = textureRatio(vw, vh, devicePixelRatio || 1);
    renderer.setPixelRatio(dpr); renderer.setSize(vw, vh, false);
    CAMZ = vh / 2 / Math.tan(THREE.MathUtils.degToRad(9)); KZ = (CAMZ + 1100) / CAMZ;
    camera.aspect = vw / vh; camera.position.set(0, 0, CAMZ); camera.far = CAMZ + 3000; camera.updateProjectionMatrix();
    disposeTextures();
    T.hero = FLAVOURS.map((f) => { const w = heroWord(f, L, F, Math.min(dpr, 1.25)); return { stat: tex(heroStatic(f, L, dpr)), word: tex(w.c), over: tex(heroOverlay(f, L, F, 1)), cap: w.cap, base: w.base }; });
    T.sec = [1, 2, 3].map((i) => tex(sectionCanvas(i, L, F, assets, dpr)));
    T.sec.forEach((t, i) => { secMats[i].map = t; secMats[i].needsUpdate = true; });
    setHero(sw ? sw.from : cur, sw ? sw.to : cur);
    planes.forEach((p) => p.scale.set(vw * KZ, vh * KZ, 1));
    buildObjects(); layoutFront(); dirty = true;
  }

  // ---- flavour switch (1.35 s) ----
  function recolour(toId) {
    const els = document.querySelectorAll("[data-wipe]");
    els.forEach((el) => { // each element recolours when the wipe edge passes its horizontal centre
      const r = el.getBoundingClientRect(), x = clamp((r.left + r.width / 2) / vw), p = clamp((1.12 - x) / 1.24);
      el.style.transitionDelay = `${(0.23 + 0.84 * invEaseInOut(p)).toFixed(3)}s`;
    });
    root.dataset.hero = toId;
    clearTimeout(recolourTimer); recolourTimer = setTimeout(() => els.forEach((el) => { el.style.transitionDelay = ""; }), 2200);
  }
  function startSwitch(now) {
    if (sw || reduced || dead) return;
    sw = { t0: now, from: cur, to: 1 - cur, swapped: false }; setHero(sw.from, sw.to); recolour(FLAVOURS[sw.to].id); lastSwitch = now;
  }
  const onHit = () => startSwitch(performance.now());
  const hitEl = q("word-hit"); if (hitEl && !reduced) hitEl.addEventListener("click", onHit); else if (hitEl) hitEl.disabled = true;

  if (!reduced) lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
  const scrollNow = () => (lenis ? lenis.animatedScroll : window.scrollY);
  if (!reduced) autoTimer = setInterval(() => {
    if (document.hidden || sw) return; const now = performance.now();
    if (scrollNow() / vh >= 0.25) { lastSwitch = now; return; }
    if (now - lastSwitch >= 4000) startSwitch(now);
  }, 300);

  const tmp = new THREE.Vector3();
  function placeBottle(sc, off, hidden) {
    const lenPx = L.bottle.len * L.S, bs = lenPx / LENGTH, z = R * bs + 30, mag = CAMZ / (CAMZ - z);
    const tilt = -0.087 * (1 - smooth(0, 0.9, sc)), yawP = smooth(2.25, 3.0, sc);
    const baseX = L.X(L.bottle.cx) - lenPx / 2 + off, baseY = L.Y(L.bottle.cy);
    B.root.position.set((baseX - vw / 2) / mag, (vh / 2 - baseY) / mag, z); B.root.scale.setScalar(bs / mag);
    B.root.rotation.set(0, 0.7 * yawP, tilt); B.roll.rotation.y = 0.55 + sc * Math.PI; B.root.visible = !hidden;
    shadow.visible = !hidden; if (hidden) return;
    B.root.updateMatrixWorld(true); tmp.set(0, LENGTH / 2, 0); B.bottle.localToWorld(tmp);
    const m2 = CAMZ / (CAMZ - tmp.z), sx = vw / 2 + tmp.x * m2, sy = vh / 2 - tmp.y * m2, kz = (CAMZ + 1097) / CAMZ;
    shadow.position.set((sx + 10 * L.S - vw / 2) * kz, (vh / 2 - (sy + 0.95 * R * bs)) * kz, -1097);
    shadow.scale.set(lenPx * (1.05 - 0.3 * yawP) * kz, 1.2 * R * bs * kz, 1);
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (document.hidden || dead) return;
    if (lenis) lenis.raf(now);
    const y = scrollNow(), sc = clamp(y / vh, 0, 3), t = now / 1000;
    let off = 0, hidden = false, pw = 0;
    if (sw) {
      const e = (now - sw.t0) / 1000, dist = vw * 0.5 + 0.8 * L.bottle.len * L.S;
      if (e < 0.43) off = -dist * easeIn(e / 0.43); else if (e < 0.9) hidden = true; else if (e < 1.35) off = dist * (1 - easeOut((e - 0.9) / 0.45));
      if (!sw.swapped && e >= 0.43) { B.setFlavour(sw.to); sw.swapped = true; } // also covers a frame that jumps past this moment
      pw = e < 0.23 ? 0 : e > 1.07 ? 1 : easeInOut((e - 0.23) / 0.84);
      if (e >= 1.35) { cur = sw.to; B.setFlavour(cur); sw = null; pw = 0; off = 0; hidden = false; setHero(cur, cur); lastSwitch = now; dirty = true; }
    }
    const idle = !reduced && sc < 1.05;
    if (!(dirty || sw || idle || y !== lastY)) return; // nothing moved: skip the draw
    lastY = y; dirty = false; U.pw.value = pw;
    planes.forEach((p, i) => { p.visible = Math.abs(i * vh - y) < vh * 1.02; p.position.y = -(i * vh - y) * KZ; });
    for (const o of objs) {
      const d = y - o.sec * vh; let sy = o.ry + o.sec * vh - y - d * (o.par - 1), rot = o.rot + (o.par > 1 ? d * 0.00045 : 0);
      if (o.float && !reduced) { sy += Math.sin(t * 0.9 + o.phase) * 3; rot += Math.sin(t * 0.6 + o.phase) * 0.02; }
      const vis = sy > -300 && sy < vh + 300; o.mesh.visible = vis; if (!vis) continue;
      o.mesh.position.set((o.rx - vw / 2) * KZ, (vh / 2 - sy) * KZ, -1100); o.mesh.rotation.z = rot; o.mesh.scale.set(o.w * KZ, o.h * KZ, 1);
    }
    placeBottle(sc, off, hidden);
    renderer.render(scene, camera);
    if (!ready) { ready = true; host.classList.add("is-ready"); }
  }

  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (!dead) applyLayout(); }, 150); };
  addEventListener("resize", onResize);
  try { applyLayout(); } catch (e) { destroy(); throw e; }
  raf = requestAnimationFrame(frame);

  function destroy() {
    if (dead) return; dead = true; cancelAnimationFrame(raf); clearInterval(autoTimer); clearTimeout(resizeTimer); clearTimeout(recolourTimer);
    removeEventListener("resize", onResize); hitEl && hitEl.removeEventListener("click", onHit);
    document.querySelectorAll("[data-wipe]").forEach((el) => { el.style.transitionDelay = ""; });
    lenis && lenis.destroy(); disposeTextures(); B.dispose(); sheet.dispose(); shadowTex.dispose(); sheetMat.dispose(); heroMat.dispose(); secMats.forEach((m) => m.dispose());
    cellGeo.forEach((g) => g.dispose()); quad.dispose(); pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss();
  }
  return { destroy };
}
