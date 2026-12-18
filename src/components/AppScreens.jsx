import { today } from "../data/mock.js";
import { calculateBodyAge, sampleProfile, verdict } from "../lib/bodyAge.js";

// Illustrated app screens (sample data) shown inside phone frames.
const R = 40, C = 2 * Math.PI * R;
const SAMPLE = calculateBodyAge(sampleProfile());

export function Phone({ title, children, className = "" }) {
  return (
    <div className={`phone ${className}`} role="img" aria-label={`${title} screen of the Venici app`}>
      <div className="phone-screen"><h4>{title}</h4>{children}</div>
    </div>
  );
}

export function TodayScreen() {
  const { calories: c, macros } = today;
  return (<>
    <svg viewBox="0 0 120 120" className="s-ring" aria-hidden="true"><g transform="translate(60 60) rotate(-90)" fill="none" strokeWidth="9" strokeLinecap="round">
      <circle className="tr" r={R} /><circle className="fg" r={R} strokeDasharray={`${(C * c.eaten) / c.goal} ${C}`} /></g>
      <text x="60" y="64" textAnchor="middle" fontSize="18" fontWeight="500">{c.eaten}</text>
      <text x="60" y="78" textAnchor="middle" fontSize="7" className="sub">of {c.goal} kcal</text></svg>
    {macros.map((m) => <div className="s-bar" key={m.n}><span>{m.n}<b>{m.g} g</b></span><i><u style={{ width: `${(m.g / m.goal) * 100}%` }} /></i></div>)}
    <div className="s-chip">7,420 steps</div>
  </>);
}

export function WorkoutScreen() {
  return (<>
    <p className="s-sub">{today.workout.name}</p>
    {today.workout.sets.map((s, i) => <div className="s-row" key={s.n}><span className={`s-check ${i < 2 ? "on" : ""}`} /><span>{s.n}<small>{s.d}</small></span></div>)}
  </>);
}

export function BodyAgeScreen() {
  return (<>
    <div className="s-big">{SAMPLE.bodyAge}</div><p className="s-sub c">{verdict(SAMPLE.offset)}</p>
    {SAMPLE.factors.filter((f) => f.provided).slice(0, 3).map((f) => <div className="s-row split" key={f.key}><span>{f.label}</span><b className={f.years > 0 ? "up" : ""}>{f.years > 0 ? "+" : "−"}{Math.abs(f.years).toFixed(1)}</b></div>)}
  </>);
}

export function CardioScreen() {
  return (<>
    <p className="s-sub">Morning run</p>
    <svg viewBox="0 0 300 130" className="s-route" aria-hidden="true"><path d="M12 100C50 20 90 120 130 60S210 10 240 70s40 40 48-20" fill="none" stroke="#f26a1b" strokeWidth="6" strokeLinecap="round" /><circle cx="12" cy="100" r="7" fill="currentColor" /><circle cx="288" cy="50" r="7" fill="#f26a1b" /></svg>
    <div className="s-stats"><div><b>5.2</b><small>km</small></div><div><b>28:40</b><small>time</small></div><div><b>5:31</b><small>/km</small></div></div>
  </>);
}

export function WearableScreen() {
  return (<>
    <p className="s-sub">Synced 5 min ago</p>
    <svg viewBox="0 0 300 80" className="s-route" aria-hidden="true"><polyline points="0,50 30,46 60,52 90,30 120,44 150,20 180,40 210,34 240,48 270,28 300,38" fill="none" stroke="#c2185b" strokeWidth="5" strokeLinejoin="round" /></svg>
    <div className="s-stats"><div><b>62</b><small>bpm</small></div><div><b>7,420</b><small>steps</small></div><div><b>48</b><small>active min</small></div></div>
  </>);
}
