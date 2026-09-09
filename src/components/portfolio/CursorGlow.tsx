import { useEffect, useRef } from "react";

export const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices (phones/tablets) to save battery and CPU
    if (window.matchMedia("(hover: none)").matches) return;

    let rafId: number | null = null;
    let targetX = -400;
    let targetY = -400;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (glowRef.current) {
            glowRef.current.style.transform = `translate3d(${targetX - 200}px, ${targetY - 200}px, 0)`;
          }
          rafId = null;
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[55] h-[400px] w-[400px] rounded-full opacity-30 blur-3xl will-change-transform"
      style={{
        transform: "translate3d(-400px, -400px, 0)",
        background: "radial-gradient(circle, hsl(var(--primary) / 0.35), transparent 70%)",
      }}
    />
  );
};
