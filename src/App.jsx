import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Features from "./pages/Features.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import BodyAge from "./pages/BodyAge.jsx";
import Sessions from "./pages/Sessions.jsx";
import About from "./pages/About.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import Contact from "./pages/Contact.jsx";
import FeaturePage from "./pages/FeaturePage.jsx";
import Activities from "./pages/Activities.jsx";
import Activity from "./pages/Activity.jsx";
import Download from "./pages/Download.jsx";

// Thin reading-progress bar: one rAF-throttled scroll listener, transform only.
function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    let id = 0;
    const f = () => { id = 0; const h = document.documentElement; ref.current.style.transform = `scaleX(${(h.scrollTop / (h.scrollHeight - h.clientHeight || 1)).toFixed(3)})`; };
    const on = () => { if (!id) id = requestAnimationFrame(f); };
    f(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(id); };
  }, []);
  return <i className="progress" ref={ref} aria-hidden="true" />;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    // safety net: never leave in-view content hidden after a route change
    const t = [80, 600].map((ms) => setTimeout(() => document.querySelectorAll(".rv:not(.in)").forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in"); }), ms));
    return () => t.forEach(clearTimeout);
  }, [pathname]);
  return (
    <>
      <ScrollBar />
      <Navbar />
      <main className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/features/:slug" element={<FeaturePage />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/activities/:slug" element={<Activity />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/body-age" element={<BodyAge />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/about" element={<About />} />
          <Route path="/download" element={<Download />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
