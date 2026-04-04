import { useEffect, useState } from "react";
export default function ScrollToTop() {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const fn = () => setVis(window.scrollY > 400);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top"
      style={{
        position: "fixed", bottom: 32, right: 32, zIndex: 200,
        width: 44, height: 44, borderRadius: "50%", border: "none",
        background: "var(--primary)", color: "#fff",
        fontSize: "1.1rem", cursor: "pointer",
        boxShadow: "0 4px 20px var(--glow)",
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0) scale(1)" : "translateY(12px) scale(0.85)",
        pointerEvents: vis ? "auto" : "none",
        transition: "all 0.4s cubic-bezier(.34,1.56,.64,1)",
      }}>↑</button>
  );
}
