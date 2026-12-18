import { Link } from "react-router-dom";
import { Reveal } from "./Fx.jsx";

export function PageHero({ title, text, children }) {
  return (
    <header className="phero gx">
      <Reveal as="h1" className="display">{title.map((l, i) => <span key={l} className={i === title.length - 1 ? "accent" : ""}>{l}</span>)}</Reveal>
      {text && <Reveal as="p" className="lead" delay={0.1}>{text}</Reveal>}
      {children}
    </header>
  );
}

export function Cta({ title = ["Get the", "app."], label = "Get the app", to = "/download" }) {
  return (
    <section className="cta-sec gx">
      <div className="cta">
        <Reveal><h2 className="display">{title.map((l, i) => <span key={i}>{l}</span>)}</h2></Reveal>
        <Reveal delay={0.15}><Link className="btn big" to={to}>{label}</Link></Reveal>
      </div>
    </section>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <Reveal as="details" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></Reveal>
      ))}
    </div>
  );
}

export function Field({ label, error, as: As = "input", children, ...p }) {
  return (
    <label className="field">
      <span>{label}</span>
      <As {...p}>{As === "select" ? children : undefined}</As>
      {error && <em role="alert">{error}</em>}
    </label>
  );
}

export function Seg({ label, value, onChange, options, error, optional }) {
  return (
    <fieldset className="seg">
      <legend>{label}{optional && <small> (optional)</small>}</legend>
      <div role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button type="button" key={o.v} role="radio" aria-checked={value === o.v} className={value === o.v ? "on" : ""}
            onClick={() => onChange(value === o.v && optional ? "" : o.v)}>{o.label}</button>
        ))}
      </div>
      {error && <em role="alert">{error}</em>}
    </fieldset>
  );
}
