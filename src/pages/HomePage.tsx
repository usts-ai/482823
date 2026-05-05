import React, { useMemo, useRef, useState } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { easeOutQuint } from "../lib/motion";
import { cn } from "../lib/cn";
import { SiteHeader, type NavItem } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { GlassCard, GradientOrb, InlineIcon, MagneticButton, NoiseLayer, SectionHeading } from "../components/ui";

const nav: NavItem[] = [
  { label: "Collections", href: "#collections" },
  { label: "Personnalisation", href: "#personnalisation" },
  { label: "Atelier", href: "#atelier" },
  { label: "Avis", href: "#avis" },
];

const images = {
  fabric: "https://images.unsplash.com/photo-1650406268594-c5d310f6fbce?auto=format&fit=crop&w=2200&q=80",
  rack: "https://images.unsplash.com/photo-1685883785814-42d0b197ae64?auto=format&fit=crop&w=2200&q=80",
  screen: "https://images.unsplash.com/photo-1456456496250-d5e7c0a9b44d?auto=format&fit=crop&w=2200&q=80",
  tee: "https://images.unsplash.com/photo-1722310752951-4d459d28c678?auto=format&fit=crop&w=2200&q=80",
};

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  React.useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { root: null, threshold: [0.2, 0.35, 0.5, 0.65, 0.8], rootMargin: "-20% 0px -55% 0px" }
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  return active;
}

function Hero() {
  const shouldReduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, shouldReduce ? 0 : 90]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, shouldReduce ? 0 : -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden pt-24 sm:pt-28">
      <GradientOrb className="-top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 opacity-80 sm:h-[680px] sm:w-[680px]" />
      <div className="absolute inset-0 -z-10">
        <motion.div style={{ y: y2, opacity }} className="absolute inset-0">
          <div className="absolute inset-0 bg-zinc-950" />
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: `url(${images.fabric})`, backgroundSize: "cover", backgroundPosition: "center" }} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,111,0,0.35),transparent_45%),radial-gradient(circle_at_70%_60%,rgba(230,0,35,0.28),transparent_55%),linear-gradient(to_bottom,rgba(0,0,0,0.35),rgba(0,0,0,0.92))]" />
          <NoiseLayer />
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduce ? 0 : 0.7, ease: easeOutQuint }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white/80"
            >
              <span className="text-[#4CAF50]">
                <InlineIcon name="shield" />
              </span>
              <span>Maquettes premium, production maîtrisée, rendu waouh</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduce ? 0 : 0.08, duration: shouldReduce ? 0 : 0.8, ease: easeOutQuint }}
              className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Personnalisez des textiles qui font tourner les têtes.
              <span className="block bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] bg-clip-text text-transparent">En quelques secondes.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduce ? 0 : 0.14, duration: shouldReduce ? 0 : 0.75, ease: easeOutQuint }}
              className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-white/75 sm:text-base"
            >
              Pour entreprises, associations et événements. Choisissez un produit, testez vos couleurs, visualisez le placement, puis laissez l’atelier transformer votre idée en pièce nette, durable et prête à porter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduce ? 0 : 0.22, duration: shouldReduce ? 0 : 0.65, ease: easeOutQuint }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <MagneticButton onClick={() => document.getElementById("personnalisation")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                <span>Tester le personnaliseur</span>
                <span className="text-zinc-950/70">
                  <InlineIcon name="arrow" />
                </span>
              </MagneticButton>

              <a
                href="#atelier"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.06]"
              >
                <span className="text-white/80">
                  <InlineIcon name="play" />
                </span>
                <span>Voir le flux atelier</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduce ? 0 : 0.32, duration: shouldReduce ? 0 : 0.65, ease: easeOutQuint }}
              className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {[
                { k: "Délais", v: "Express atelier" },
                { k: "Rendu", v: "Aperçu instantané" },
                { k: "Qualité", v: "Encres durables" },
                { k: "Support", v: "Conseil pro" },
              ].map((item) => (
                <div key={item.k} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                  <div className="text-xs font-semibold text-white/60">{item.k}</div>
                  <div className="mt-1 text-sm font-semibold text-white">{item.v}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <motion.div style={{ y: y1 }} className="relative mx-auto max-w-xl">
              <GlassCard className="p-4 sm:p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,111,0,0.22),transparent_50%),radial-gradient(circle_at_80%_75%,rgba(0,201,255,0.18),transparent_55%)]" />
                    <img src={images.rack} alt="Collections textiles" className="h-52 w-full object-cover opacity-80 sm:h-64" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.75),transparent_45%)]" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-xs font-semibold text-white/75">Nouveautés</div>
                      <div className="text-base font-semibold text-white">Streetwear, sport, événementiel</div>
                    </div>
                  </div>
                  <div className="relative overflow-hidden rounded-2xl border border-white/10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(146,254,157,0.20),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(230,0,35,0.18),transparent_55%)]" />
                    <img src={images.screen} alt="Atelier de sérigraphie" className="h-52 w-full object-cover opacity-80 sm:h-64" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.78),transparent_40%)]" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-xs font-semibold text-white/75">Atelier</div>
                      <div className="text-base font-semibold text-white">Sérigraphie, broderie, DTF</div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: "Minimum", value: "Dès 10 pièces" },
                    { label: "Finitions", value: "Étiquettes, packing" },
                    { label: "Marques", value: "Pro & premium" },
                  ].map((x) => (
                    <div key={x.label} className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3">
                      <div className="text-xs font-semibold text-white/60">{x.label}</div>
                      <div className="mt-1 text-sm font-semibold text-white">{x.value}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: shouldReduce ? 0 : 0.45, duration: shouldReduce ? 0 : 0.7, ease: easeOutQuint }}
                className="absolute -bottom-6 left-4 right-4 sm:left-10 sm:right-10"
              >
                <div className="rounded-2xl border border-white/10 bg-zinc-950/70 px-4 py-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-white/60">Commande en cours</div>
                      <div className="mt-0.5 text-sm font-semibold text-white">Festival • 120 hoodies • Broderie</div>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/75">
                      En production
                    </div>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: "18%" }}
                      animate={{ width: "72%" }}
                      transition={{ duration: shouldReduce ? 0 : 1.4, ease: easeOutQuint }}
                      className="h-full rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]"
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] font-medium text-white/55">
                    <span>Validation</span>
                    <span>Impression</span>
                    <span>Contrôle</span>
                    <span>Expédition</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-16 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)]" />
    </section>
  );
}

function Collections() {
  const shouldReduce = useReducedMotion();
  const items = useMemo(
    () => [
      { name: "T-shirts premium", tag: "Populaire", accent: "#E60023", points: ["Coton peigné", "Coupe moderne", "Impression nette"] },
      { name: "Hoodies & sweats", tag: "Waouh", accent: "#FF6F00", points: ["Broderie 3D", "Patch tissé", "Finitions lourdes"] },
      { name: "Casquettes & sacs", tag: "Corporate", accent: "#4CAF50", points: ["Logo discret", "Couleurs Pantone", "Packaging"] },
      { name: "Événementiel", tag: "Rapide", accent: "#00C9FF", points: ["Kits équipe", "Numérotation", "Délais express"] },
    ],
    []
  );

  return (
    <section id="collections" className="relative overflow-hidden py-16 sm:py-20">
      <GradientOrb className="-top-32 right-[-120px] h-[420px] w-[420px] opacity-70 sm:h-[560px] sm:w-[560px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker="Collections prêtes à personnaliser"
          title="Des bases solides. Des finitions qui claquent."
          subtitle="Choisissez une catégorie, puis jouez avec vos couleurs, vos placements et votre style. Ici, tout est pensé pour une expérience e-commerce rapide, tactile et élégante."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: shouldReduce ? 0 : 0.6, ease: easeOutQuint, delay: shouldReduce ? 0 : idx * 0.06 }}
            >
              <GlassCard className="h-full p-5">
                <div className="flex items-center justify-between">
                  <div className="text-base font-semibold text-white">{item.name}</div>
                  <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/70">{item.tag}</div>
                </div>
                <div className="mt-4 h-px w-full bg-white/10" />
                <ul className="mt-4 grid gap-2">
                  {item.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-white/75">
                      <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.accent }} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <a
                    href="#personnalisation"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white hover:bg-white/[0.06]"
                  >
                    <span>Personnaliser</span>
                    <span className="text-white/70 transition-transform duration-300 group-hover:translate-x-0.5">
                      <InlineIcon name="arrow" />
                    </span>
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

type ProductKind = "T-shirt" | "Hoodie" | "Totebag" | "Casquette";
type Placement = "Poitrine" | "Dos" | "Manche";

const productMeta: Record<ProductKind, { base: string; price: string; note: string }> = {
  "T-shirt": { base: "Coton premium", price: "À partir de 12€", note: "Idéal pour équipes et events" },
  Hoodie: { base: "Molleton épais", price: "À partir de 29€", note: "Parfait pour merch et streetwear" },
  Totebag: { base: "Coton robuste", price: "À partir de 9€", note: "Un classique ultra visible" },
  Casquette: { base: "Twill structuré", price: "À partir de 14€", note: "Logo subtil, rendu pro" },
};

const palette = [
  { name: "Noir", value: "#0A0A0B" },
  { name: "Blanc", value: "#F8FAFC" },
  { name: "Rouge", value: "#E60023" },
  { name: "Orange", value: "#FF6F00" },
  { name: "Vert", value: "#4CAF50" },
  { name: "Rose", value: "#FFC0CB" },
  { name: "Cyan", value: "#00C9FF" },
  { name: "Violet", value: "#9C27B0" },
];

function Customizer() {
  const shouldReduce = useReducedMotion();
  const [product, setProduct] = useState<ProductKind>("Hoodie");
  const [color, setColor] = useState(palette[0]!.value);
  const [placement, setPlacement] = useState<Placement>("Poitrine");
  const [finish, setFinish] = useState<"Sérigraphie" | "Broderie" | "DTF">("Broderie");
  const [intensity, setIntensity] = useState<"Soft" | "Éclat" | "Néon">("Éclat");

  const meta = productMeta[product];
  const shine = intensity === "Soft" ? 0.28 : intensity === "Éclat" ? 0.42 : 0.6;
  const badge = finish === "Broderie" ? "#92FE9D" : finish === "DTF" ? "#00C9FF" : "#FF6F00";

  return (
    <section id="personnalisation" className="relative overflow-hidden py-16 sm:py-20">
      <GradientOrb className="-bottom-44 left-[-160px] h-[520px] w-[520px] opacity-75 sm:h-[680px] sm:w-[680px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker="Personnaliseur instantané"
          title="Votre design, votre vibe."
          subtitle="Tout est mocké et visuel: sélectionnez un produit, une couleur, un placement et une finition. L’interface réagit avec des micro-interactions et un rendu premium."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduce ? 0 : 0.65, ease: easeOutQuint }}
            className="lg:col-span-7"
          >
            <GlassCard className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">{product}</div>
                  <div className="mt-0.5 text-xs font-semibold text-white/60">
                    {meta.base} • <span className="text-white/80">{meta.price}</span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-white/75">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: badge }} />
                  <span>{finish}</span>
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-5">
                <div className="md:col-span-3">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                    <div className="absolute inset-0 opacity-50" style={{ backgroundImage: `url(${images.tee})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.10),transparent_45%),linear-gradient(to_bottom,rgba(0,0,0,0.25),rgba(0,0,0,0.88))]" />
                    <NoiseLayer />

                    <motion.div
                      initial={false}
                      animate={{ rotateX: shouldReduce ? 0 : 6, rotateY: shouldReduce ? 0 : -10 }}
                      transition={{ type: "spring", stiffness: 120, damping: 16, mass: 0.6 }}
                      className="relative p-4 sm:p-6"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <motion.div
                        drag={shouldReduce ? false : "x"}
                        dragConstraints={{ left: -20, right: 20 }}
                        dragElastic={0.18}
                        whileHover={shouldReduce ? undefined : { scale: 1.01 }}
                        className="relative mx-auto aspect-[4/5] w-full max-w-[420px]"
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <div className="absolute inset-0 rounded-3xl bg-[linear-gradient(145deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02))] p-[1px]">
                          <div className="relative h-full w-full overflow-hidden rounded-3xl bg-zinc-950">
                            <div
                              className="absolute inset-0 opacity-90"
                              style={{
                                background:
                                  "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08), transparent 55%), radial-gradient(circle at 70% 75%, rgba(0,201,255,0.12), transparent 60%)",
                              }}
                            />
                            <div className="absolute inset-0">
                              <motion.div
                                key={color}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: shouldReduce ? 0 : 0.35, ease: easeOutQuint }}
                                className="absolute left-1/2 top-1/2 h-[88%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-[38px] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.85)]"
                                style={{
                                  background:
                                    product === "Casquette"
                                      ? `radial-gradient(circle at 50% 30%, rgba(255,255,255,0.18), transparent 55%), linear-gradient(165deg, ${color}, rgba(0,0,0,0.55))`
                                      : `radial-gradient(circle at 45% 25%, rgba(255,255,255,0.14), transparent 55%), linear-gradient(165deg, ${color}, rgba(0,0,0,0.62))`,
                                }}
                              />
                            </div>

                            <motion.div
                              key={`${product}-${placement}-${finish}-${intensity}`}
                              initial={{ opacity: 0, y: 10, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ duration: shouldReduce ? 0 : 0.45, ease: easeOutQuint }}
                              className={cn(
                                "absolute left-1/2 flex w-[70%] -translate-x-1/2 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-3 py-3 text-center",
                                placement === "Poitrine" && "top-[24%]",
                                placement === "Dos" && "top-[58%]",
                                placement === "Manche" && "top-[38%] w-[48%]"
                              )}
                              style={{
                                boxShadow: `0 24px 60px -35px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.04), 0 0 40px rgba(255,111,0,${shine})`,
                              }}
                            >
                              <div className="flex flex-col items-center gap-1">
                                <div className="text-[11px] font-semibold tracking-wide text-white/70">{finish}</div>
                                <div className="text-sm font-extrabold tracking-tight text-white">ATELIER FLUX</div>
                                <div className="text-[11px] font-semibold text-white/70">{placement}</div>
                              </div>
                            </motion.div>

                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                              <div className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] font-semibold text-white/70">
                                Glissez pour l’effet
                              </div>
                              <div className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] font-semibold text-white/70">
                                Intensité: <span className="text-white">{intensity}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="grid gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="text-xs font-semibold text-white/60">Produit</div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {(Object.keys(productMeta) as ProductKind[]).map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setProduct(p)}
                            className={cn(
                              "rounded-xl border px-3 py-2 text-left text-sm font-semibold transition",
                              p === product ? "border-white/25 bg-white/[0.06] text-white" : "border-white/10 bg-white/[0.02] text-white/70 hover:bg-white/[0.04]"
                            )}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                      <div className="mt-3 text-xs font-semibold text-white/60">{meta.note}</div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="text-xs font-semibold text-white/60">Couleur</div>
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {palette.map((c) => (
                          <button
                            key={c.value}
                            type="button"
                            aria-label={c.name}
                            onClick={() => setColor(c.value)}
                            className={cn(
                              "relative h-10 w-10 rounded-2xl border transition",
                              color === c.value ? "border-white/40" : "border-white/10 hover:border-white/25"
                            )}
                            style={{ backgroundColor: c.value }}
                          >
                            {color === c.value && (
                              <span className="absolute inset-0 rounded-2xl ring-2 ring-[#92FE9D]/70 ring-offset-2 ring-offset-zinc-950" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="text-xs font-semibold text-white/60">Placement</div>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(["Poitrine", "Dos", "Manche"] as Placement[]).map((pl) => (
                          <button
                            key={pl}
                            type="button"
                            onClick={() => setPlacement(pl)}
                            className={cn(
                              "rounded-xl border px-3 py-2 text-sm font-semibold transition",
                              placement === pl ? "border-white/25 bg-white/[0.06] text-white" : "border-white/10 bg-white/[0.02] text-white/70 hover:bg-white/[0.04]"
                            )}
                          >
                            {pl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="text-xs font-semibold text-white/60">Finition</div>
                      <div className="mt-2 grid gap-2">
                        {(["Sérigraphie", "Broderie", "DTF"] as const).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setFinish(f)}
                            className={cn(
                              "flex items-center justify-between rounded-xl border px-3 py-2 text-sm font-semibold transition",
                              finish === f ? "border-white/25 bg-white/[0.06] text-white" : "border-white/10 bg-white/[0.02] text-white/70 hover:bg-white/[0.04]"
                            )}
                          >
                            <span>{f}</span>
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: f === "Broderie" ? "#92FE9D" : f === "DTF" ? "#00C9FF" : "#FF6F00" }} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="text-xs font-semibold text-white/60">Intensité</div>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(["Soft", "Éclat", "Néon"] as const).map((i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setIntensity(i)}
                            className={cn(
                              "rounded-xl border px-3 py-2 text-sm font-semibold transition",
                              intensity === i ? "border-white/25 bg-white/[0.06] text-white" : "border-white/10 bg-white/[0.02] text-white/70 hover:bg-white/[0.04]"
                            )}
                          >
                            {i}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduce ? 0 : 0.65, ease: easeOutQuint, delay: shouldReduce ? 0 : 0.06 }}
            className="lg:col-span-5"
          >
            <div className="grid gap-4">
              <GlassCard className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">Résumé visuel</div>
                    <div className="mt-1 text-xs font-semibold text-white/60">Un aperçu net de votre choix, prêt pour l’atelier</div>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/70">
                    Mock
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    { label: "Produit", value: product },
                    { label: "Couleur", value: palette.find((p) => p.value === color)?.name ?? "Custom" },
                    { label: "Placement", value: placement },
                    { label: "Finition", value: finish },
                  ].map((x) => (
                    <div key={x.label} className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3">
                      <div className="text-xs font-semibold text-white/60">{x.label}</div>
                      <div className="mt-1 text-sm font-semibold text-white">{x.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-white">Qualité perçue</div>
                    <div className="text-xs font-semibold text-white/60">Rendu atelier</div>
                  </div>
                  <div className="mt-3 grid gap-2">
                    {[
                      { label: "Contraste", w: intensity === "Soft" ? 62 : intensity === "Éclat" ? 78 : 92, c: "#00C9FF" },
                      { label: "Détail", w: finish === "Broderie" ? 88 : finish === "DTF" ? 80 : 74, c: "#92FE9D" },
                      { label: "Impact", w: finish === "Sérigraphie" ? 84 : finish === "DTF" ? 86 : 82, c: "#FF6F00" },
                    ].map((b) => (
                      <div key={b.label} className="grid grid-cols-[92px_1fr] items-center gap-3">
                        <div className="text-xs font-semibold text-white/65">{b.label}</div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={false}
                            animate={{ width: `${b.w}%` }}
                            transition={{ duration: shouldReduce ? 0 : 0.65, ease: easeOutQuint }}
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg, ${b.c}, rgba(255,255,255,0.15))` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <a
                    href="#atelier"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-extrabold text-zinc-950"
                  >
                    <span>Envoyer en production (mock)</span>
                    <span className="text-zinc-950/70 transition-transform duration-300 group-hover:translate-x-0.5">
                      <InlineIcon name="arrow" />
                    </span>
                  </a>
                </div>
              </GlassCard>

              <GlassCard className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold text-white">Pack entreprise</div>
                  <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/70">Recommandé</div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Branding cohérent: t-shirts, hoodies, casquettes, totebags. Un seul style, décliné sur toute votre équipe.
                </p>
                <div className="mt-4 grid gap-2">
                  {[
                    { t: "Logo + slogan", d: "Placement poitrine + dos" },
                    { t: "Couleurs Pantone", d: "Rendu fidèle et constant" },
                    { t: "Suivi atelier", d: "Étapes claires jusqu’à l’expédition" },
                  ].map((x) => (
                    <div key={x.t} className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3">
                      <div className="text-sm font-semibold text-white">{x.t}</div>
                      <div className="mt-0.5 text-xs font-semibold text-white/60">{x.d}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Atelier() {
  const shouldReduce = useReducedMotion();
  const steps = [
    { title: "Réception", desc: "Vos choix sont validés (mock), puis le lot est préparé.", c: "#00C9FF" },
    { title: "Pré-presse", desc: "Calage, tests, densité d’encre, placement au millimètre.", c: "#FF6F00" },
    { title: "Production", desc: "Sérigraphie, broderie ou DTF: la matière prend vie.", c: "#E60023" },
    { title: "Contrôle", desc: "Vérification qualité, finitions, pliage et packing.", c: "#92FE9D" },
    { title: "Expédition", desc: "Étiquetage, suivi et départ. Livraison propre et nette.", c: "#FFC0CB" },
  ];

  const orders = [
    { name: "Association", what: "80 t-shirts • Sérigraphie", status: "Contrôle", pct: 84, accent: "#FF6F00" },
    { name: "Startup", what: "35 hoodies • Broderie", status: "Production", pct: 62, accent: "#92FE9D" },
    { name: "Événement", what: "140 totebags • DTF", status: "Pré-presse", pct: 38, accent: "#00C9FF" },
  ];

  return (
    <section id="atelier" className="relative overflow-hidden py-16 sm:py-20">
      <div className="absolute inset-0 -z-10 opacity-35" style={{ backgroundImage: `url(${images.screen})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.88),rgba(0,0,0,0.92))]" />
      <NoiseLayer />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker="Flux de production"
          title="Un atelier lisible, une progression rassurante."
          subtitle="Un suivi visuel type dashboard, mais intégré dans la homepage pour garder le rythme. Les cartes bougent, les indicateurs respirent, le tout reste simple et démonstratif."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduce ? 0 : 0.65, ease: easeOutQuint }}
            className="lg:col-span-7"
          >
            <GlassCard className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">Timeline atelier</div>
                  <div className="mt-1 text-xs font-semibold text-white/60">Chaque étape est pensée pour réduire le stress et augmenter la confiance</div>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/70">
                  Suivi interne
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {steps.map((s, i) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: shouldReduce ? 0 : 0.55, ease: easeOutQuint, delay: shouldReduce ? 0 : i * 0.04 }}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(circle at 15% 20%, ${s.c}33, transparent 52%), radial-gradient(circle at 90% 80%, ${s.c}22, transparent 55%)` }} />
                    <div className="relative flex items-start gap-3">
                      <div className="mt-1 h-3 w-3 rounded-full" style={{ backgroundColor: s.c }} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-sm font-semibold text-white">{s.title}</div>
                          <div className="text-[11px] font-semibold text-white/55">Étape {i + 1}/5</div>
                        </div>
                        <div className="mt-1 text-sm leading-relaxed text-white/70">{s.desc}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduce ? 0 : 0.65, ease: easeOutQuint, delay: shouldReduce ? 0 : 0.06 }}
            className="lg:col-span-5"
          >
            <div className="grid gap-4">
              <GlassCard className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">Pulse atelier</div>
                    <div className="mt-1 text-xs font-semibold text-white/60">Indicateurs dynamiques, lisibles sur mobile</div>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/70">
                    Temps réel (mock)
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    { label: "En cours", value: "6 lots", accent: "#92FE9D" },
                    { label: "En attente", value: "3 validations", accent: "#00C9FF" },
                    { label: "Contrôle", value: "2 lots", accent: "#FF6F00" },
                    { label: "Expédition", value: "Aujourd’hui", accent: "#FFC0CB" },
                  ].map((k) => (
                    <div key={k.label} className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-semibold text-white/60">{k.label}</div>
                        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: k.accent }} />
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white">{k.value}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold text-white">Commandes internes</div>
                  <div className="text-xs font-semibold text-white/60">Priorités</div>
                </div>
                <div className="mt-4 grid gap-3">
                  {orders.map((o) => (
                    <div key={o.name} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold text-white">{o.name}</div>
                          <div className="mt-0.5 text-xs font-semibold text-white/60">{o.what}</div>
                        </div>
                        <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/75">{o.status}</div>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={false}
                          animate={{ width: `${o.pct}%` }}
                          transition={{ duration: shouldReduce ? 0 : 0.75, ease: easeOutQuint }}
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, ${o.accent}, rgba(255,255,255,0.15))` }}
                        />
                      </div>
                      <div className="mt-2 flex justify-between text-[11px] font-medium text-white/55">
                        <span>0%</span>
                        <span>50%</span>
                        <span>100%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Avis() {
  const shouldReduce = useReducedMotion();
  const reviews = [
    {
      name: "Camille, association",
      quote: "Le rendu a dépassé nos attentes. L’aperçu est rassurant, et l’atelier a livré un résultat ultra propre.",
      score: 5,
      accent: "#92FE9D",
    },
    {
      name: "Mehdi, entreprise",
      quote: "Qualité perçue premium, placement impeccable. On a pu valider rapidement et suivre l’avancement sans friction.",
      score: 5,
      accent: "#00C9FF",
    },
    {
      name: "Léa, événementiel",
      quote: "Délais tenus, finitions nettes, et une expérience qui donne envie de commander. Gros effet waouh.",
      score: 5,
      accent: "#FF6F00",
    },
  ];

  return (
    <section id="avis" className="relative overflow-hidden py-16 sm:py-20">
      <GradientOrb className="-top-28 left-[-140px] h-[460px] w-[460px] opacity-75 sm:h-[620px] sm:w-[620px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker="Preuves sociales"
          title="On vise le waouh, on livre le waouh."
          subtitle="Des avis mockés, mais une intention claire: rassurer, donner du rythme, et mettre en scène une expérience d’achat premium."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: shouldReduce ? 0 : 0.6, ease: easeOutQuint, delay: shouldReduce ? 0 : i * 0.06 }}
              className="h-full"
            >
              <GlassCard className="h-full p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-white">{r.name}</div>
                  <div className="inline-flex items-center gap-1 text-sm font-semibold text-white/80" aria-label={`${r.score} sur 5`}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span key={idx} className="inline-block">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M12 2l2.7 6.3 6.8.6-5.1 4.4 1.5 6.6L12 16.9 6.1 20l1.5-6.6L2.5 8.9l6.8-.6L12 2z"
                            fill={idx < r.score ? r.accent : "rgba(255,255,255,0.18)"}
                          />
                        </svg>
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-white/70">“{r.quote}”</p>
                <div className="mt-6 h-px w-full bg-white/10" />
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs font-semibold text-white/60">Impact</div>
                  <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-white/75">
                    Recommande
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <GlassCard className="p-6 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white/80">
                  <span className="text-[#E60023]">
                    <InlineIcon name="spark" />
                  </span>
                  <span>Prêt à faire un drop qui se démarque</span>
                </div>
                <div className="mt-4 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Passez de l’idée au textile, sans perdre l’énergie en route.
                </div>
                <div className="mt-2 text-sm leading-relaxed text-white/70">
                  Un flow clair: design mocké, validation rapide, production suivie, livraison propre. Le tout pensé pour mobile et desktop.
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <MagneticButton onClick={() => document.getElementById("personnalisation")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="w-full">
                    <span>Créer un design</span>
                    <span className="text-zinc-950/70">
                      <InlineIcon name="arrow" />
                    </span>
                  </MagneticButton>
                  <a
                    href="#collections"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.06]"
                  >
                    Explorer les collections
                  </a>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const activeId = useActiveSection(["collections", "personnalisation", "atelier", "avis"]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-white">
        <SiteHeader activeId={activeId} nav={nav} />
        <main>
          <Hero />
          <Collections />
          <Customizer />
          <Atelier />
          <Avis />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

