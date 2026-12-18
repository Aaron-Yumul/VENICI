// One shared scroll scheduler. Each frame it first READS every registered element's position,
// then WRITES all the results, so the browser never alternates read/write (layout thrash).
// Elements far off-screen are skipped; they get one final clamped update when they leave.
const tasks = new Set();
let raf = 0;

function frame() {
  raf = 0;
  const vh = innerHeight, jobs = [];
  tasks.forEach((t) => {
    const r = t.el.getBoundingClientRect();
    const out = r.bottom < -vh * 0.5 ? 1 : r.top > vh * 1.5 ? -1 : 0;
    if (out && t.out === out) return;
    t.out = out;
    jobs.push([t, t.measure(r, vh)]);
  });
  jobs.forEach(([t, v]) => t.apply(v));
}
const request = () => { if (!raf) raf = requestAnimationFrame(frame); };

if (typeof window !== "undefined") {
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  addEventListener("load", request);
  if ("ResizeObserver" in window) new ResizeObserver(request).observe(document.documentElement);
}

export function register(task) {
  tasks.add(task); request();
  return () => tasks.delete(task);
}
