import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/cn";
import { easeOutQuint } from "../lib/motion";
import { InlineIcon } from "./ui";

export type NavItem = { label: string; href: string };

export function SiteHeader({ activeId, nav }: { activeId: string; nav: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const shouldReduce = useReducedMotion();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-50">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.72),rgba(0,0,0,0))]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="pointer-events-auto mt-3 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl">
            <div className="flex items-center justify-between px-4 py-3 sm:px-5">
              <a href="#top" className="group inline-flex items-center gap-2">
                <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <span className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(255,111,0,0.30),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(230,0,35,0.28),transparent_60%)] opacity-80" />
                  <span className="relative text-white">
                    <InlineIcon name="bolt" />
                  </span>
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-semibold tracking-tight text-white">
                    Atelier <span className="text-[#FF6F00]">Flux</span>
                  </div>
                  <div className="text-[11px] font-medium text-white/60">Personnalisation textile</div>
                </div>
              </a>

              <nav className="hidden items-center gap-1 md:flex">
                {nav.map((item) => {
                  const id = item.href.replace("#", "");
                  const isActive = activeId === id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group relative rounded-full px-4 py-2 text-sm font-medium transition",
                        "text-white/75 hover:text-white",
                        isActive && "text-white"
                      )}
                    >
                      <span className="relative z-10">{item.label}</span>
                      <span
                        className={cn(
                          "absolute inset-0 rounded-full border border-white/10 bg-white/[0.03] opacity-0 transition-opacity",
                          isActive && "opacity-100"
                        )}
                      />
                      <span
                        className={cn(
                          "absolute -bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] transition-all duration-300",
                          isActive ? "w-8" : "group-hover:w-6"
                        )}
                      />
                    </a>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href="#personnalisation"
                  className="hidden rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white hover:bg-white/[0.06] md:inline-flex"
                >
                  Démarrer un design
                </a>
                <button
                  type="button"
                  aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white md:hidden"
                  onClick={() => setOpen((v) => !v)}
                >
                  <span className="sr-only">Menu</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduce ? 0 : 0.2 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 16, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.98 }}
              transition={{ duration: shouldReduce ? 0 : 0.22, ease: easeOutQuint }}
              className="mx-auto mt-20 w-[92%] max-w-md rounded-3xl border border-white/10 bg-zinc-950/90 p-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-2 py-2">
                <div className="text-sm font-semibold text-white">Navigation</div>
                <button
                  type="button"
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-white"
                  onClick={() => setOpen(false)}
                >
                  Fermer
                </button>
              </div>
              <div className="mt-1 grid gap-2">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white"
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="text-white/70">
                      <InlineIcon name="arrow" />
                    </span>
                  </a>
                ))}
                <a
                  href="#personnalisation"
                  onClick={() => setOpen(false)}
                  className="mt-1 rounded-2xl bg-white px-4 py-3 text-center text-sm font-extrabold text-zinc-950"
                >
                  Démarrer un design
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

