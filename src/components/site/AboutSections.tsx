import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Globe2,
  Layers,
  Cpu,
  Briefcase,
  Building2,
  ShoppingBag,
  Bot,
  Smartphone,
  Rocket,
  Eye,
  Target,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow, Reveal, SplitText, TiltCard } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------
 * 1. ABOUT HERO
 * ------------------------------------------------------------- */
export function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -left-32 -top-32 h-[520px] w-[520px] ambient-red opacity-45"
      />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[360px] w-[360px] rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <Eyebrow>About VND Tech · An Initiative of VND Media Group</Eyebrow>
        </Reveal>

        <SplitText
          as="h1"
          text={"EMPOWERING BUSINESSES\nTHROUGH INNOVATION."}
          className="font-display text-[clamp(2rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-tight"
          stagger={0.08}
        />

        <Reveal delay={0.12} className="mt-6 max-w-3xl">
          <p className="font-display text-lg sm:text-2xl font-semibold text-white/95 leading-snug">
            Empowering Businesses Through Media, Technology & Digital Innovation.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.18} className="h-full">
            <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-[0_15px_35px_-12px_rgba(255,26,26,0.22)]">
              <div className="mb-5 h-0.5 w-10 rounded-full bg-primary/70 transition-all duration-300 group-hover:w-20 group-hover:bg-primary group-active:w-20 group-active:bg-primary" />
              <p className="relative text-sm sm:text-base text-zinc-300 leading-relaxed">
                VND Tech is an initiative of <span className="text-white font-semibold">VND Media Group</span>, delivering professional services, innovative technology solutions, digital products and business-driven ventures.
              </p>
              <p className="relative mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                We empower businesses, entrepreneurs and organisations through a diverse range of services spanning Digital Marketing, Media & Advertising, Information Technology, Website Development, Software Development, AI Automation and Digital Solutions.
              </p>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.26} className="h-full">
            <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-[0_15px_35px_-12px_rgba(255,26,26,0.22)]">
              <div className="mb-5 h-0.5 w-10 rounded-full bg-primary/70 transition-all duration-300 group-hover:w-20 group-hover:bg-primary group-active:w-20 group-active:bg-primary" />
              <p className="relative text-sm sm:text-base text-zinc-300 leading-relaxed">
                Our approach combines creativity, technology and business understanding to solve real-world challenges, simplify operations and create new growth opportunities.
              </p>
              <p className="relative mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                Beyond services, we focus on developing innovative digital products, building scalable platforms and exploring emerging business opportunities that create long-term value.
              </p>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
 * 2. OUR SERVICES (16 DISCIPLINES)
 * ------------------------------------------------------------- */
const ABOUT_SERVICES = [
  "Digital Marketing & Advertising",
  "Social Media Management",
  "Media & Content Production",
  "Website Development",
  "Landing Page Development",
  "E-Commerce Website Development",
  "Custom Software Development",
  "Mobile Application Development",
  "IT Solutions & Consulting",
  "AI Automation & Integration",
  "AI Voice Calling Automation",
  "WhatsApp Automation",
  "Business Process Automation",
  "API & Third-Party Integrations",
  "Cloud Hosting & Maintenance",
  "Digital Transformation Consulting",
];

export function AboutServicesCatalog() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-[#08080a] border-t border-white/10">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[460px] w-[460px] ambient-red opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <Eyebrow>Our Services</Eyebrow>
            <SplitText
              as="h2"
              text={"FULL-SPECTRUM\nSERVICES."}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-tight"
              stagger={0.08}
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-400">
            End-to-end capabilities across media, marketing, software engineering, cloud infrastructure, and AI automation.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_SERVICES.map((service, i) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease }}
              whileHover={{ y: -5, scale: 1.015 }}
              whileTap={{ scale: 0.965, y: -2 }}
              className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10]/90 p-5 transition-all duration-300 hover:border-primary/60 hover:bg-[#131319] hover:shadow-[0_12px_28px_-10px_rgba(255,26,26,0.28)] active:border-primary/60 active:bg-[#131319] cursor-pointer"
            >
              <span className="absolute left-0 top-3 bottom-3 w-[2px] scale-y-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-y-100 group-active:scale-y-100" />
              <div className="flex items-center gap-3.5">
                <span className="font-mono text-xs font-medium text-primary/80 transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-active:scale-110 group-active:text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm sm:text-[15px] font-semibold text-zinc-200 group-hover:text-white group-active:text-white transition-colors leading-snug">
                  {service}
                </span>
              </div>
              <span className="text-xs text-primary opacity-60 transition-all duration-300 md:opacity-0 md:-translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0 group-active:opacity-100 group-active:translate-x-0">
                →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
 * 3. OUR PRODUCTS (INTERACTIVE CATEGORY TABS)
 * ------------------------------------------------------------- */
const PRODUCT_CATEGORIES = [
  {
    id: "business",
    label: "Business & Management",
    icon: Briefcase,
    items: [
      "Billing Software",
      "Retail Billing & Inventory Management",
      "Restaurant Billing & Management Software",
      "CRM Software",
      "Employee Management Software",
      "Task & Project Management Software",
      "Business Management Software",
    ],
  },
  {
    id: "industry",
    label: "Industry-Specific Software",
    icon: Building2,
    items: [
      "Hospital & Clinic Management Software",
      "Pharmacy Management Software",
      "Laboratory Management Software",
      "School & Educational Management Software",
      "Appointment & Booking Management Software",
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce & Commerce Tech",
    icon: ShoppingBag,
    items: [
      "E-Commerce Management Software",
      "WhatsApp Commerce Solutions",
      "Online Store Management Systems",
      "Subscription & Payment Management Systems",
    ],
  },
  {
    id: "ai",
    label: "AI-Powered Products",
    icon: Bot,
    items: [
      "AI Voice Calling Systems",
      "AI Customer Support Solutions",
      "AI Chatbot Solutions",
      "AI Business Assistants",
      "Business Workflow Automation Systems",
    ],
  },
  {
    id: "platforms",
    label: "Applications & Digital Platforms",
    icon: Smartphone,
    items: [
      "Mobile Applications",
      "Web Applications",
      "Customer Portal Systems",
      "Employee Applications",
      "Business Management Platforms",
    ],
  },
];

export function AboutProductsShowcase() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all"
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((c) => c.id === activeId);

  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-surface border-t border-white/10">
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-[520px] w-[520px] ambient-red opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <Eyebrow>Our Products</Eyebrow>
            <SplitText
              as="h2"
              text={"SCALABLE SOFTWARE\n& DIGITAL PRODUCTS."}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-tight"
              stagger={0.08}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveId("all")}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                activeId === "all"
                  ? "text-white"
                  : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-primary/40 hover:text-white"
              )}
            >
              {activeId === "all" && (
                <motion.span
                  layoutId="productTabPill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-red shadow-glow"
                />
              )}
              <span className="relative z-10">All Products</span>
            </button>

            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  activeId === cat.id
                    ? "text-white"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-primary/40 hover:text-white"
                )}
              >
                {activeId === cat.id && (
                  <motion.span
                    layoutId="productTabPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-red shadow-glow"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 flex flex-wrap justify-center gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease }}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <TiltCard className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0d0d10]/95 p-7 transition-colors duration-300 hover:border-primary/50">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          {cat.items.length} Solutions
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-xl font-bold text-white">
                        {cat.label}
                      </h3>

                      <ul className="mt-5 space-y-2.5">
                        {cat.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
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
 * 4. OUR PLATFORMS & VENTURES
 * ------------------------------------------------------------- */
const VENTURES = [
  {
    num: "01",
    icon: Layers,
    title: "Digital Media Platforms",
    desc: "Content ecosystems and modern publishing platforms built for reach and audience engagement.",
  },
  {
    num: "02",
    icon: Globe2,
    title: "Online Business Platforms",
    desc: "Scalable web-based commerce and service marketplaces engineered for long-term growth.",
  },
  {
    num: "03",
    icon: Cpu,
    title: "Technology-Driven Business Initiatives",
    desc: "Operational ventures combining automation, software, and domain execution.",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Emerging Digital Ventures",
    desc: "New product ideas incubated and launched under the VND Media Group ecosystem.",
  },
];

export function AboutVentures() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-[#08080a] border-t border-white/10">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <Eyebrow>Our Platforms & Ventures</Eyebrow>
          <SplitText
            as="h2"
            text={"BUILDING LONG-TERM\nDIGITAL VENTURES."}
            className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-tight"
            stagger={0.08}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VENTURES.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.title} delay={i * 0.08}>
                <TiltCard className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0d10] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-zinc-500">{v.num}</span>
                    </div>
                    <h3 className="mt-6 font-display text-lg font-bold text-white leading-snug">
                      {v.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                      {v.desc}
                    </p>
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
 * 5. VISION, MISSION & BUILDING WHAT'S NEXT
 * ------------------------------------------------------------- */
export function VisionMissionSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-surface border-t border-white/10">
      <div className="pointer-events-none absolute right-0 bottom-0 h-[500px] w-[500px] ambient-red opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease }}
            className="h-full"
          >
            <TiltCard className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_18px_40px_-14px_rgba(255,26,26,0.28)]">
              <div className="relative flex items-center gap-3 text-primary">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-active:scale-110 group-active:bg-primary group-active:text-white">
                  <Eye className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em]">
                  Our Vision
                </span>
              </div>
              <p className="relative mt-5 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                To build a diversified ecosystem of services, products, platforms and businesses that shapes the future of media, technology and digital innovation.
              </p>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="h-full"
          >
            <TiltCard className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_18px_40px_-14px_rgba(255,26,26,0.28)]">
              <div className="relative flex items-center gap-3 text-primary">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-active:scale-110 group-active:bg-primary group-active:text-white">
                  <Target className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em]">
                  Our Mission
                </span>
              </div>
              <p className="relative mt-5 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                To empower businesses with innovative services, accessible technology and scalable digital solutions while transforming ideas into valuable business opportunities.
              </p>
            </TiltCard>
          </motion.div>
        </div>

        <Reveal delay={0.18} className="mt-8">
          <TiltCard className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0e] p-8 sm:p-12 transition-all duration-300 hover:border-primary/45 hover:shadow-[0_18px_40px_-14px_rgba(255,26,26,0.22)]">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span>Building What's Next</span>
                </div>
                <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                  We believe every challenge creates an opportunity for innovation. Through our services, products and ventures, we continuously work towards creating solutions that make businesses smarter, stronger and more efficient.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                  VND Tech
                </div>
                <div className="mt-1 text-sm text-zinc-400">
                  A Venture of VND Media Group.
                </div>
                <div className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Services First. Innovation Always.
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
