import { useEffect } from "react";
import Lenis from "lenis";
import { useRouterState } from "@tanstack/react-router";

export function SmoothScroll() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  useEffect(() => {
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (l) l.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0);
  }, [path]);
  return null;
}

export function CursorGlow() {
  useEffect(() => {
    const el = document.getElementById("cursor-glow");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (x: number, y: number) => {
      const half = el.offsetWidth / 2 || 250;
      el.style.transform = `translate(${x - half}px, ${y - half}px)`;
    };
    move(window.innerWidth * 0.5, window.innerHeight * 0.35);
    const onPointer = (e: PointerEvent) => move(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);
  return <div id="cursor-glow" aria-hidden className="pointer-events-none fixed left-0 top-0 z-0 h-[320px] w-[320px] rounded-full ambient-red opacity-25 transition-transform duration-300 ease-out md:h-[500px] md:w-[500px]" />;
}
