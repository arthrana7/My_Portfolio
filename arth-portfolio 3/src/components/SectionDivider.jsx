export default function SectionDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", padding: "0 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ flex: 1, height: 1, background: "var(--card-border)" }} />
      <div style={{ display: "flex", gap: 6, padding: "0 16px" }}>
        {["var(--primary)", "var(--secondary)", "var(--accent)"].map((c, i) => (
          <div key={i} style={{ width: 6 - i, height: 6 - i, borderRadius: "50%", background: c, opacity: 0.5 }} />
        ))}
      </div>
      <div style={{ flex: 1, height: 1, background: "var(--card-border)" }} />
    </div>
  );
}
