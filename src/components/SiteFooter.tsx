import React from "react";
import { GradientOrb, InlineIcon, MagneticButton, NoiseLayer } from "./ui";

export function SiteFooter() {
  const links = [
    { label: "Mentions légales", href: "#top" },
    { label: "Confidentialité", href: "#top" },
    { label: "Contact", href: "#top" },
  ];

  const socials = [
    { label: "Instagram", href: "#top" },
    { label: "TikTok", href: "#top" },
    { label: "LinkedIn", href: "#top" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      <GradientOrb className="-top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 opacity-60 sm:h-[700px] sm:w-[700px]" />
      <NoiseLayer />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                <InlineIcon name="bolt" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-white">
                  Atelier <span className="text-[#FF6F00]">Flux</span>
                </div>
                <div className="text-xs font-semibold text-white/60">E-commerce • Personnalisation textile</div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Démo visuelle: un site moderne, animé et responsive. Tout est mocké, tout est fluide, tout est pensé pour donner envie.
            </p>
            <div className="mt-5 grid max-w-sm grid-cols-2 gap-3">
              {[
                { l: "Support", v: "Réponse rapide" },
                { l: "Qualité", v: "Finitions premium" },
                { l: "Délais", v: "Atelier agile" },
                { l: "Suivi", v: "Étapes claires" },
              ].map((x) => (
                <div key={x.l} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <div className="text-xs font-semibold text-white/60">{x.l}</div>
                  <div className="mt-1 text-sm font-semibold text-white">{x.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <div className="text-sm font-semibold text-white">Liens</div>
                <div className="mt-3 grid gap-2">
                  {links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      className="group inline-flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white/80 hover:bg-white/[0.06] hover:text-white"
                    >
                      <span>{l.label}</span>
                      <span className="text-white/60 transition-transform duration-300 group-hover:translate-x-0.5">
                        <InlineIcon name="arrow" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Réseaux</div>
                <div className="mt-3 grid gap-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="group inline-flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white/80 hover:bg-white/[0.06] hover:text-white"
                    >
                      <span>{s.label}</span>
                      <span className="text-white/60 transition-transform duration-300 group-hover:translate-x-0.5">
                        <InlineIcon name="arrow" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">Prêt à personnaliser</div>
                  <div className="mt-1 text-xs font-semibold text-white/60">Lancez le flow et laissez l’atelier faire le reste</div>
                </div>
                <MagneticButton
                  className="w-full sm:w-auto"
                  onClick={() => document.getElementById("personnalisation")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                >
                  <span>Démarrer</span>
                  <span className="text-zinc-950/70">
                    <InlineIcon name="arrow" />
                  </span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs font-semibold text-white/55">© {new Date().getFullYear()} Atelier Flux • Démo frontend</div>
          <div className="text-xs font-semibold text-white/55">Mentions légales • Réseaux • Contact</div>
        </div>
      </div>
    </footer>
  );
}

