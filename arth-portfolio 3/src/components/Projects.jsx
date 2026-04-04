import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { projects } from "../data/portfolio";

const gradients = [
  ["#7c3aed","#6366f1"], ["#06b6d4","#3b82f6"],
  ["#ec4899","#f43f5e"], ["#10b981","#14b8a6"],
];

export default function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-label">What I've Built</span>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "var(--fg)", marginBottom: 16 }}>
            My <span className="gradient-text">Projects</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--fg-muted)", maxWidth: 480, margin: "0 auto" }}>
            A selection of projects showcasing my full-stack skills.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} grad={gradients[i % gradients.length]} idx={i} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a href="#" className="glass" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "12px 28px", borderRadius: 99,
            fontSize: "0.875rem", fontWeight: 600, color: "var(--fg)",
            transition: "transform 0.2s ease",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "none"}
          >
            View all on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, grad, idx }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className="glass"
      style={{
        borderRadius: 24, overflow: "hidden",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        transform: hov ? "translateY(-8px)" : "none",
        boxShadow: hov ? `0 24px 60px ${grad[0]}30` : "none",
        animation: `fadeUp 0.6s ease-out ${idx * 0.1 + 0.1}s both`,
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Top bar */}
      <div style={{ height: hov ? 5 : 3, background: `linear-gradient(90deg, ${grad[0]}, ${grad[1]})`, transition: "height 0.3s ease" }} />

      {/* Preview */}
      <div style={{
        height: 160, position: "relative",
        background: `linear-gradient(135deg, ${grad[0]}18, ${grad[1]}10)`,
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 16, borderRadius: 12,
          border: "1px solid rgba(255,255,255,0.1)",
          padding: 12,
        }}>
          <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>
            {["#ff5f57","#febc2e","#28c840"].map(c => (
              <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.7 }} />
            ))}
          </div>
          {[90,70,82,60].map((w,i) => (
            <div key={i} style={{ height: 6, borderRadius: 99, background: `${grad[0]}30`, width: `${w}%`, marginBottom: 8 }} />
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "24px 24px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--fg)" }}>{project.title}</h3>
          {project.featured && (
            <span style={{
              fontSize: "0.65rem", fontWeight: 700, padding: "3px 10px", borderRadius: 99,
              background: `${grad[0]}18`, color: grad[0],
            }}>Featured</span>
          )}
        </div>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.7, color: "var(--fg-muted)", marginBottom: 16 }}>{project.description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
          {project.tags.map(t => (
            <span key={t} style={{
              fontSize: "0.7rem", fontWeight: 600, padding: "3px 10px", borderRadius: 99,
              background: "var(--card-border)", color: "var(--fg-muted)",
              border: "1px solid var(--card-border)",
            }}>{t}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <a href={project.github} style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--fg-muted)", display: "flex", alignItems: "center", gap: 4, transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--fg)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--fg-muted)"}
          >⌥ Code</a>
          <a href={project.link} style={{ fontSize: "0.8rem", fontWeight: 600, color: grad[0], display: "flex", alignItems: "center", gap: 4 }}>↗ Live Demo</a>
        </div>
      </div>
    </div>
  );
}
