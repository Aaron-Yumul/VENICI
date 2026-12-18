import { Reveal } from "../components/Fx.jsx";
import { Cta } from "../components/Ui.jsx";
import { sessions } from "../data/mock.js";
import { sessionSteps } from "../data/content.js";

// Information only: these are static examples of the in-app screens.
const HOST_EXAMPLE = [["Session name", "Sunrise Intervals"], ["Type", "Cardio"], ["Day and time", "Sat · 6:00 AM"], ["Place", "City Oval Track"], ["Spots", "12"]];

export default function Sessions() {
  return (
    <>
      <section className="banner short">
        <img src="/images/gym.jpg" width="927" height="592" loading="lazy" decoding="async" alt="" />
        <Reveal className="banner-text gx"><h1 className="display">Train<br />together.</h1><p>A look at group workout and cardio sessions.</p></Reveal>
      </section>
      <section className="gx sec">
        <Reveal><p className="notice" role="note"><b>Preview only.</b> The examples below show how Upcoming sessions and Host your own look in the app.</p></Reveal>
        <div className="grid">{sessionSteps.map((s, i) => <Reveal key={s.title} delay={i * 0.1}><div className="card"><b className="n">0{i + 1}</b><h3>{s.title}</h3><p className="muted">{s.text}</p></div></Reveal>)}</div>
      </section>

      <section className="showcase gx">
        <Reveal className="fromL"><h2 className="display sm">Upcoming.</h2><p className="lead">Every session shows its type, when and where it happens, and how many spots are filled.</p></Reveal>
        <figure className="device example" aria-label="Example of upcoming sessions">
          <figcaption className="exbadge">Example</figcaption>
          {sessions.slice(0, 4).map((s) => (
            <div className="ex-row" key={s.id}>
              <div><b>{s.title}</b><small>{s.type} · {s.when} · {s.place}</small>
                <div className="meter" aria-hidden="true"><i style={{ width: `${(s.going / s.spots) * 100}%` }} /></div></div>
              <span className="ex-count">{s.going}/{s.spots}</span>
            </div>
          ))}
        </figure>
      </section>

      <section className="showcase flip gx">
        <Reveal className="fromR"><h2 className="display sm">Host<br />your own.</h2><p className="lead">A short form is all it takes: a name, type, time, place and number of spots.</p></Reveal>
        <figure className="device example" aria-label="Example of the host your own form">
          <figcaption className="exbadge">Example</figcaption>
          {HOST_EXAMPLE.map(([l, v]) => <div className="ex-field" key={l}><span>{l}</span><div>{v}</div></div>)}
          <div className="ex-btn" aria-hidden="true">Create session</div>
        </figure>
      </section>
      <Cta />
    </>
  );
}
