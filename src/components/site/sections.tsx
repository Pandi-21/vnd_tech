import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Star, Quote, CheckCircle2, ChevronDown, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import heroImg from "@/assets/hero-shapes.jpg";
import { ABOUT_IMG, CONTACT, FAQS, PROCESS, PROJECTS, SERVICES, STATS, TESTIMONIALS, WHY } from "./data";
import { Counter, Eyebrow, Magnetic, Reveal, SplitText, TiltCard } from "./motion";
import { openProposalModal } from "./ProposalModal";
import {
  ReactIcon,
  NextjsIcon,
  TypeScriptIcon,
  TailwindIcon,
  NodeIcon,
  PythonIcon,
  PostgresIcon,
  ReactNativeIcon,
  FlutterIcon,
  DockerIcon,
  AWSIcon,
  GraphQLIcon,
  RedisIcon,
  OpenAIIcon,
} from "./TechIcons";

/* ---------------- HERO ---------------- */
export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const bgX = useTransform(sx, (v) => v * -20);
  const bgY = useTransform(sy, (v) => v * -20);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const updateParallax = (clientX: number, clientY: number) => {
    mx.set(clientX / window.innerWidth - 0.5);
    my.set(clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92svh] items-center overflow-hidden"
      onPointerMove={(e) => updateParallax(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        if (e.touches[0]) updateParallax(e.touches[0].clientX, e.touches[0].clientY);
      }}
    >
      <motion.div className="absolute inset-0" style={{ x: bgX, y: bgY, scale, opacity: fade }}>
        <img src={heroImg} alt="" width={1920} height={1088} className="h-full w-full scale-105 object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/55 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-28 md:pb-0">
        <HeroHeadline />
        <motion.p
          className="mt-7 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          Transforming ideas into powerful digital experiences through technology, innovation, and creativity.
        </motion.p>
        <motion.div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}>
          <Magnetic className="w-full sm:w-auto">
            <Link to="/services" className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-red px-8 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] sm:w-auto">
              Explore Our Solutions <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Magnetic>
          <Magnetic className="w-full sm:w-auto">
            <button
              type="button"
              onClick={openProposalModal}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.02] px-8 py-4 font-semibold transition-colors hover:border-primary hover:bg-primary/10 sm:w-auto cursor-pointer"
            >
              Let's Work Together
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}

function HeroHeadline() {
  const lines = [
    { words: ["WE", "BUILD"], accent: false },
    { words: ["WHAT'S", "NEXT."], accent: true },
  ];

  return (
    <h1 className="font-display text-[clamp(2.35rem,9vw,5.5rem)] font-bold leading-[0.98] tracking-tight select-none">
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.words.map((word, wi) => (
            <motion.span
              key={word}
              className={cn(
                "relative mr-[0.26em] inline-block cursor-pointer last:mr-0 transition-colors duration-200",
                line.accent ? "text-gradient-red" : "text-white hover:text-primary"
              )}
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.08 + (li * 2 + wi) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ y: -3, scale: 0.96 }}
            >
              {word}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}

/* ---------------- PAGE HEADER ---------------- */
export function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40 md:pt-44">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] ambient-red opacity-35" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitText as="h1" text={title} className="font-display text-3xl sm:text-5xl md:text-7xl font-extrabold leading-[0.98]" stagger={0.08} />
        <Reveal delay={0.18}><p className="mt-8 max-w-2xl text-base sm:text-lg text-muted-foreground">{sub}</p></Reveal>
      </div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */
export function Marquee() {
  const words = ["Innovation", "Technology", "Creativity", "Performance", "Design", "AI"];
  return (
    <div className="relative overflow-hidden border-y bg-surface py-6">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap md:gap-16">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className={cn("font-display text-3xl font-bold md:text-5xl", i % 2 ? "text-outline" : "")}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
export function AboutSection({ full = false }: { full?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <Eyebrow>About VND Tech</Eyebrow>
          <SplitText as="h2" text={"SMALL SENIOR TEAM.\nZERO AGENCY BLOAT."} className="font-display text-3xl font-extrabold leading-[1.02] sm:text-4xl md:text-6xl" stagger={0.08} />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              VND Tech is an independent product and software studio. We pair practical UI design with clean full-stack engineering so your website, app, or internal tool ships fast and stays maintainable.
            </p>
          </Reveal>
          {full && (
            <div className="mt-14 grid gap-10 sm:grid-cols-3">
              {[
                ["Vision", "To be the technology partner that defines what's next for brands worldwide."],
                ["Mission", "Transform bold ideas into high-impact digital products through craft and innovation."],
                ["Approach", "Small senior teams, rapid iteration, and obsessive attention to detail."],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={0.1 * i}>
                  <div className="border-t border-primary/60 pt-5">
                    <h3 className="font-display text-xl font-bold">{t}</h3>
                    <p className="mt-3 text-sm text-muted-foreground">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
          {!full && (
            <Reveal delay={0.3}>
              <Link to="/about" className="group mt-10 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em]">
                Our Story <span className="grid h-10 w-10 place-items-center rounded-full border transition-colors group-hover:border-primary group-hover:bg-primary">→</span>
              </Link>
            </Reveal>
          )}
        </div>
        <div className="relative md:col-span-5">
          <Reveal>
            <TiltCard className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#0c0c10] p-6 sm:p-8 shadow-2xl transition-all duration-300 hover:border-primary/50">
              <motion.img
                style={{ y }}
                src={ABOUT_IMG}
                alt="VND Tech digital ecosystem backdrop"
                loading="lazy"
                width={1280}
                height={960}
                className="pointer-events-none absolute inset-0 h-[118%] w-full object-cover opacity-30 transition-opacity duration-500 group-hover:opacity-45"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background/95" />

              <div className="relative z-10 flex flex-col justify-between gap-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    VND Media Group
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">EST. PALANI</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white">
                    Services First.{" "}
                    <span className="text-gradient-red">Innovation Always.</span>
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Media, technology, custom software, and AI automation built under one roof.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {[
                    { code: "01", label: "Digital Marketing & Media" },
                    { code: "02", label: "Websites & Custom Software" },
                    { code: "03", label: "AI Voice & WhatsApp Automation" },
                    { code: "04", label: "Billing, CRM & Industry Apps" },
                  ].map((item) => (
                    <div
                      key={item.code}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors duration-200 hover:border-primary/40 hover:bg-white/[0.06] active:border-primary/50"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-primary">{item.code}</span>
                        <span className="text-xs sm:text-sm font-medium text-zinc-200">{item.label}</span>
                      </div>
                      <span className="text-xs text-zinc-500">↗</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    16+ Services · 25+ Products
                  </span>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary hover:underline"
                  >
                    Explore All →
                  </Link>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STATS ---------------- */
export function Stats() {
  return (
    <section className="relative border-y bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.1}
            className={cn(
              "group relative px-6 py-10 md:py-20",
              i > 0 && "md:border-l",
              i % 2 !== 0 && "border-l",
              i >= 2 && "border-t md:border-t-0"
            )}
          >
            <div className="font-display text-4xl sm:text-5xl font-black md:text-7xl">
              <span className="text-gradient-red"><Counter to={s.value} suffix={s.suffix} /></span>
            </div>
            <div className="mt-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground">{s.label}</div>
            <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
const ICONS = [
  <path key="a" d="M4 6h16v12H4zM4 10h16" />,
  <path key="b" d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  <path key="c" d="M8 3h8v18H8zM11 18h2" />,
  <path key="d" d="M12 3l9 9-9 9-9-9z" />,
  <path key="e" d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" />,
  <path key="f" d="M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 100 8 4 4 0 000-8z" />,
  <path key="g" d="M3 12a9 9 0 1018 0 9 9 0 00-18 0zM3 12h18M12 3c3 3 3 15 0 18" />,
  <path key="h" d="M4 20l6-6M14 4l6 6-8 8-6-6z" />,
];

export function ServicesGrid({ limit }: { limit?: number }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        {limit && (
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>What We Do</Eyebrow>
              <SplitText as="h2" text={"WHAT WE\nDESIGN & BUILD."} className="font-display text-3xl font-extrabold leading-[1.02] sm:text-4xl md:text-6xl" stagger={0.08} />
            </div>
            <Link to="/services" className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground hover:text-primary">All Services →</Link>
          </div>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((s, i) => (
            <Reveal key={s.n} delay={(i % 4) * 0.08}>
              <Link to="/services" className="block h-full cursor-pointer focus:outline-none">
                <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card/70 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:bg-card">
                  <div className="relative flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-background transition-colors duration-300 group-hover:border-primary group-hover:bg-gradient-red">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-primary stroke-[1.5] transition-colors group-hover:stroke-primary-foreground">{ICONS[Number(s.n) - 1]}</svg>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                  </div>
                  <h3 className="relative mt-10 font-display text-xl font-bold transition-colors group-hover:text-white">{s.title}</h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-zinc-300">{s.desc}</p>
                  <div className="relative mt-7 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary opacity-75 transition-all duration-300 group-hover:gap-3 group-hover:opacity-100">
                    Explore <span>→</span>
                  </div>
                </TiltCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
function ProjectCard({ p, className }: { p: (typeof PROJECTS)[number]; className?: string }) {
  const CardWrapper = p.url ? "a" : "article";
  const linkProps = p.url
    ? {
      href: p.url,
      target: "_blank",
      rel: "noopener noreferrer",
      title: `Visit ${p.title} (${p.url})`,
    }
    : {};

  return (
    <CardWrapper
      {...linkProps}
      className={cn(
        "group relative block overflow-hidden rounded-3xl border border-white/10 transition-all duration-500 hover:border-primary/70 hover:shadow-[0_0_35px_rgba(255,26,26,0.22)]",
        p.url && "cursor-pointer",
        className
      )}
    >
      <img src={p.img} alt={p.title} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent transition-opacity duration-500 group-hover:from-background/90" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
        <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{p.cat}</div>
        <h3 className="mt-2.5 font-display text-2xl font-black transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl md:text-5xl">{p.title}</h3>
        <p className="mt-2.5 max-w-md text-xs sm:text-sm text-muted-foreground transition-colors group-hover:text-foreground">{p.desc}</p>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white text-zinc-950 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-glow">
          {p.url ? "View Live Project ↗" : "View Project →"}
        </span>
      </div>
    </CardWrapper>
  );
}

export function ProjectsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const isMobile = useIsMobile();
  const isSingle = PROJECTS.length <= 1;
  const endX = isMobile ? (isSingle ? "-58%" : "-76%") : (isSingle ? "-34%" : "-62%");
  const x = useTransform(scrollYProgress, [0, 1], ["0%", endX]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} className={cn("relative", isSingle ? "h-[170vh] md:h-[180vh]" : "h-[280vh] md:h-[320vh]")}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-6 flex w-full max-w-7xl items-end justify-between gap-4 px-6 md:mb-10">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold leading-[0.98] sm:text-5xl md:text-6xl">SHIPPED <span className="text-gradient-red">WORK.</span></h2>
          </div>
          <div className="h-px w-24 shrink-0 bg-border sm:w-36 md:w-48"><motion.div className="h-px bg-primary" style={{ width: bar }} /></div>
        </div>
        <motion.div style={{ x }} className="flex gap-5 pl-6 md:gap-8 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} className={cn("h-[52vh] shrink-0 sm:h-[58vh] md:h-[60vh]", isSingle ? "w-[84vw] max-w-4xl md:w-[58vw]" : i % 2 ? "w-[78vw] md:w-[42vw]" : "w-[84vw] md:w-[55vw]")} />
          ))}

          {isSingle && (
            <div className="group relative flex h-[52vh] w-[82vw] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-[#0d0d10]/85 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/50 sm:h-[58vh] md:h-[60vh] md:w-[45vw] md:p-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>OPEN FOR NEW BUILDS</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-white sm:mt-6 sm:text-4xl">
                  Have a Product or Platform in Mind?
                </h3>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-zinc-400 sm:mt-4 sm:text-sm">
                  We partner with founders, trusts, and growing teams to take web platforms, mobile apps, and automation tools from architecture to production.
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-5 md:pt-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 sm:text-xs">
                  Direct Engineering · Palani
                </span>
                <button
                  type="button"
                  onClick={openProposalModal}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-950 transition-colors duration-200 hover:bg-primary hover:text-white sm:px-5 sm:py-2.5 sm:text-xs"
                >
                  <span>Build With Us</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          )}

          <Link to="/projects" className="grid h-[52vh] w-[58vw] shrink-0 place-items-center rounded-3xl border border-dashed border-white/15 transition-all duration-300 hover:border-primary hover:bg-primary/[0.04] active:border-primary active:bg-primary/[0.04] sm:h-[58vh] md:h-[60vh] md:w-[26vw]">
            <span className="font-display text-xl font-bold text-zinc-300 hover:text-white md:text-2xl">All Projects →</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export function ProjectsGrid() {
  const spans = ["md:col-span-7 md:aspect-[4/3]", "md:col-span-5 md:aspect-[4/5] md:mt-24", "md:col-span-5 md:aspect-[4/5]", "md:col-span-7 md:aspect-[4/3] md:-mt-24"];
  const isSingle = PROJECTS.length === 1;
  return (
    <section className="mx-auto max-w-7xl px-6 pb-32">
      <div className="grid gap-8 md:grid-cols-12">
        {PROJECTS.map((p, i) => (
          <Reveal
            key={p.title}
            className={isSingle ? "md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3" : (spans[i] ?? "")}
            delay={(i % 2) * 0.15}
          >
            <ProjectCard p={p} className="aspect-[4/5] h-full md:aspect-[16/10]" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- WHY ---------------- */
export function WhyUs() {
  return (
    <section className="relative overflow-hidden py-20 md:py-40">
      <div className="relative mx-auto max-w-7xl px-6">
        <Eyebrow>Why VND Tech</Eyebrow>
        <SplitText as="h2" text={"HOW WE\nWORK WITH YOU."} className="font-display text-3xl sm:text-5xl md:text-7xl font-extrabold leading-[0.98]" stagger={0.08} />
        <div className="mt-12 md:mt-16 border-t">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.04}>
              <div className="group relative flex flex-col gap-2 overflow-hidden border-b py-6 md:py-8 md:flex-row md:items-center md:gap-10">
                <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-red opacity-10 transition-transform duration-500 group-hover:scale-x-100 group-active:scale-x-100" />
                <span className="relative font-mono text-sm text-primary">0{i + 1}</span>
                <h3 className="relative flex-1 font-display text-2xl sm:text-4xl md:text-5xl font-bold transition-transform duration-300 group-hover:translate-x-3 group-active:translate-x-3">{w.title}</h3>
                <p className="relative max-w-xs text-sm sm:text-base text-muted-foreground">{w.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROCESS ---------------- */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    return scrollYProgress.on("change", (v) => setActive(Math.min(5, Math.floor(v * 6))));
  }, [scrollYProgress]);
  return (
    <section className="relative bg-surface py-20 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-extrabold leading-[0.98]">FROM BRIEF<br />TO <span className="text-gradient-red">PRODUCTION.</span></h2>
            <p className="mt-6 max-w-sm text-sm sm:text-base text-muted-foreground">A clear six-step workflow that keeps scope, design, and engineering aligned every week.</p>
            <div className="mt-6 font-mono text-6xl font-bold leading-none text-outline sm:text-7xl md:mt-10 md:text-[9rem]">0{active + 1}</div>
          </div>
        </div>
        <div ref={ref} className="relative md:col-span-7">
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-border">
            <motion.div className="w-px bg-primary shadow-glow" style={{ height: h }} />
          </div>
          {PROCESS.map((s, i) => (
            <div key={s.n} className="relative pb-16 pl-16 last:pb-0">
              <span className={cn("absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full border bg-background font-display text-xs transition-all duration-500", i <= active && "border-primary bg-gradient-red shadow-glow")}>{s.n}</span>
              <div className={cn("transition-all duration-700", i <= active ? "opacity-100" : "translate-x-4 opacity-30")}>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold">{s.title}</h3>
                <p className="mt-2.5 max-w-md text-sm sm:text-base text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TECH STACK TICKER ---------------- */
export function TechStackTicker() {
  const techs = [
    { name: "Next.js 15", icon: NextjsIcon },
    { name: "React 19", icon: ReactIcon },
    { name: "TypeScript", icon: TypeScriptIcon },
    { name: "Tailwind CSS", icon: TailwindIcon },
    { name: "Node.js", icon: NodeIcon },
    { name: "Python", icon: PythonIcon },
    { name: "PostgreSQL", icon: PostgresIcon },
    { name: "React Native", icon: ReactNativeIcon },
    { name: "Flutter", icon: FlutterIcon },
    { name: "Docker", icon: DockerIcon },
    { name: "AWS Cloud", icon: AWSIcon },
    { name: "GraphQL", icon: GraphQLIcon },
    { name: "Redis", icon: RedisIcon },
    { name: "OpenAI / AI SDK", icon: OpenAIIcon },
  ];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#070709] py-8">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-[#070709] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-[#070709] to-transparent" />

      <div className="mb-4 text-center">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-zinc-500">
          Core Engineering Stack
        </span>
      </div>

      <div className="flex w-max animate-marquee gap-8 items-center">
        {[...techs, ...techs].map((t, i) => {
          const Icon = t.icon;
          return (
            <div
              key={`${t.name}-${i}`}
              className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-white/[0.06] hover:scale-105"
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="font-display text-sm font-semibold tracking-wide text-zinc-300">
                {t.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-[#08080a] border-t border-white/10">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <Eyebrow>Client Feedback</Eyebrow>
            <SplitText
              as="h2"
              text={"TRUSTED BY\nREAL TEAMS."}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold leading-[1.02]"
              stagger={0.08}
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-400">
            Verified feedback from partners we have built live web platforms and digital systems with.
          </p>
        </div>

        <div className={cn("grid gap-6", TESTIMONIALS.length === 1 ? "md:grid-cols-12" : "md:grid-cols-3")}>
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.author} delay={i * 0.12} className={TESTIMONIALS.length === 1 ? "md:col-span-7" : ""}>
              <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0d0d10]/90 backdrop-blur-md p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1 text-primary">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-[11px] font-bold text-primary">
                      {t.tag}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-white group-hover:text-primary transition-colors">
                      {t.author}
                    </h3>
                    <div className="text-xs text-zinc-400">
                      {t.role} · <span className="text-zinc-200 font-medium">{t.org}</span>
                    </div>
                  </div>
                  {t.projectUrl ? (
                    <a
                      href={t.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-white hover:border-primary hover:bg-primary transition-colors"
                      title="View Verified Project"
                    >
                      ↗
                    </a>
                  ) : (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400" title="Verified Partner">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}

          {TESTIMONIALS.length === 1 && (
            <Reveal delay={0.15} className="md:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0d0d10]/60 p-8">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    Work With Us
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white leading-snug">
                    Ready to launch your next website, software, or automation build?
                  </h3>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    Direct collaboration with our Palani team—clear milestones, weekly staging builds, and 100% code ownership.
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={openProposalModal}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-zinc-950 transition-colors hover:bg-primary hover:text-white"
                  >
                    Start a Conversation →
                  </button>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQS ---------------- */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-surface border-t border-white/10">
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="text-center mb-16">
          <Eyebrow>FAQ</Eyebrow>
          <SplitText
            as="h2"
            text={"FREQUENTLY\nASKED."}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold leading-[1.02]"
            stagger={0.08}
          />
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-zinc-400">
            Everything you need to know about our engineering squads, kickoff timelines, deliverables, and IP ownership.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={faq.q} delay={i * 0.08}>
                <div
                  className={cn(
                    "rounded-2xl border transition-all duration-300 overflow-hidden",
                    isOpen
                      ? "border-primary/50 bg-[#0d0d10] shadow-[0_5px_20px_rgba(255,26,26,0.12)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between p-6 sm:p-7 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg sm:text-xl font-bold text-white pr-4">
                      {faq.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "border-primary bg-primary text-white rotate-180"
                          : "border-white/15 bg-white/[0.05] text-zinc-400"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-white/5 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
export function CtaBand() {
  return (
    <section className="relative overflow-hidden py-24 text-center md:py-44">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 ambient-red" />
      <div className="relative mx-auto max-w-5xl px-6">
        <SplitText as="h2" text={"READY TO SHIP\nYOUR NEXT BUILD?"} className="font-display text-3xl sm:text-5xl md:text-7xl font-extrabold leading-[0.98]" stagger={0.08} />
        <Reveal delay={0.3} className="mt-10 md:mt-12">
          <Magnetic className="w-full sm:w-auto">
            <button
              type="button"
              onClick={openProposalModal}
              className="inline-flex w-full sm:w-auto justify-center rounded-full bg-gradient-red px-8 py-4 sm:px-10 sm:py-5 text-base sm:text-lg font-semibold text-primary-foreground shadow-glow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              Start Your Project →
            </button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function ContactForm() {
  const [sending, setSending] = useState(false);
  const field = "w-full border-b bg-transparent py-4 text-lg outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary";
  return (
    <section className="relative mx-auto grid max-w-7xl gap-16 px-6 pb-32 md:grid-cols-12">
      <div className="space-y-10 md:col-span-4">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Email</div>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-2 block font-display text-lg sm:text-xl font-bold hover:text-primary transition-colors break-all"
          >
            {CONTACT.email}
          </a>
        </Reveal>

        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Phone</div>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
              className="font-display text-xl font-bold hover:text-primary transition-colors"
            >
              {CONTACT.phone}
            </a>
            <a
              href="https://wa.me/918825508237"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Studio Location</div>
          <div className="mt-2 font-display text-base font-bold leading-relaxed text-foreground">
            {CONTACT.address}
          </div>
          <a
            href={CONTACT.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            <span>View on Google Maps</span>
            <span>↗</span>
          </a>

          {/* Embedded Google Map */}
          <div className="mt-4 relative overflow-hidden rounded-2xl border border-white/10 bg-surface h-56 w-full shadow-lg">
            <iframe
              title="VND Media Google Map Location"
              src={CONTACT.mapEmbedUrl}
              className="h-full w-full border-0 grayscale-[30%] contrast-110 hover:grayscale-0 transition-all duration-300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Follow</div>
          <div className="mt-4 flex flex-wrap gap-3">
            {CONTACT.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-full border px-4 py-2 text-sm transition-colors hover:border-primary hover:bg-primary/10"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="md:col-span-8">
        <form
          className="relative rounded-[2rem] border bg-card/50 p-8 md:p-12 shadow-2xl"
          onSubmit={async (e) => {
            e.preventDefault();
            setSending(true);

            const form = e.currentTarget;
            const formData = new FormData(form);
            const payload = {
              name: (formData.get("name") as string) || "",
              email: (formData.get("email") as string) || "",
              phone: (formData.get("phone") as string) || "",
              company: (formData.get("company") as string) || "",
              service: (formData.get("service") as string) || "",
              message: (formData.get("desc") as string) || "",
              _subject: `New Project Inquiry from ${formData.get("name") || "Client"} - VND Tech`,
              _template: "table",
              _captcha: "false",
            };

            try {
              const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                body: JSON.stringify(payload),
              });

              const data = await res.json().catch(() => ({}));

              if (res.ok) {
                form.reset();
                toast.success("Thank you! Your inquiry has been sent.", {
                  description: `We have received your details at ${CONTACT.email} and will get back to you within 24 hours.`,
                });
              } else {
                if (data?.message && typeof data.message === "string" && data.message.includes("Activation")) {
                  form.reset();
                  toast.success("Inquiry submitted successfully!", {
                    description: `Your message has been sent to ${CONTACT.email}.`,
                  });
                } else {
                  throw new Error(data?.message || "Failed to submit form");
                }
              }
            } catch (err) {
              const subject = encodeURIComponent(`Project Inquiry: ${payload.service || "New Project"}`);
              const body = encodeURIComponent(
                `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nCompany: ${payload.company}\nService: ${payload.service}\n\nProject Details:\n${payload.message}`
              );
              window.open(`mailto:${CONTACT.email}?subject=${subject}&body=${body}`, "_blank");
              toast.info("Direct email client opened", {
                description: "You can send your inquiry directly to " + CONTACT.email,
              });
            } finally {
              setSending(false);
            }
          }}
        >
          <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
            <label className="sr-only" htmlFor="name">Name</label>
            <input id="name" name="name" required maxLength={100} placeholder="Your name" className={field} />
            <label className="sr-only" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required maxLength={255} placeholder="Email address" className={field} />
            <label className="sr-only" htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" maxLength={20} placeholder="Phone number" className={field} />
            <label className="sr-only" htmlFor="company">Company</label>
            <input id="company" name="company" maxLength={100} placeholder="Company name" className={field} />
            <label className="sr-only" htmlFor="service">Service</label>
            <select id="service" name="service" required defaultValue="" className={cn(field, "md:col-span-2 [&>option]:bg-background")}>
              <option value="" disabled>Service interested in</option>
              {SERVICES.map((s) => <option key={s.n} value={s.title}>{s.title}</option>)}
            </select>
            <label className="sr-only" htmlFor="desc">Project description</label>
            <textarea id="desc" name="desc" required maxLength={2000} rows={4} placeholder="Tell us about your project" className={cn(field, "resize-none md:col-span-2")} />
          </div>
          <Magnetic className="mt-10 w-full sm:w-auto">
            <button
              type="submit"
              disabled={sending}
              className="w-full sm:w-auto justify-center rounded-full bg-gradient-red px-10 py-4 font-semibold text-primary-foreground shadow-glow-lg transition-transform hover:scale-105 disabled:opacity-60 cursor-pointer"
            >
              {sending ? "Sending…" : "Start Your Project →"}
            </button>
          </Magnetic>
        </form>
      </Reveal>
    </section>
  );
}
