import { useEffect, useRef, useState } from "react";

const roles = ["Full Stack Developer", "React Enthusiast", "Node.js Builder", "UI/UX Lover"];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const tRef = useRef(null);

  useEffect(() => {
    const cur = roles[roleIdx];
    if (!deleting && displayed.length < cur.length) {
      tRef.current = setTimeout(() => setDisplayed(cur.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === cur.length) {
      tRef.current = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      tRef.current = setTimeout(() => setDisplayed(cur.slice(0, displayed.length - 1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx(i => (i + 1) % roles.length);
    }
    return () => clearTimeout(tRef.current);
  }, [displayed, deleting, roleIdx]);

  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", overflow: "hidden",
    }}>
      {/* Grid bg */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 1 }} />

      {/* Blobs */}
      <div className="blob" style={{ width: 520, height: 520, top: -120, left: -120, background: "var(--primary)", opacity: 0.18, animationDelay: "0s" }} />
      <div className="blob" style={{ width: 400, height: 400, bottom: -80, right: -80, background: "var(--secondary)", opacity: 0.13, animationDelay: "-4s" }} />
      <div className="blob" style={{ width: 280, height: 280, top: "40%", left: "55%", background: "var(--accent)", opacity: 0.1, animationDelay: "-2s" }} />

      {/* Meteors */}
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="meteor" style={{
          top: `${10 + i * 12}%`,
          left: `${5 + i * 14}%`,
          animationDelay: `${i * 0.9}s`,
          animationDuration: `${4 + (i % 3)}s`,
          opacity: 0.5,
        }} />
      ))}

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 10,
        textAlign: "center", padding: "0 24px",
        maxWidth: 860, margin: "0 auto",
      }}>

        {/* Badge */}
        <div className="glass" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          borderRadius: 99, padding: "8px 20px",
          fontSize: "0.8rem", fontWeight: 500,
          marginBottom: 36, color: "var(--fg-muted)",
          animation: "fadeUp 0.6s ease-out forwards",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block", animation: "fadeUp 1s ease infinite" }} />
          Available for Internships
        </div>

        {/* Name */}
        <h1 style={{
          fontSize: "clamp(3.5rem, 10vw, 7rem)",
          fontWeight: 800, lineHeight: 1.05,
          marginBottom: 12,
          animation: "fadeUp 0.6s ease-out 0.1s both",
        }}>
          <span className="gradient-text">Arth</span>
          <br />
          <span style={{ color: "var(--fg)" }}>Rana</span>
        </h1>

        {/* Typing */}
        <div style={{
          fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
          fontWeight: 500, color: "var(--fg-muted)",
          height: 36, marginBottom: 24,
          animation: "fadeUp 0.6s ease-out 0.2s both",
        }}>
          {displayed}
          <span style={{
            display: "inline-block", width: 2, height: "1em",
            background: "var(--primary)", marginLeft: 3,
            verticalAlign: "middle",
            animation: "fadeUp 0.8s ease-in-out infinite",
          }} />
        </div>

        {/* Bio */}
        <p style={{
          fontSize: "1rem", lineHeight: 1.75,
          color: "var(--fg-muted)", maxWidth: 520,
          margin: "0 auto 40px",
          animation: "fadeUp 0.6s ease-out 0.3s both",
        }}>
          I craft end-to-end web experiences — from pixel-perfect UIs to scalable APIs.
          Seeking internship opportunities to grow and contribute.
        </p>

        {/* CTAs */}
        <div style={{
          display: "flex", flexWrap: "wrap",
          gap: 16, justifyContent: "center",
          animation: "fadeUp 0.6s ease-out 0.4s both",
        }}>
          <a href="#projects" style={{
            padding: "14px 32px", borderRadius: 99,
            fontWeight: 600, fontSize: "0.875rem",
            background: "var(--primary)", color: "#fff",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            boxShadow: "0 4px 24px var(--glow)",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 32px var(--glow)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 24px var(--glow)"; }}
          >
            View My Work
          </a>
          <a href="#contact" className="glass" style={{
            padding: "14px 32px", borderRadius: 99,
            fontWeight: 600, fontSize: "0.875rem",
            color: "var(--fg)",
            transition: "transform 0.2s ease",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "none"}
          >
            Get in Touch →
          </a>
        </div>

        {/* Socials */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 16, marginTop: 48,
          animation: "fadeUp 0.6s ease-out 0.5s both",
        }}>
          {[{ label: "GitHub", icon: "GH", href: "#" }, { label: "LinkedIn", icon: "in", href: "#" }, { label: "Twitter", icon: "𝕏", href: "#" }].map(s => (
            <a key={s.label} href={s.href} className="glass" style={{
              width: 42, height: 42, borderRadius: 12,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.75rem", fontWeight: 700, color: "var(--fg-muted)",
              transition: "transform 0.2s ease, color 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.color = "var(--primary)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.color = "var(--fg-muted)"; }}
              aria-label={s.label}
            >{s.icon}</a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div style={{
          marginTop: 64, display: "flex", flexDirection: "column",
          alignItems: "center", gap: 8,
          animation: "fadeUp 0.6s ease-out 0.8s both",
        }}>
          <span style={{ fontSize: "0.7rem", color: "var(--fg-muted)", letterSpacing: "0.1em" }}>scroll</span>
          <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, var(--primary), transparent)`, borderRadius: 99 }} />
        </div>
      </div>
    </section>
  );
}
