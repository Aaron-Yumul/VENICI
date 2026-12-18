import { Reveal, Tilt } from "../components/Fx.jsx";
import { Cta, PageHero } from "../components/Ui.jsx";
import { principles, standards } from "../data/content.js";

const Grid = ({ items }) => (
  <div className="grid">{items.map((p, i) => <Reveal key={p.title} delay={(i % 3) * 0.1}><Tilt className="card"><h3>{p.title}</h3><p className="muted">{p.text}</p></Tilt></Reveal>)}</div>
);

export default function About() {
  return (
    <>
      <PageHero title={["Fitness tracking,", "not fitness", "juggling."]} text="Venici is a fitness and nutrition tracking app for phones and tablets. It exists because tracking should not take four apps." />
      <section className="gx sec"><Reveal as="h2" className="display sm">What we believe.</Reveal><Grid items={principles} /></section>
      <section className="gx sec"><Reveal as="h2" className="display sm">What you can<br />count on.</Reveal><Grid items={standards} /></section>
      <Cta title={["See it for", "yourself."]} />
    </>
  );
}
