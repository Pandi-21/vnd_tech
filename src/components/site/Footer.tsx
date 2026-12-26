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
            <p className="mt-5 max-w-xs text-sm text-muted-foreground">Web platforms, mobile apps, and custom software engineered from Palani, Tamil Nadu.</p>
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
        <div className="mt-14 select-none text-center font-display text-[14vw] font-extrabold leading-[0.85] tracking-tight text-outline opacity-35 md:text-[11vw]" aria-hidden>
          VND TECH
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t py-6 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} VND Tech. All rights reserved.</span>
          <span className="font-mono text-[11px] text-zinc-500">Palani, Tamil Nadu · India</span>
        </div>
      </div>
    </footer>
  );
}
