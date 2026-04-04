import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  const inputStyle = (field) => ({
    width: "100%", borderRadius: 12,
    padding: "12px 16px", fontSize: "0.875rem",
    background: "var(--card)", color: "var(--fg)",
    border: `1px solid ${focused === field ? "var(--primary)" : "var(--card-border)"}`,
    outline: "none", fontFamily: "inherit",
    boxShadow: focused === field ? "0 0 0 3px rgba(139,92,246,0.12)" : "none",
    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
  });

  return (
    <section id="contact" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-label">Let's Talk</span>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "var(--fg)", marginBottom: 16 }}>
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--fg-muted)", maxWidth: 480, margin: "0 auto" }}>
            Looking for internships. Have a role, a project, or just want to say hi?
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 24 }}>
          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: "📧", label: "Email", value: "arthrana@email.com", href: "mailto:arthrana@email.com" },
              { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/arthrana", href: "#" },
              { icon: "⌥", label: "GitHub", value: "github.com/arthrana", href: "#" },
              { icon: "📍", label: "Location", value: "India · Open to Remote", href: null },
            ].map(({ icon, label, value, href }) => (
              <div key={label} className="glass" style={{
                borderRadius: 18, padding: 20,
                display: "flex", alignItems: "center", gap: 14,
                transition: "transform 0.2s ease",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateX(4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "none"}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: "rgba(139,92,246,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem",
                }}>{icon}</div>
                <div>
                  <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 3 }}>{label}</div>
                  {href
                    ? <a href={href} style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--primary)" }}>{value}</a>
                    : <span style={{ fontSize: "0.85rem", fontWeight: 500, color: "var(--fg)" }}>{value}</span>
                  }
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="glass" style={{ borderRadius: 24, padding: 32 }}>
            {sent ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", gap: 12, padding: "40px 0" }}>
                <div style={{ fontSize: "3rem" }}>🎉</div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--fg)" }}>Message Sent!</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--fg-muted)" }}>I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  { name: "name", label: "Your Name", type: "text", placeholder: "Arth Rana" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "arth@example.com" },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 8 }}>{f.label}</label>
                    <input
                      type={f.type} name={f.name} value={form[f.name]} placeholder={f.placeholder} required
                      onChange={e => setForm({ ...form, [e.target.name]: e.target.value })}
                      onFocus={() => setFocused(f.name)} onBlur={() => setFocused("")}
                      style={inputStyle(f.name)}
                    />
                  </div>
                ))}
                <div>
                  <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 8 }}>Message</label>
                  <textarea
                    name="message" value={form.message} rows={5} required
                    placeholder="Tell me about the opportunity..."
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused("message")} onBlur={() => setFocused("")}
                    style={{ ...inputStyle("message"), resize: "none" }}
                  />
                </div>
                <button type="submit" style={{
                  padding: "14px", borderRadius: 12, border: "none", cursor: "pointer",
                  fontFamily: "inherit", fontWeight: 700, fontSize: "0.875rem",
                  background: "linear-gradient(135deg, var(--primary), var(--accent))",
                  color: "#fff",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  boxShadow: "0 4px 20px var(--glow)",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px var(--glow)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 20px var(--glow)"; }}
                >
                  Send Message ✉️
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
