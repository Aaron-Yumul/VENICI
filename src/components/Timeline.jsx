import { Reveal } from "./Fx.jsx";
import { useElementProgress } from "../hooks.js";

// Vertical steps with a line that fills as you scroll.
export default function Timeline({ items }) {
  const ref = useElementProgress(0.75, 0.35);
  return (
    <ol className="tl" ref={ref}>
      {items.map((s, i) => (
        <Reveal as="li" key={s.title}>
          <span className="tl-dot" aria-hidden="true" /><b className="tl-n">0{i + 1}</b>
          <div><h3>{s.title}</h3><p className="muted">{s.text}</p></div>
        </Reveal>
      ))}
    </ol>
  );
}
