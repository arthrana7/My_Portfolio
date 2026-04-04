import { useEffect, useRef, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { skills } from "../data/portfolio";

const cats = ["All", "Frontend", "Backend", "Tools"];
const icons = {
  "React.js":"⚛️","JavaScript (ES6+)":"🟨","HTML & CSS":"🌐","Tailwind CSS":"🎨",
  "Node.js":"🟩","Express.js":"🚂","MongoDB":"🍃","REST APIs":"🔗","Git & GitHub":"🐙","Figma":"🎯",
};

export default function Skills() {
  const ref = useReveal();
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const filtered = active === "All" ? skills : skills.filter(s => s.category === active);

  return (
    <section id="skills" style={{ padding: "120px 24px" }} ref={sectionRef}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-label">What I Know</span>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "var(--fg)", marginBottom: 16 }}>
            My <span className="gradient-text">Skills</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--fg-muted)", maxWidth: 480, margin: "0 auto" }}>
            Technologies I use to build complete, production-ready applications.
          </p>
        </div>

        {/* Filter */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap", marginBottom: 48 }}>
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)} style={{
              padding: "8px 22px", borderRadius: 99, fontSize: "0.8rem", fontWeight: 600,
              border: "none", cursor: "pointer", transition: "all 0.25s ease",
              background: active === c ? "var(--primary)" : "var(--card)",
              color: active === c ? "#fff" : "var(--fg-muted)",
              backdropFilter: "blur(12px)",
              boxShadow: active === c ? "0 4px 20px var(--glow)" : "none",
              border: active === c ? "none" : "1px solid var(--card-border)",
              transform: active === c ? "scale(1.05)" : "scale(1)",
            }}>{c}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Bars */}
          <div className="glass" style={{ borderRadius: 24, padding: 32 }}>
            <p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 28 }}>Proficiency</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {filtered.map((skill, i) => (
                <div key={skill.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--fg)" }}>{skill.name}</span>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--primary)" }}>{skill.level}%</span>
                  </div>
                  <div className="skill-track">
                    <div className={`skill-fill ${visible ? "go" : ""}`} style={{ animationDelay: `${i * 0.08}s`, width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="glass" style={{ borderRadius: 24, padding: 32 }}>
            <p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 28 }}>Tech Stack</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {filtered.map(skill => (
                <div key={skill.name} className="glass" style={{
                  borderRadius: 14, padding: "12px 14px",
                  display: "flex", alignItems: "center", gap: 10,
                  transition: "transform 0.2s ease",
                  cursor: "default",
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "none"}
                >
                  <span style={{ fontSize: "1.3rem" }}>{icons[skill.name] || "💻"}</span>
                  <div>
                    <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--fg)" }}>{skill.name}</div>
                    <div style={{ fontSize: "0.68rem", color: "var(--fg-muted)" }}>{skill.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
