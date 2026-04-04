import { useReveal } from "../hooks/useReveal";

const stats = [
  { value: "10+", label: "Projects" },
  { value: "5+", label: "Technologies" },
  { value: "2+", label: "Years Coding" },
  { value: "∞", label: "Curiosity" },
];

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} className="reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>

          {/* Avatar visual */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 260, height: 260 }}>
              {/* Spinning ring */}
              <div style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                border: "2px dashed rgba(139,92,246,0.3)",
                animation: "spin-slow 12s linear infinite",
              }} />
              {/* Glow bg */}
              <div style={{
                position: "absolute", inset: 16, borderRadius: "50%",
                background: "radial-gradient(circle, rgba(139,92,246,0.15), rgba(34,211,238,0.08))",
                boxShadow: "0 0 60px rgba(139,92,246,0.2)",
              }} />
              {/* Avatar */}
              <div className="glass" style={{
                position: "absolute", inset: 28, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "4.5rem",
                border: "1px solid rgba(139,92,246,0.3)",
              }}>🧑‍💻</div>

              {/* Floating tags */}
              {[
                { label: "React", color: "#61dafb", top: "0%", left: "50%", delay: "0s" },
                { label: "Node.js", color: "#68a063", top: "75%", left: "5%", delay: "0.5s" },
                { label: "Express", color: "#888", top: "75%", left: "85%", delay: "1s" },
              ].map(t => (
                <div key={t.label} className="glass" style={{
                  position: "absolute", top: t.top, left: t.left,
                  transform: "translate(-50%, -50%)",
                  padding: "4px 12px", borderRadius: 99,
                  fontSize: "0.7rem", fontWeight: 700, color: t.color,
                  border: `1px solid ${t.color}40`,
                  animation: `float 5s ease-in-out infinite`,
                  animationDelay: t.delay,
                  whiteSpace: "nowrap",
                }}>{t.label}</div>
              ))}
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="section-label">About Me</span>
            <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: 20, color: "var(--fg)" }}>
              Building things<br />for the <span className="gradient-text">web</span>
            </h2>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "var(--fg-muted)", marginBottom: 16 }}>
              Hey! I'm <strong style={{ color: "var(--fg)" }}>Arth Rana</strong>, a passionate full-stack developer pursuing my B.Tech in Computer Science. I love building apps that are functional, beautiful, and fast.
            </p>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "var(--fg-muted)", marginBottom: 36 }}>
              My stack is the <strong style={{ color: "var(--fg)" }}>MERN ecosystem</strong> — comfortable going from responsive React UIs with Tailwind CSS to RESTful APIs with Node and Express. Looking for internships to contribute and grow.
            </p>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {stats.map(s => (
                <div key={s.label} className="glass" style={{
                  borderRadius: 16, padding: "16px 8px", textAlign: "center",
                  transition: "transform 0.2s ease",
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "none"}
                >
                  <div className="gradient-text" style={{ fontSize: "1.5rem", fontWeight: 800, fontFamily: "Syne, sans-serif" }}>{s.value}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--fg-muted)", marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
