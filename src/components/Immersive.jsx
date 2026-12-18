import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { COPY, FLAVOURS } from "../immersive/config.js";

// The home page: one pinned 3D glass bottle, four full-screen sections scrolling behind it.
// Everything that must sit in front of the bottle, or be clickable, is real DOM here (positioned by the engine);
// everything that sits behind the glass is drawn into the WebGL scene. Visually hidden copies keep it readable
// for screen readers, and the whole thing degrades to a plain static layout when WebGL is unavailable.
export default function Immersive() {
  const host = useRef(null), [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = document.documentElement; el.dataset.immersive = "1"; el.dataset.hero = "a";
    let engine = null, dead = false;
    import("../immersive/engine.js")
      .then((m) => m.startImmersive(host.current))
      .then((e) => { if (dead) e.destroy(); else engine = e; })
      .catch((err) => { console.warn("Venici: 3D scene unavailable, showing the static layout.", err); if (!dead) setFallback(true); });
    return () => { dead = true; engine && engine.destroy(); delete el.dataset.immersive; delete el.dataset.hero; el.style.removeProperty("--nav-cy"); };
  }, []);

  const { s1, s2, s3, hero } = COPY;
  return (
    <div ref={host} className={`immersive${fallback ? " no-gl" : ""}`}>
      {!fallback && <canvas className="im-canvas" aria-hidden="true" />}

      <section className="im-sec" aria-label="Fuel and move">
        <div className="im-copy">
          <h1>Venici. Fuel and move.</h1>
          {FLAVOURS.map((f) => <p key={f.id}><strong>{f.word}.</strong> {f.lines.join(" ")}</p>)}
        </div>
        <button type="button" className="im-hit" data-id="word-hit" aria-label="Switch between Fuel and Move" />
        <Link className="fx-pill" data-id="pill-hero" data-wipe to={hero.pill.to}><span>{hero.pill.text}</span></Link>
      </section>

      <section className="im-sec" aria-label="Nutrition">
        <div className="im-copy"><h2>{s1.outline.join(" ")} {s1.solid.join(" ")}.</h2><p>{s1.copy.join(" ")}</p></div>
        <span className="fx-solid" data-id="s1a" aria-hidden="true">{s1.solid[0]}</span>
        <span className="fx-solid" data-id="s1b" aria-hidden="true">{s1.solid[1]}</span>
        <Link className="fx-pill" data-id="pill-s1" to={s1.pill.to}><span>{s1.pill.text}</span></Link>
      </section>

      <section className="im-sec" aria-label="Training">
        <div className="im-copy"><h2>{s2.outline.join(" ")}</h2><p>{s2.copy.join(" ")}</p></div>
      </section>

      <section className="im-sec" aria-label="One app">
        <div className="im-copy">
          <h2>{s3.outline.join(" ")} {s3.solid.join(" ")}.</h2>
          <ul>{s3.blurbs.map((b) => <li key={b.title}><strong>{b.title}.</strong> {b.lines.join(" ")}</li>)}</ul>
        </div>
        <span className="fx-solid" data-id="s3a" aria-hidden="true">{s3.solid[0]}</span>
        <span className="fx-solid" data-id="s3b" aria-hidden="true">{s3.solid[1]}</span>
        <Link className="fx-pill" data-id="pill-s3" to={s3.pill.to}><span>{s3.pill.text}</span></Link>
      </section>

      <div className="im-veil" aria-hidden="true" />
    </div>
  );
}
