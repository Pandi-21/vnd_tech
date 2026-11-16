import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Code2,
  Zap,
  ShieldCheck,
  TrendingUp,
  Users,
  MapPin,
  Globe2,
  Cpu,
  Layers,
  ArrowRight,
  Workflow,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow, Reveal, SplitText, TiltCard } from "./motion";
import { CONTACT } from "./data";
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
  OpenAIIcon,
  CloudflareIcon,
  DockerIcon,
  AWSIcon,
  FramerMotionIcon,
  GraphQLIcon,
  RedisIcon,
} from "./TechIcons";

/* -------------------------------------------------------------
 * 1. ABOUT HERO
 * ------------------------------------------------------------- */
export function AboutHero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[600px] w-[600px] ambient-red opacity-60" />
      <div className="pointer-events-none absolute right-10 top-1/2 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute inset-0 grid-lines opacity-25" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-6">
          <Eyebrow>ABOUT VND TECH · DIGITAL ENGINEERING</Eyebrow>
        </div>

        <SplitText
          as="h1"
          text={"BEYOND CODE.\nWE SHAPE WHAT'S NEXT."}
          className="font-display text-4xl sm:text-6xl md:text-8xl font-black leading-[0.92] tracking-tighter"
          stagger={0.015}
        />

        <Reveal delay={0.25} className="mt-8 max-w-3xl">
          <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed font-normal">
            VND Tech is a future-focused digital engineering studio. Founded on a singular belief: world-class software and cinematic digital experiences should never be compromised by bloated agency bureaucracy. From our studio in Tamil Nadu, we engineer high-performance web platforms, cross-platform mobile apps, and autonomous AI systems for ambitious companies worldwide.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
 * 2. OUR JOURNEY & TIMELINE
 * ------------------------------------------------------------- */
export function StoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 80%"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const milestones = [
    {
      year: "2023",
      tag: "THE INCEPTION",
      title: "Studio Founded in Palani",
      description:
        "Frustrated with generic templates and bloated outsourcing, VND Tech was founded in Palani, Tamil Nadu. We set out with a relentless rule: every single project must achieve 100/100 performance scores and sub-second load times.",
    },
    {
      year: "2024",
      tag: "MOBILE & ARCHITECTURE EXPANSION",
      title: "Cross-Platform & Cloud Scale",
      description:
        "Expanded our capabilities into mobile engineering with React Native and Flutter. Partnered with fintech, wellness, and e-commerce brands to build unified digital platforms that bridge web and native mobile.",
    },
    {
      year: "2025",
      tag: "AI & AUTONOMOUS WORKFLOWS",
      title: "Intelligent Systems & Edge Compute",
      description:
        "Pioneered AI-assisted development and custom LLM workflows for client operations. Replaced weeks of manual processing with intelligent automated pipelines running on edge infrastructure.",
    },
    {
      year: "2026",
      tag: "GLOBAL IMPACT",
      title: "Engineering Without Borders",
      description:
        "Today, VND Tech engineers mission-critical digital products for ambitious brands across India, the UAE, the UK, the United States, and Southeast Asia — powered by small, senior-only engineering squads.",
    },
  ];

  return (
    <section ref={containerRef} className="relative overflow-hidden py-24 md:py-36 bg-[#08080a] border-t border-white/10">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] ambient-red opacity-30" />
      <div className="pointer-events-none absolute left-0 bottom-1/4 h-[400px] w-[400px] ambient-red opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <Eyebrow>OUR ORIGIN & JOURNEY</Eyebrow>
          <SplitText
            as="h2"
            text={"FROM LOCAL ROOTS\nTO GLOBAL IMPACT."}
            className="font-display text-3xl sm:text-5xl font-black leading-[0.95] tracking-tight"
            stagger={0.015}
          />
          <p className="mt-4 text-sm sm:text-base text-zinc-400">
            How an uncompromising obsession with technical craft and clean code evolved into an elite digital engineering studio.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative mt-16 md:mt-24">
          {/* Base Inactive Spine Track */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-white/10" />

          {/* Active Animated Laser Beam Line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-6 md:left-1/2 top-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-primary via-primary to-primary shadow-[0_0_12px_rgba(255,26,26,0.85)] origin-top z-[5]"
          >
            {/* Glowing Traveling Spark at the head of the beam */}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,1),0_0_20px_rgba(255,26,26,1)]" />
          </motion.div>

          <div className="space-y-12 md:space-y-20">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={item.year} className="relative pl-14 md:pl-0">
                  {/* Desktop 3-column Layout: [Left 1fr | Center 80px | Right 1fr] */}
                  <div className="hidden md:grid md:grid-cols-[1fr_80px_1fr] items-center gap-4">
                    {/* Left Column (Even Years: 2023, 2025) */}
                    <div className={cn("text-right pr-6", !isEven && "invisible pointer-events-none")}>
                      {isEven ? (
                        <motion.div
                          initial={{ opacity: 0, x: -45 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-70px" }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                          className="group/card inline-block text-right rounded-3xl border border-white/10 bg-[#0d0d10]/80 backdrop-blur-md p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:bg-[#101014] hover:shadow-[0_15px_35px_-10px_rgba(255,26,26,0.25)]"
                        >
                          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-2 shadow-[0_0_10px_rgba(255,26,26,0.2)] transition-all duration-300 group-hover/card:border-primary/60 group-hover/card:shadow-[0_0_14px_rgba(255,26,26,0.4)]">
                            <span>{item.tag}</span>
                          </div>
                          <div className="font-display text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-400 transition-all duration-500 group-hover/card:to-primary">
                            {item.year}
                          </div>
                          <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white transition-colors duration-300 group-hover/card:text-primary-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-lg inline-block transition-colors duration-300 group-hover/card:text-zinc-300">
                            {item.description}
                          </p>
                        </motion.div>
                      ) : null}
                    </div>

                    {/* Exact Center Node - locked on center spine line with pulse animation */}
                    <div className="flex justify-center items-center z-10">
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-70px" }}
                        transition={{ type: "spring", stiffness: 280, damping: 20, delay: 0.15 }}
                        className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-[#08080a] shadow-[0_0_20px_rgba(255,26,26,0.55)] transition-all duration-300 hover:scale-115 hover:shadow-[0_0_30px_rgba(255,26,26,0.85)] cursor-pointer"
                      >
                        <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping opacity-60" />
                        <span className="h-6 w-6 rounded-full border border-primary/40 bg-primary/20 flex items-center justify-center">
                          <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,26,26,1)]" />
                        </span>
                      </motion.div>
                    </div>

                    {/* Right Column (Odd Years: 2024, 2026) */}
                    <div className={cn("text-left pl-6", isEven && "invisible pointer-events-none")}>
                      {!isEven ? (
                        <motion.div
                          initial={{ opacity: 0, x: 45 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-70px" }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                          className="group/card inline-block text-left rounded-3xl border border-white/10 bg-[#0d0d10]/80 backdrop-blur-md p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:bg-[#101014] hover:shadow-[0_15px_35px_-10px_rgba(255,26,26,0.25)]"
                        >
                          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-2 shadow-[0_0_10px_rgba(255,26,26,0.2)] transition-all duration-300 group-hover/card:border-primary/60 group-hover/card:shadow-[0_0_14px_rgba(255,26,26,0.4)]">
                            <span>{item.tag}</span>
                          </div>
                          <div className="font-display text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-400 transition-all duration-500 group-hover/card:to-primary">
                            {item.year}
                          </div>
                          <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white transition-colors duration-300 group-hover/card:text-primary-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-lg inline-block transition-colors duration-300 group-hover/card:text-zinc-300">
                            {item.description}
                          </p>
                        </motion.div>
                      ) : null}
                    </div>
                  </div>

                  {/* Mobile Layout (< md) */}
                  <div className="md:hidden">
                    {/* Node on mobile left line */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className="absolute left-6 top-4 -translate-x-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary bg-[#08080a] shadow-glow"
                    >
                      <span className="h-2 w-2 rounded-full bg-primary animate-ping opacity-75" />
                      <span className="absolute h-2 w-2 rounded-full bg-primary" />
                    </motion.div>

                    {/* Mobile Content Card */}
                    <motion.div
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-2xl border border-white/10 bg-[#0d0d10]/80 backdrop-blur-md p-5 transition-all duration-300 hover:border-primary/40"
                    >
                      <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary mb-2">
                        <span>{item.tag}</span>
                      </div>
                      <div className="font-display text-3xl font-black text-white">
                        {item.year}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
 * 3. CORE VALUES (THE 4 PILLARS)
 * ------------------------------------------------------------- */
export function CoreValues() {
  const values = [
    {
      num: "01",
      icon: Code2,
      title: "Craft Over Compromise",
      desc: "Clean, production-grade code that is maintainable, secure, and blazingly fast. We avoid shortcuts and bloated templates, delivering robust software engineered to last.",
      tag: "Code Quality",
    },
    {
      num: "02",
      icon: Zap,
      title: "Speed with Substance",
      desc: "Fast execution without sacrificing quality. Using modern modular architecture and agile iterations, we deliver your digital platforms on schedule and ready to scale.",
      tag: "Rapid Delivery",
    },
    {
      num: "03",
      icon: ShieldCheck,
      title: "Transparent Process",
      desc: "Zero middlemen and zero hidden jargon. You work directly with experienced engineers with weekly demos, clear roadmaps, and continuous delivery from day one.",
      tag: "Direct Collaboration",
    },
    {
      num: "04",
      icon: TrendingUp,
      title: "Built for Future Scale",
      desc: "Every database, API, and cloud system is architected to handle high-traffic growth seamlessly, ensuring your software never needs costly rebuilds down the road.",
      tag: "Scalability",
    },
  ];

  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-surface border-t border-white/10">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] ambient-red opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>OUR GUIDING PRINCIPLES</Eyebrow>
          <SplitText
            as="h2"
            text={"HOW WE THINK.\nHOW WE BUILD."}
            className="font-display text-3xl sm:text-5xl font-black leading-[0.95]"
            stagger={0.015}
          />
          <p className="mt-4 text-sm sm:text-base text-zinc-400">
            Four non-negotiable standards that define our work and ensure every project moves the needle.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.num} delay={i * 0.12} className="h-full">
                <TiltCard className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0d0d10] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_15px_35px_-10px_rgba(255,26,26,0.28)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold uppercase tracking-widest text-primary">
                        {v.num}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-zinc-400 group-hover:border-primary/30 group-hover:text-zinc-200 transition-colors duration-300">
                        {v.tag}
                      </span>
                    </div>

                    <div className="mt-6 flex h-13 w-13 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 shadow-glow transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_20px_rgba(255,26,26,0.5)]">
                      <Icon className="h-6 w-6 stroke-[2.2]" />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-primary-foreground">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed font-normal group-hover:text-zinc-300 transition-colors duration-300">
                      {v.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
                    <span className="group-hover:text-zinc-400 transition-colors duration-300">VND Tech Standard</span>
                    <span className="text-primary font-bold text-sm transition-transform duration-300 group-hover:translate-x-1.5 inline-block">→</span>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
 * 4. TECH STACK MATRIX (WITH OFFICIAL SVG LOGOS & FILTER)
 * ------------------------------------------------------------- */
export function TechStackMatrix() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Technologies" },
    { id: "frontend", label: "Frontend & UI" },
    { id: "backend", label: "Backend & Cloud" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "ai", label: "AI & Automation" },
  ];

  const technologies = [
    {
      name: "React 19",
      category: "frontend",
      role: "Client & Server UI",
      desc: "Concurrent rendering, Server Actions, and fluid component interactivity.",
      Icon: ReactIcon,
      badge: "Core UI",
    },
    {
      name: "Next.js",
      category: "frontend",
      role: "Full-Stack Framework",
      desc: "Hybrid SSR/SSG architectures, optimized image pipelines, and edge APIs.",
      Icon: NextjsIcon,
      badge: "Production Web",
    },
    {
      name: "TypeScript",
      category: "frontend",
      role: "Strict Type System",
      desc: "Zero runtime type regressions with strict compile-time contracts.",
      Icon: TypeScriptIcon,
      badge: "Language",
    },
    {
      name: "Tailwind CSS v4",
      category: "frontend",
      role: "Modern Styling Engine",
      desc: "High-performance CSS with custom design tokens and tiny build footprints.",
      Icon: TailwindIcon,
      badge: "Design System",
    },
    {
      name: "Framer Motion",
      category: "frontend",
      role: "Physics Animation",
      desc: "Hardware-accelerated gestures, scroll triggers, and fluid UI choreography.",
      Icon: FramerMotionIcon,
      badge: "Motion",
    },
    {
      name: "Node.js & Nitro",
      category: "backend",
      role: "Asynchronous Runtime",
      desc: "Blazing fast microservices and event-driven backends with sub-millisecond cold starts.",
      Icon: NodeIcon,
      badge: "Server Engine",
    },
    {
      name: "Python",
      category: "backend",
      role: "Data & ML Pipelines",
      desc: "Robust backend processing, data parsing, and AI model orchestration.",
      Icon: PythonIcon,
      badge: "Backend & Data",
    },
    {
      name: "PostgreSQL",
      category: "backend",
      role: "Relational Database",
      desc: "ACID-compliant relational storage, complex indexes, and pgvector embeddings.",
      Icon: PostgresIcon,
      badge: "Primary Database",
    },
    {
      name: "Redis",
      category: "backend",
      role: "In-Memory Caching",
      desc: "Sub-millisecond session storage, message queues, and real-time pub/sub.",
      Icon: RedisIcon,
      badge: "Cache & Queue",
    },
    {
      name: "GraphQL & REST",
      category: "backend",
      role: "API Architecture",
      desc: "Type-safe APIs delivering exactly the data clients need with zero payload waste.",
      Icon: GraphQLIcon,
      badge: "APIs",
    },
    {
      name: "React Native",
      category: "mobile",
      role: "iOS & Android",
      desc: "Truly native cross-platform mobile experiences with shared business logic.",
      Icon: ReactNativeIcon,
      badge: "Mobile Flagship",
    },
    {
      name: "Flutter",
      category: "mobile",
      role: "Multi-Platform UI",
      desc: "High-frame-rate pixel-perfect rendering across phones, tablets, and desktop.",
      Icon: FlutterIcon,
      badge: "Mobile & Desktop",
    },
    {
      name: "OpenAI & LLMs",
      category: "ai",
      role: "Generative AI & RAG",
      desc: "Custom intelligent agents, vector semantic search, and document intelligence.",
      Icon: OpenAIIcon,
      badge: "Applied AI",
    },
    {
      name: "Cloudflare Edge",
      category: "backend",
      role: "Global Edge Network",
      desc: "Global CDN caching, DDoS protection, and edge workers with instant global routing.",
      Icon: CloudflareIcon,
      badge: "Edge Cloud",
    },
    {
      name: "Docker",
      category: "backend",
      role: "Containerization",
      desc: "Predictable development environments and streamlined zero-downtime CI/CD pipelines.",
      Icon: DockerIcon,
      badge: "DevOps",
    },
    {
      name: "Amazon Web Services",
      category: "backend",
      role: "Cloud Infrastructure",
      desc: "Scalable compute, S3 asset distribution, and serverless architectures.",
      Icon: AWSIcon,
      badge: "Infrastructure",
    },
  ];

  const filteredTech =
    activeTab === "all"
      ? technologies
      : technologies.filter((t) => t.category === activeTab);

  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-[#08080a] border-t border-white/10">
      <div className="pointer-events-none absolute right-10 top-20 h-[500px] w-[500px] ambient-red opacity-35" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>CAPABILITIES & TOOLING</Eyebrow>
            <SplitText
              as="h2"
              text={"THE ARSENAL BEHIND\nOUR CODE."}
              className="font-display text-3xl sm:text-5xl font-black leading-[0.95] tracking-tight"
              stagger={0.015}
            />
            <p className="mt-4 text-sm sm:text-base text-zinc-400">
              We exclusively build with modern, production-proven technologies that guarantee extreme speed, long-term stability, and security.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                  activeTab === cat.id
                    ? "bg-gradient-red text-white shadow-glow"
                    : "border border-white/10 bg-white/[0.04] text-zinc-400 hover:border-primary/40 hover:text-white"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Technologies Grid */}
        <motion.div
          layout
          className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence>
            {filteredTech.map((tech) => {
              const TechIconComponent = tech.Icon;
              return (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0e0e12] p-5 transition-all duration-300 hover:border-primary/60 hover:shadow-glow hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      {/* Logo Icon */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] p-2.5 border border-white/10 group-hover:scale-105 transition-transform">
                        <TechIconComponent className="h-full w-full object-contain" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-zinc-400">
                        {tech.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-primary transition-colors">
                      {tech.name}
                    </h3>
                    <div className="text-xs font-semibold text-zinc-400">
                      {tech.role}
                    </div>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-normal">
                      {tech.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
                    <span>Production Grade</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
 * 6. STUDIO & GLOBAL PRESENCE
 * ------------------------------------------------------------- */
export function StudioLocation() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-[#08080a] border-t border-white/10">
      <div className="pointer-events-none absolute left-0 bottom-0 h-[450px] w-[450px] ambient-red opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-12 items-center">
          <div className="md:col-span-6">
            <Eyebrow>OUR STUDIO & FOOTPRINT</Eyebrow>
            <SplitText
              as="h2"
              text={"ROOTED IN TAMIL NADU.\nDELIVERING WORLDWIDE."}
              className="font-display text-3xl sm:text-5xl font-black leading-[0.95]"
              stagger={0.015}
            />
            <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Our headquarters is based in Palani, Tamil Nadu — a conscious choice to focus on pure engineering output away from noisy metropolitan hype, while delivering world-class digital products to clients across continents.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-primary font-bold">
                    Physical Studio
                  </div>
                  <div className="text-sm font-medium text-white mt-1">
                    {CONTACT.address}
                  </div>
                  <a
                    href={CONTACT.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Globe2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-primary font-bold">
                    Active Client Timezones
                  </div>
                  <div className="text-sm text-zinc-300 mt-1 flex flex-wrap gap-2">
                    {["IST (India)", "GST (UAE / Gulf)", "GMT (UK)", "EST / PST (USA)", "SGT (Singapore)"].map((tz) => (
                      <span key={tz} className="rounded-md border border-white/10 bg-black/40 px-2 py-0.5 text-xs text-white">
                        {tz}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 bg-card/60 shadow-2xl">
              <iframe
                title="VND Tech Studio Location"
                src={CONTACT.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(92%) hue-rotate(180deg) contrast(120%)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full opacity-80 transition-opacity hover:opacity-100"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl border border-primary/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
