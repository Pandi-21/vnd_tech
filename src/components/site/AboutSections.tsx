import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  MapPin,
  Globe2,
  ExternalLink,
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
import { CONTACT } from "./data";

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
          <Reveal delay={0.18}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm transition-colors duration-300 hover:border-primary/40">
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                VND Tech is an initiative of <span className="text-white font-semibold">VND Media Group</span>, delivering professional services, innovative technology solutions, digital products and business-driven ventures.
              </p>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                We empower businesses, entrepreneurs and organisations through a diverse range of services spanning Digital Marketing, Media & Advertising, Information Technology, Website Development, Software Development, AI Automation and Digital Solutions.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm transition-colors duration-300 hover:border-primary/40">
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Our approach combines creativity, technology and business understanding to solve real-world challenges, simplify operations and create new growth opportunities.
              </p>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Beyond services, we focus on developing innovative digital products, building scalable platforms and exploring emerging business opportunities that create long-term value.
              </p>
            </div>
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
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.05, ease }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0d0d10]/90 p-5 transition-colors duration-300 hover:border-primary/50 hover:bg-[#121217]"
            >
              <span className="font-mono text-xs font-medium text-primary/80 group-hover:text-primary transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm sm:text-[15px] font-semibold text-zinc-200 group-hover:text-white transition-colors leading-snug">
                {service}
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
          <Reveal delay={0.05}>
            <motion.div
              whileHover={{ y: -4 }}
              className="h-full rounded-3xl border border-white/10 bg-[#0d0d10] p-8 sm:p-10 transition-colors duration-300 hover:border-primary/50"
            >
              <div className="flex items-center gap-3 text-primary">
                <Eye className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em]">
                  Our Vision
                </span>
              </div>
              <p className="mt-5 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                To build a diversified ecosystem of services, products, platforms and businesses that shapes the future of media, technology and digital innovation.
              </p>
            </motion.div>
          </Reveal>

          <Reveal delay={0.12}>
            <motion.div
              whileHover={{ y: -4 }}
              className="h-full rounded-3xl border border-white/10 bg-[#0d0d10] p-8 sm:p-10 transition-colors duration-300 hover:border-primary/50"
            >
              <div className="flex items-center gap-3 text-primary">
                <Target className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em]">
                  Our Mission
                </span>
              </div>
              <p className="mt-5 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                To empower businesses with innovative services, accessible technology and scalable digital solutions while transforming ideas into valuable business opportunities.
              </p>
            </motion.div>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0e] p-8 sm:p-12">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
 * 6. STUDIO & GLOBAL PRESENCE
 * ------------------------------------------------------------- */
export function StudioLocation() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-[#08080a] border-t border-white/10">
      <div className="pointer-events-none absolute left-0 bottom-0 h-[450px] w-[450px] ambient-red opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-12 items-center">
          <div className="md:col-span-6">
            <Eyebrow>Our Studio & Footprint</Eyebrow>
            <SplitText
              as="h2"
              text={"ROOTED IN TAMIL NADU.\nDELIVERING WORLDWIDE."}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.02]"
              stagger={0.08}
            />
            <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Based in Palani, Tamil Nadu, we focus on clear communication and dependable engineering—delivering websites, software products, and automation systems for businesses across regions.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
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
                  <div className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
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
