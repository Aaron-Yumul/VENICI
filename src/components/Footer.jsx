import { Link } from "react-router-dom";
import { brand, tagline } from "../data/content.js";

const COLS = [
  { h: "Product", l: [["/features", "Features"], ["/activities", "Activities"], ["/how-it-works", "How it works"], ["/body-age", "Body Age"], ["/sessions", "Sessions"], ["/download", "Download"]] },
  { h: "Company", l: [["/about", "About"], ["/faq", "FAQ"], ["/contact", "Contact"]] },
];

export default function Footer() {
  return (
    <footer className="foot gx">
      <div className="foot-top">
        <p>{tagline}</p>
        <div className="foot-cols">{COLS.map((c) => <div key={c.h}><h4>{c.h}</h4><ul>{c.l.map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}</ul></div>)}</div>
      </div>
      <p className="word" aria-hidden="true">{brand}</p>
      <p className="legal">© 2026 {brand}. Venici tracks and reports; it does not give medical advice.</p>
    </footer>
  );
}
