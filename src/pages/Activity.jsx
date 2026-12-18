import { Link, Navigate, useParams } from "react-router-dom";
import { Reveal, Tilt } from "../components/Fx.jsx";
import { Cta, PageHero } from "../components/Ui.jsx";
import { ActivityMock } from "../components/Mocks.jsx";
import { featureLink } from "../components/Showcase.jsx";
import { activities, features } from "../data/content.js";

export default function Activity() {
  const { slug } = useParams();
  const a = activities.find((x) => x.id === slug);
  if (!a) return <Navigate to="/activities" replace />;
  const used = a.features.map((id) => features.find((x) => x.id === id));
  return (
    <>
      <PageHero title={a.title.split(" ")} text={a.text} />
      <section className="showcase gx">
        <Reveal className="fromL"><h2 className="display sm">What you<br />can record.</h2><ul className="ticks">{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <Link className="btn" to="/download">Track {a.title.toLowerCase()} in the app</Link></Reveal>
        <div className="device"><ActivityMock a={a} /></div>
      </section>
      <section className="gx sec">
        <Reveal as="h2" className="display sm">Features<br />it uses.</Reveal>
        <div className="grid">{used.map((f, i) => <Reveal key={f.id} delay={i * 0.1}><Link to={featureLink(f)}><Tilt className="card"><h3>{f.title}</h3><p className="muted">{f.short}</p></Tilt></Link></Reveal>)}</div>
      </section>
      <section className="gx sec">
        <Reveal as="h2" className="display sm">More activities.</Reveal>
        <div className="chips more-acts">{activities.filter((x) => x.id !== a.id).map((x) => <Link key={x.id} className="pillb" to={`/activities/${x.id}`}>{x.title}</Link>)}</div>
      </section>
      <Cta />
    </>
  );
}
