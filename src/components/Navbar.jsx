import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { activities, brand, features, nav } from "../data/content.js";
import { featureLink } from "./Showcase.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const MENUS = {
  features: { items: features, to: featureLink, cols: 3, all: "All features" },
  activities: { items: activities, to: (a) => `/activities/${a.id}`, cols: 1, all: "All activities" },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null); // expanded group in the small-screen menu
  const [shut, setShut] = useState(false); // hides hover menus after a click until the pointer leaves
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); setSub(null); setShut(true); }, [pathname]);
  useEffect(() => {
    const esc = (e) => { if (e.key === "Escape") { setOpen(false); setSub(null); } };
    addEventListener("keydown", esc); return () => removeEventListener("keydown", esc);
  }, []);
  return (
    <header className="nav gx">
      <Link className="round" to="/" aria-label={`${brand} home`} data-wipe>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3c3 4 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 3-6 6-10z" fill="currentColor" /></svg>
      </Link>
      <nav id="site-menu" className={`pill ${open ? "open" : ""} ${shut ? "shut" : ""}`} aria-label="Primary" onMouseLeave={() => setShut(false)}>
        {nav.map((n) => {
          const m = MENUS[n.menu];
          const link = <NavLink key={n.to} to={n.to} end={n.to === "/"} className="dd-trigger" data-wipe>{n.label}{m && <i aria-hidden="true" />}</NavLink>;
          if (!m) return link;
          const expanded = sub === n.menu;
          return (
            <div className={`dd ${expanded ? "expanded" : ""}`} key={n.to}>
              <div className="dd-head">
                {link}
                <button type="button" className="dd-toggle" aria-expanded={expanded} aria-label={`${expanded ? "Hide" : "Show"} ${n.label}`} onClick={() => setSub(expanded ? null : n.menu)}><i aria-hidden="true" /></button>
              </div>
              <div className="dd-panel"><div className="dd-box">
                <div className="dd-grid" style={{ "--c": m.cols }}>
                  {m.items.map((it) => <Link key={it.id} to={m.to(it)}><b>{it.title}</b><span>{it.short}</span></Link>)}
                </div>
                <Link className="dd-all" to={n.to}>{m.all}</Link>
              </div></div>
            </div>
          );
        })}
        <span className="pill-acct"><NavLink to="/download">Get the app</NavLink></span>
      </nav>
      <span className="navright"><ThemeToggle /><Link className="btn" to="/download" data-wipe>Get the app</Link></span>
      <button className="round menu" data-wipe aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        {open
          ? <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          : <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 8h14M9 12h10M13 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
      </button>
    </header>
  );
}
