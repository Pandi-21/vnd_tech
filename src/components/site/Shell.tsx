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
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const on = (e: MouseEvent) => { el.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`; };
    window.addEventListener("mousemove", on);
    return () => window.removeEventListener("mousemove", on);
  }, []);
  return <div id="cursor-glow" aria-hidden className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full ambient-red opacity-25 transition-transform duration-300 ease-out md:block" />;
}
