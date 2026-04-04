import { useState, useEffect } from "react";
import { useTheme } from "../hooks/useTheme";
import { navLinks } from "../data/portfolio";

export default function Navbar() {
  const { isDark, setIsDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map(l => l.href.slice(1));
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.4 }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: scrolled ? "12px 0" : "20px 0",
      transition: "all 0.4s ease",
      ...(scrolled ? {
        background: "var(--card)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--card-border)",
        boxShadow: "0 4px 30px rgba(0,0,0,0.08)",
      } : {})
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <a href="#hero" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.25rem" }}>
          <span className="gradient-text">AR.</span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 36 }} className="hidden md:flex">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className={`nav-link ${active === link.href.slice(1) ? "active" : ""}`}
              style={{
                fontSize: "0.875rem", fontWeight: 500,
                color: active === link.href.slice(1) ? "var(--primary)" : "var(--fg-muted)",
                transition: "color 0.2s",
              }}
            >{link.label}</a>
          ))}
        </nav>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* Theme toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer" }}
            aria-label="Toggle theme"
          >
            <span style={{ fontSize: "1rem" }}>{isDark ? "☀️" : "🌙"}</span>
            <div className={`toggle-track ${isDark ? "on" : ""}`}>
              <div className="toggle-knob" />
            </div>
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "flex", flexDirection: "column", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 4 }}
            className="md:hidden"
            aria-label="Menu"
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: "block", height: 2, width: 22, borderRadius: 99,
                background: "var(--fg)",
                transition: "all 0.3s ease",
                transform: menuOpen
                  ? i === 0 ? "rotate(45deg) translate(5px, 5px)"
                  : i === 1 ? "scaleX(0)"
                  : "rotate(-45deg) translate(5px, -5px)"
                  : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="glass" style={{
          margin: "8px 16px 0",
          borderRadius: 16,
          padding: "8px 0",
        }}>
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block", padding: "12px 24px",
                fontSize: "0.875rem", fontWeight: 500,
                color: active === link.href.slice(1) ? "var(--primary)" : "var(--fg-muted)",
                transition: "color 0.2s",
              }}
            >{link.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
