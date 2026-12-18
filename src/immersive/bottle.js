import * as THREE from "three";
import { R, LENGTH, shellPoints, saucePoints, capPoints } from "./profile.js";
import { drawLabel } from "./art.js";

const lathe = (pts) => new THREE.LatheGeometry(pts.map(([r, u]) => new THREE.Vector2(r, u)), 128);

// A glass bottle built along +Y (base at 0, cap end at 686). The caller rotates the parent so the neck points right.
// Layers: glass shell (reflections only), sauce (transmission, so it refracts the page behind it), screw cap, label.
export function buildBottle(F, flavours) {
  const root = new THREE.Group(); root.rotation.order = "YZX"; // tilt about screen Z first, then yaw about the vertical axis
  const bottle = new THREE.Group(); bottle.rotation.z = -Math.PI / 2; root.add(bottle);
  const roll = new THREE.Group(); bottle.add(roll); // spins about the bottle's own long axis
  const disposables = [];
  const keep = (o) => { disposables.push(o); return o; };

  const glass = new THREE.Mesh(keep(lathe(shellPoints())), keep(new THREE.MeshPhysicalMaterial({
    color: 0x000000, roughness: 0.02, metalness: 0, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, envMapIntensity: 0.55, depthWrite: false,
  })));
  glass.renderOrder = 4;

  const f0 = flavours[0];
  const sauceMat = keep(new THREE.MeshPhysicalMaterial({
    color: f0.sauce, transmission: 0.96, roughness: 0.06, ior: 1.38, thickness: 2 * R, attenuationColor: new THREE.Color(f0.att), attenuationDistance: f0.attMul * R,
    specularIntensity: 1, envMapIntensity: 0.35, emissive: new THREE.Color(f0.emissive), emissiveIntensity: 0.4,
  }));
  // Backlit glow: emissive is strongest where the sauce faces the camera and fades toward the rims.
  sauceMat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n totalEmissiveRadiance *= pow(clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.6);");
  };
  sauceMat.customProgramCacheKey = () => "venici-sauce";
  const sauce = new THREE.Mesh(keep(lathe(saucePoints())), sauceMat);

  const cap = new THREE.Mesh(keep(lathe(capPoints())), keep(new THREE.MeshPhysicalMaterial({
    color: 0x17171b, roughness: 0.38, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 1,
  })));
  const band = new THREE.Mesh(keep(new THREE.CylinderGeometry(40.6, 40.6, 11, 96, 1, true)), keep(new THREE.MeshStandardMaterial({ color: 0xf26a1b, roughness: 0.4, side: THREE.DoubleSide })));
  band.position.y = 606;

  const labelTex = flavours.map((f) => { const t = new THREE.CanvasTexture(drawLabel(f, F)); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return keep(t); });
  const labelMat = keep(new THREE.MeshStandardMaterial({ color: f0.ink, alphaMap: labelTex[0], transparent: true, roughness: 0.45, depthWrite: false }));
  const label = new THREE.Mesh(keep(new THREE.CylinderGeometry(R + 0.8, R + 0.8, 230, 128, 1, true, THREE.MathUtils.degToRad(-125), THREE.MathUtils.degToRad(250))), labelMat);
  label.position.y = 165; label.renderOrder = 3;

  roll.add(sauce, cap, band, label, glass);

  return {
    root, bottle, roll,
    setFlavour(i) {
      const f = flavours[i];
      sauceMat.color.set(f.sauce); sauceMat.attenuationColor.set(f.att); sauceMat.attenuationDistance = f.attMul * R; sauceMat.emissive.set(f.emissive);
      labelMat.color.set(f.ink); labelMat.alphaMap = labelTex[i];
    },
    dispose() { disposables.forEach((d) => d.dispose && d.dispose()); },
  };
}
export { LENGTH };
