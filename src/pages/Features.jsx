import { useState } from "react";
import { Link } from "react-router-dom";
import { Cta, PageHero } from "../components/Ui.jsx";
import { featureLink } from "../components/Showcase.jsx";
import { features } from "../data/content.js";

const CATS = ["All", "Log", "Measure", "Progress", "Together"];

export default function Features() {
  const [c, setC] = useState("All");
  const list = features.filter((f) => c === "All" || f.cat === c);
  return (
    <>
      <PageHero title={["Everything", "you track,", "together."]} text={`${features.length} features across logging, measuring, progress and training with others. Pick one to see it.`} />
      <section className="gx sec">
        <div className="chips left" role="group" aria-label="Filter features">
          {CATS.map((x) => <button key={x} className={x === c ? "on pillb" : "pillb"} aria-pressed={x === c} onClick={() => setC(x)}>{x}</button>)}
        </div>
        <div className="fgrid" key={c}>
          {list.map((f, i) => (
            <Link className="fcard" key={f.id} to={featureLink(f)} style={{ "--i": i }}>
              <span className="tag">{f.cat}</span><h3>{f.title}</h3><p className="muted">{f.text}</p><span className="go">Explore</span>
            </Link>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
