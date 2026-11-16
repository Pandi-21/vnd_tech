import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { CONTACT, NAV, SERVICES } from "./data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t bg-surface">
      <div className="pointer-events-none absolute -bottom-60 left-1/2 h-[500px] w-[900px] -translate-x-1/2 ambient-red opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 pt-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm text-muted-foreground">We build what's next — premium digital products engineered for the future.</p>
          </div>
          <div>
            <h4 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary">Navigate</h4>
            <ul className="space-y-3 text-sm">
              {NAV.map((n) => <li key={n.to}><Link to={n.to} className="text-muted-foreground transition-colors hover:text-foreground">{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {SERVICES.slice(0, 6).map((s) => <li key={s.n}>{s.title}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-foreground transition-colors">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="hover:text-foreground transition-colors">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  {CONTACT.address}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              {CONTACT.socials.map((s) => (
                <a key={s.label} href={s.href} className="rounded-full border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground">{s.label}</a>
              ))}
            </div>
          </div>
        </div>
        <motion.div
          className="mt-20 select-none text-center font-display text-[22vw] font-black leading-[0.8] tracking-tighter text-outline md:text-[18vw]"
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        >
          VND
        </motion.div>
        <div className="flex flex-col items-center justify-between gap-3 border-t py-6 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} VND Tech. All rights reserved.</span>
          {/* <span>Crafted for the future.</span> */}
        </div>
      </div>
    </footer>
  );
}
