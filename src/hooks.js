import { useEffect, useRef, useState } from "react";
import { register } from "./scroll.js";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// ---- scroll reveal: one shared IntersectionObserver for every element ----
let revealIO; const cbs = new WeakMap();
function observeReveal(el, fn) {
  revealIO ||= new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { cbs.get(e.target)?.(); revealIO.unobserve(e.target); }
  }), { threshold: 0.01, rootMargin: "0px 0px -4% 0px" });
  cbs.set(el, fn); revealIO.observe(el);
  return () => { revealIO.unobserve(el); cbs.delete(el); };
}

// Adds `.in` once the element is in view (or already above it). A timer is a safety net so content never stays hidden.
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const show = () => el.classList.add("in");
    if (!("IntersectionObserver" in window)) { show(); return; }
    const stop = observeReveal(el, show);
    const t = setTimeout(() => { if (el.getBoundingClientRect().top < innerHeight * 0.98) { show(); stop(); } }, 1000);
    return () => { stop(); clearTimeout(t); };
  }, []);
  return ref;
}

// ---- scroll-linked CSS variables, all driven by the shared scheduler ----
function useScrollVar(measure, name) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let last;
    return register({ el, measure, apply: (v) => { if (v !== last) { last = v; el.style.setProperty(name, v); } } });
  }, []);
  return ref;
}

// --p (0→1) while a tall element's sticky child travels through it.
export const useScrollProgress = () => useScrollVar((r, vh) => clamp(-r.top / Math.max(1, r.height - vh)).toFixed(3), "--p");
// --p (0→1) as an ordinary element travels up through the viewport.
export function useElementProgress(start = 0.8, end = 0.3) {
  return useScrollVar((r, vh) => clamp((vh * start - r.top) / (r.height + vh * (start - end))).toFixed(3), "--p");
}

// [ref, seen]: becomes true once the element has been in view.
export function useInView() {
  const ref = useRef(null), [seen, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { set(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    const t = setTimeout(() => { if (el.getBoundingClientRect().top < innerHeight * 0.9) set(true); }, 1200);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [seen]);
  return [ref, seen];
}

// Animated number that eases to `target` (from `start` the first time when given).
export function useCountUp(target, { active = true, start, ms = 900 } = {}) {
  const [v, setV] = useState(start ?? target), from = useRef(start ?? target);
  useEffect(() => {
    if (!active) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); from.current = target; return; }
    const a = from.current, t0 = performance.now(); let id;
    const step = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); setV(Math.round(a + (target - a) * e)); if (k < 1) id = requestAnimationFrame(step); else from.current = target; };
    id = requestAnimationFrame(step); return () => cancelAnimationFrame(id);
  }, [target, active]);
  return v;
}

