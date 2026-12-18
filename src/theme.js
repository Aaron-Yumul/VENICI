import { useState } from "react";

// Light / dark theme. Dark is the default (the brand "stage"); the initial value is set in index.html before first paint.
const KEY = "venici-theme";

export function useTheme() {
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === "light" ? "light" : "dark"));
  const toggle = () => {
    const t = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t; setTheme(t);
    try { localStorage.setItem(KEY, t); } catch { /* storage unavailable */ }
  };
  return [theme, toggle];
}
