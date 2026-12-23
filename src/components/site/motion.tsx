import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.035,
  as: Tag = "span",
}: { text: string; className?: string; delay?: number; stagger?: number; as?: "span" | "h1" | "h2" }) {
  const lines = text.split("\n");
  let i = 0;
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -30px 0px" }}
      aria-label={text.replace(/\n/g, " ")}
    >
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.08em]" aria-hidden>
          {line.split(" ").map((word, wi, words) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {word.split("").map((ch) => {
                const idx = i++;
                return (
                  <motion.span
                    key={idx}
                    className="inline-block"
                    variants={{
                      hidden: { y: "110%", opacity: 0, rotateX: -60 },
                      show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.9, ease, delay: delay + idx * stagger } },
                    }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
              {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
        </span>
      ))}
    </MotionTag>
  );
}

export function Reveal({ children, delay = 0, className, y = 30 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -30px 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({ children, className, strength = 0.35 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const updatePos = (clientX: number, clientY: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((clientX - r.left - r.width / 2) * strength);
    y.set((clientY - r.top - r.height / 2) * strength);
  };
  const resetPos = () => { x.set(0); y.set(0); };
  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      onPointerMove={(e) => updatePos(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        if (e.touches[0]) updatePos(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onPointerLeave={resetPos}
      onTouchEnd={resetPos}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const updateTilt = (clientX: number, clientY: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (clientX - r.left) / r.width;
    const py = (clientY - r.top) / r.height;
    ry.set((px - 0.5) * 12);
    rx.set(-(py - 0.5) * 12);
    setGlow({ x: px * 100, y: py * 100 });
  };
  const resetTilt = () => { rx.set(0); ry.set(0); };
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      whileTap={{ scale: 0.985 }}
      onPointerMove={(e) => updateTilt(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        if (e.touches[0]) updateTilt(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onPointerLeave={resetTilt}
      onTouchEnd={resetTilt}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-40 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100 md:opacity-0"
        style={{ background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, color-mix(in oklab, var(--primary) 22%, transparent), transparent 60%)` }}
      />
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
      <span className="h-px w-10 bg-primary" />
      {children}
    </div>
  );
}
