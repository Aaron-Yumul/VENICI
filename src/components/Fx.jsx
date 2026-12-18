import { useReveal } from "../hooks.js";

// Scroll reveal: fades and slides in once in view.
export function Reveal({ as: T = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useReveal();
  return <T ref={ref} className={`rv ${className}`} style={{ "--d": `${delay}s` }} {...rest}>{children}</T>;
}

// Plain wrapper (the pointer tilt and shine effects were removed). Kept so existing markup keeps working.
export function Tilt({ className = "", children, max, ...rest }) {
  return <div className={className} {...rest}>{children}</div>;
}
