import { useState } from "react";
import { Reveal, Tilt } from "../components/Fx.jsx";
import { Faq, Field, PageHero } from "../components/Ui.jsx";
import { Phone, BodyAgeScreen } from "../components/AppScreens.jsx";
import { AppleIcon, AndroidIcon } from "../components/Icons.jsx";
import { downloads } from "../config.js";
import { faqs } from "../data/content.js";

const GET = [
  { title: "Log in a few taps", text: "Add meals, workouts and cardio from your phone or tablet." },
  { title: "Wearables included", text: "Track with supported wearables and see heart rate, steps and active minutes." },
  { title: "Know your Body Age", text: "See how your body compares with your age and what moves the number." },
  { title: "Stay on target", text: "Set a goal, follow your progress and earn achievements along the way." },
];

export default function Download() {
  const [email, setEmail] = useState(""), [err, setErr] = useState(""), [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
    setErr(""); setDone(true); // TODO: send `email` to your mailing list before launch
  };
  return (
    <>
      <PageHero title={["Coming to", "your phone", "and tablet."]} text="Venici is an app for phones and tablets. It is not available to download yet. Leave your email and we will tell you the moment it is." />
      <section className="showcase gx">
        <Reveal className="fromL">
          {downloads.length > 0 ? (
            <div className="dl-links">{downloads.map((d) => <a key={d.url} className="btn big" href={d.url}>{d.label}</a>)}</div>
          ) : done ? (
            <div className="thanks"><h2 className="display sm">You are<br />on the list.</h2><p className="lead">We will email {email} when Venici is ready to download.</p></div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <Field label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={err} autoComplete="email" />
              <button className="btn big" type="submit">Notify me at launch</button>
              <small className="muted">One email when the app is available. Nothing else.</small>
            </form>
          )}
          <ul className="coming" aria-label="Coming to Apple and Android phones and tablets"><li><AppleIcon width="16" height="16" />Apple</li><li><AndroidIcon width="18" height="18" />Android</li></ul>
        </Reveal>
        <Tilt className="phone-wrap" max={10}><Phone title="Body Age"><BodyAgeScreen /></Phone></Tilt>
      </section>
      <section className="gx sec">
        <Reveal as="h2" className="display sm">What you will get.</Reveal>
        <div className="grid">{GET.map((g, i) => <Reveal key={g.title} delay={(i % 4) * 0.08}><Tilt className="card"><h3>{g.title}</h3><p className="muted">{g.text}</p></Tilt></Reveal>)}</div>
      </section>
      <section className="gx sec"><Reveal as="h2" className="display sm">Quick answers.</Reveal><Faq items={faqs.filter((f) => /Where can I get|wearables|medical/.test(f.q))} /></section>
    </>
  );
}
