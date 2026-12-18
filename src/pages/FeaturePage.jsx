import { Link, Navigate, useParams } from "react-router-dom";
import { Reveal, Tilt } from "../components/Fx.jsx";
import { Cta, PageHero } from "../components/Ui.jsx";
import { Device, featureLink } from "../components/Showcase.jsx";
import { features } from "../data/content.js";

export default function FeaturePage() {
  const { slug } = useParams();
  const f = features.find((x) => x.id === slug);
  if (!f) return <Navigate to="/features" replace />;
  if (f.to) return <Navigate to={f.to} replace />;
  const related = f.related.map((id) => features.find((x) => x.id === id));
  return (
    <>
      <PageHero title={f.title.split(" ")} text={f.text} />
      <section className="showcase gx">
        <Reveal className="fromL"><h2 className="display sm">What you can do.</h2><ul className="ticks">{f.points.map((p) => <li key={p}>{p}</li>)}</ul></Reveal>
        <div className="device"><Device id={f.id} /></div>
      </section>
      <section className="gx sec">
        <Reveal as="h2" className="display sm">Works with.</Reveal>
        <div className="grid">{related.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.1}><Link to={featureLink(r)}><Tilt className="card"><h3>{r.title}</h3><p className="muted">{r.short}</p></Tilt></Link></Reveal>))}</div>
      </section>
      <Cta />
    </>
  );
}
