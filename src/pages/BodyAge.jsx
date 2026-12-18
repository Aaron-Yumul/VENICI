import { useMemo, useState } from "react";
import { Reveal, Tilt } from "../components/Fx.jsx";
import { Cta, Faq, Field, PageHero, Seg } from "../components/Ui.jsx";
import { calculateBodyAge, sampleProfile, verdict, SEX, EXERCISE, DIET, SMOKING } from "../lib/bodyAge.js";
import { useCountUp } from "../hooks.js";
import { factors, reading, faqs } from "../data/content.js";

const ACC = { basic: "Basic", good: "Good", detailed: "Detailed" };
const today = new Date().toISOString().slice(0, 10);

export default function BodyAge() {
  const [f, setF] = useState({ ...sampleProfile(), sysBp: "", diaBp: "", waist: "", smoking: "" });
  const res = useMemo(() => calculateBodyAge(f), [f]);
  const shown = useCountUp(res.valid ? res.bodyAge : 0);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const pick = (k) => (v) => setF({ ...f, [k]: v });
  const er = res.errors;
  return (
    <>
      <PageHero title={["Your", "Body Age."]} text="A preview of Body Age in the app. Answer a few questions and see how your body compares with your age, and which habits move the number most." />
      <section className="gx ba2">
        <div className="ba-formcol">
          <Reveal className="ba-block">
            <h2>Required</h2>
            <div className="ba-fields">
              <Field label="Date of birth" type="date" max={today} value={f.dob} onChange={set("dob")} error={er.dob} />
              <Seg label="Sex" value={f.sex} onChange={pick("sex")} options={SEX} error={er.sex} />
              <Field label="Height (cm)" type="number" value={f.height} onChange={set("height")} error={er.height} />
              <Field label="Weight (kg)" type="number" value={f.weight} onChange={set("weight")} error={er.weight} />
              <Field label="Resting heart rate (bpm)" type="number" value={f.rhr} onChange={set("rhr")} error={er.rhr} />
              <Field label="Average sleep (hours per night)" type="number" step="0.5" value={f.sleep} onChange={set("sleep")} error={er.sleep} />
            </div>
            <Seg label="Weekly exercise" value={f.exercise} onChange={pick("exercise")} options={EXERCISE} error={er.exercise} />
            <Seg label="Diet / nutrition score" value={f.diet} onChange={pick("diet")} options={DIET} error={er.diet} />
          </Reveal>
          <Reveal className="ba-block">
            <h2>Recommended <small>for a more accurate result</small></h2>
            <div className="ba-fields">
              <Field label="Blood pressure: systolic" type="number" placeholder="120" value={f.sysBp} onChange={set("sysBp")} error={er.bp} />
              <Field label="Blood pressure: diastolic" type="number" placeholder="80" value={f.diaBp} onChange={set("diaBp")} />
              <Field label="Waist circumference (cm)" type="number" value={f.waist} onChange={set("waist")} error={er.waist} />
            </div>
            <Seg label="Smoking / vaping status" optional value={f.smoking} onChange={pick("smoking")} options={SMOKING} />
          </Reveal>
        </div>

        <aside className="ba-side" aria-live="polite">
          {res.valid ? (
            <>
              <Tilt className="ba-result" max={4}>
                <p>Your body is acting</p><strong key={res.bodyAge}>{shown}</strong><p>{verdict(res.offset)}</p>
                <span className={`acc-badge ${res.accuracy.level}`}>Accuracy: {ACC[res.accuracy.level]}</span>
              </Tilt>
              <div className="card contrib">
                <h3>What moves your number</h3>
                <ul>{res.factors.filter((x) => x.provided).map((x) => {
                  return (<li key={x.key}><span>{x.label}</span><b className={x.years > 0.05 ? "up" : ""}>{Math.abs(x.years) < 0.05 ? "0" : `${x.years > 0 ? "+" : "−"}${Math.abs(x.years).toFixed(1)}`} yrs</b>
                    <i className="cbar" aria-hidden="true"><u className={x.years > 0 ? "old" : "young"} style={{ "--v": Math.min(1, Math.abs(x.years) / 8) }} /></i></li>);
                })}</ul>
                <p className="opp">{res.tip}</p>
                {res.missing.length > 0 && <p className="muted">Add {res.missing.join(", ")} to make this result more accurate.</p>}
              </div>
            </>
          ) : <div className="card"><h3>Almost there</h3><p className="muted">Fill in the highlighted fields to see your Body Age.</p></div>}
          <small className="disc">An estimate from population-level research, for information only. It is not a medical assessment or advice.</small>
        </aside>
      </section>

      <section className="gx sec">
        <Reveal as="h2" className="display sm">What it looks at.</Reveal>
        <div className="grid">{factors.map((x, i) => <Reveal key={x.title} delay={(i % 3) * 0.08}><Tilt className="card"><h3>{x.title}</h3><p className="muted">{x.text}</p></Tilt></Reveal>)}</div>
      </section>
      <section className="gx sec">
        <Reveal as="h2" className="display sm">Reading<br />your result.</Reveal>
        <div className="grid">{reading.map((x, i) => <Reveal key={x.title} delay={i * 0.1}><Tilt className="card"><b className="n">{["−", "=", "+"][i]}</b><h3>{x.title}</h3><p className="muted">{x.text}</p></Tilt></Reveal>)}</div>
      </section>
      <section className="gx sec"><Reveal as="h2" className="display sm">Good to know.</Reveal><Faq items={faqs.filter((x) => /Body Age|medical/.test(x.q))} /></section>
      <Cta title={["Find your", "number."]} />
    </>
  );
}
