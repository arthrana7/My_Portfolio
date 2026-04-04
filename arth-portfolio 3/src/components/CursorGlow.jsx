import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const raf = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
      }
    };
    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.14;
      ring.current.y += (pos.current.y - ring.current.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 14}px, ${ring.current.y - 14}px)`;
      }
      raf.current = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    raf.current = requestAnimationFrame(loop);

    const grow = () => { if (ringRef.current) { ringRef.current.style.width = "44px"; ringRef.current.style.height = "44px"; } };
    const shrink = () => { if (ringRef.current) { ringRef.current.style.width = "28px"; ringRef.current.style.height = "28px"; } };
    document.querySelectorAll("a, button, input, textarea").forEach(el => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} style={{
        position: "fixed", top: 0, left: 0, zIndex: 9999,
        width: 6, height: 6, borderRadius: "50%",
        background: "var(--primary)", pointerEvents: "none",
        willChange: "transform",
      }} />
      <div ref={ringRef} style={{
        position: "fixed", top: 0, left: 0, zIndex: 9998,
        width: 28, height: 28, borderRadius: "50%",
        border: "1.5px solid var(--primary)", opacity: 0.5,
        pointerEvents: "none", willChange: "transform",
        transition: "width 0.2s ease, height 0.2s ease",
      }} />
    </>
  );
}
