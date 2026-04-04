export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--card-border)",
      padding: "36px 24px",
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "flex", flexWrap: "wrap",
        alignItems: "center", justifyContent: "space-between", gap: 16,
      }}>
        <span style={{ fontSize: "0.85rem", color: "var(--fg-muted)" }}>
          © {new Date().getFullYear()} <span className="gradient-text" style={{ fontWeight: 700 }}>Arth Rana</span>
        </span>
        <div style={{ display: "flex", gap: 28 }}>
          {["GitHub", "LinkedIn", "Twitter"].map(s => (
            <a key={s} href="#" style={{
              fontSize: "0.82rem", fontWeight: 500, color: "var(--fg-muted)",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--primary)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--fg-muted)"}
            >{s}</a>
          ))}
        </div>
        <span style={{ fontSize: "0.82rem", color: "var(--fg-muted)" }}>
          Built with <span style={{ color: "var(--primary)" }}>♥</span> using React & Tailwind
        </span>
      </div>
    </footer>
  );
}
