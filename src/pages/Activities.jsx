import { Link } from "react-router-dom";
import { Reveal, Tilt } from "../components/Fx.jsx";
import { Cta, PageHero } from "../components/Ui.jsx";
import { activities } from "../data/content.js";

export default function Activities() {
  return (
    <>
      <PageHero title={["Every way", "you move."]} text="Log any of these in Venici. Hover Activities in the menu to open one directly." />
      <section className="gx sec">
        <div className="grid">{activities.map((a, i) => (
          <Reveal key={a.id} delay={(i % 3) * 0.1}><Link to={`/activities/${a.id}`}>
            <Tilt className="card"><b className="n">0{i + 1}</b><h3>{a.title}</h3><p className="muted">{a.text}</p></Tilt></Link></Reveal>))}</div>
      </section>
      <Cta />
    </>
  );
}
