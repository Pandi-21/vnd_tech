import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { NAV } from "./data";
import { Magnetic } from "./motion";
import { openProposalModal } from "./ProposalModal";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass border-b py-3" : "border-b border-transparent py-6",
        )}
      >
        <nav className="mx-auto flex w-full items-center justify-between px-6 md:px-10 lg:px-14">
          <Link to="/" aria-label="VND Tech home"><Logo /></Link>
          <ul className="hidden items-center gap-10 md:flex">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="group relative text-base font-semibold tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                  activeOptions={{ exact: true }}
                >
                  {n.label}
                  <span className={cn("absolute -bottom-2 left-0 h-[2px] w-full origin-left bg-primary transition-transform duration-500", path === n.to ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <Magnetic>
              <button
                type="button"
                onClick={openProposalModal}
                className="cursor-pointer rounded-full bg-gradient-red px-7 py-2.5 text-base font-bold text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                Let's Talk
              </button>
            </Magnetic>
          </div>
          <button className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            <span className={cn("h-px w-6 bg-foreground transition-transform", open && "translate-y-[3.5px] rotate-45")} />
            <span className={cn("h-px w-6 bg-foreground transition-transform", open && "-translate-y-[3.5px] -rotate-45")} />
          </button>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-background px-8 md:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 ambient-red" />
            {NAV.map((n, i) => (
              <motion.div key={n.to} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06 }}>
                <Link to={n.to} className="block py-2 font-display text-4xl sm:text-5xl font-bold" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
                  {n.label}
                </Link>
              </motion.div>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openProposalModal();
              }}
              className="mt-8 self-start cursor-pointer rounded-full bg-gradient-red px-8 py-3.5 font-semibold text-primary-foreground shadow-glow"
            >
              Let's Talk
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
