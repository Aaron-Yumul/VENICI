import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Fx.jsx";
import { Field, PageHero } from "../components/Ui.jsx";

const blank = { name: "", email: "", topic: "General question", message: "" };

export default function Contact() {
  const [f, setF] = useState(blank), [e, setE] = useState({}), [sent, setSent] = useState(false);
  const set = (k) => (ev) => setF({ ...f, [k]: ev.target.value });
  const submit = (ev) => {
    ev.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Enter a valid email address.";
    if (f.message.trim().length < 10) er.message = "Write at least a sentence.";
    setE(er);
    if (!Object.keys(er).length) setSent(true); // front-end only: nothing is sent yet
  };
  return (
    <>
      <PageHero title={["Say", "hello."]} text="Questions, feedback or ideas. We read everything." />
      <section className="gx sec contact">
        {sent ? (
          <Reveal className="thanks"><h2 className="display sm">Thank you,<br />{f.name.split(" ")[0]}.</h2><p className="lead">Your message is in. Meanwhile, the <Link to="/faq" className="lnk">FAQ</Link> may already have your answer.</p></Reveal>
        ) : (
          <Reveal as="form" className="form wide" onSubmit={submit} noValidate>
            <Field label="Name" value={f.name} onChange={set("name")} error={e.name} autoComplete="name" />
            <Field label="Email" type="email" value={f.email} onChange={set("email")} error={e.email} autoComplete="email" />
            <Field as="select" label="Topic" value={f.topic} onChange={set("topic")}><option>General question</option><option>Feedback</option><option>Wearable support</option><option>Report a problem</option></Field>
            <Field as="textarea" label="Message" rows="6" value={f.message} onChange={set("message")} error={e.message} />
            <button className="btn big" type="submit">Send message</button>
          </Reveal>
        )}
      </section>
    </>
  );
}
