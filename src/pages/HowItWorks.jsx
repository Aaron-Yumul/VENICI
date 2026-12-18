import { Link } from "react-router-dom";
import { Reveal, Tilt } from "../components/Fx.jsx";
import { Cta, PageHero } from "../components/Ui.jsx";
import Timeline from "../components/Timeline.jsx";
import { steps, goalTypes } from "../data/content.js";

export default function HowItWorks() {
  return (
    <>
      <PageHero title={["From download", "to progress."]} text="Six steps. Connecting a wearable is optional." />
      <section className="gx sec"><Timeline items={steps} /></section>
      <section className="gx sec">
        <Reveal as="h2" className="display sm">Pick a goal<br />that fits.</Reveal>
        <div className="grid">
          {goalTypes.map((g, i) => <Reveal key={g.id} delay={i * 0.1}><Tilt className="card"><h3>{g.title}</h3><p className="muted">{g.text}</p></Tilt></Reveal>)}
        </div>
        <Reveal className="center"><Link className="btn big" to="/download">Get the app</Link></Reveal>
      </section>
      <Cta title={["Ready", "when you are."]} />
    </>
  );
}
