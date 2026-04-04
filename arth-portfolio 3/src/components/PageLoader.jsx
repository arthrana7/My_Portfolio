import { useEffect, useState } from "react";
export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 1600);
    const t2 = setTimeout(() => setVisible(false), 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (!visible) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "var(--bg)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 24, transition: "opacity 0.5s ease", opacity: fade ? 0 : 1,
    }}>
      <div className="gradient-text" style={{ fontFamily: "Syne, sans-serif", fontSize: "3.5rem", fontWeight: 800, animation: "fadeUp 0.4s ease-out both" }}>AR.</div>
      <div style={{ width: 140, height: 3, borderRadius: 99, background: "var(--card-border)", overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 99, background: "linear-gradient(90deg, var(--primary), var(--secondary))", animation: "loading-bar 1.4s ease-out forwards" }} />
      </div>
    </div>
  );
}
