import { useReveal } from "../hooks/useReveal";
import { education } from "../data/portfolio";

export default function Education() {
  const ref = useReveal();
  return (
    <section id="education" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div ref={ref} className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-label">Academic Journey</span>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "var(--fg)", marginBottom: 16 }}>
            My <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div style={{ position: "relative" }}>
          {/* Line */}
          <div style={{
            position: "absolute", left: 31, top: 0, bottom: 0, width: 1,
            background: "linear-gradient(to bottom, var(--primary), var(--secondary), transparent)",
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {education.map((edu, i) => (
              <div key={i} style={{
                display: "flex", gap: 32,
                animation: `fadeUp 0.6s ease-out ${i * 0.2}s both`,
              }}>
                {/* Icon */}
                <div className="glass" style={{
                  width: 64, height: 64, borderRadius: 16, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.5rem",
                  border: "1px solid rgba(139,92,246,0.25)",
                  boxShadow: "0 0 20px rgba(139,92,246,0.1)",
                  transition: "transform 0.2s ease",
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                >{edu.icon}</div>

                {/* Card */}
                <div className="glass" style={{
                  borderRadius: 20, padding: 24, flex: 1,
                  transition: "transform 0.2s ease",
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "none"}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                    <div>
                      <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--fg)", marginBottom: 4 }}>{edu.degree}</h3>
                      <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--primary)" }}>{edu.field}</p>
                    </div>
                    <span style={{
                      fontSize: "0.7rem", fontWeight: 700, padding: "5px 14px", borderRadius: 99, height: "fit-content",
                      background: "rgba(139,92,246,0.1)", color: "var(--primary)",
                    }}>{edu.year}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                    <span style={{ fontSize: "0.82rem", color: "var(--fg-muted)" }}>🏛️ {edu.institution}</span>
                    <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--secondary)" }}>{edu.grade}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
