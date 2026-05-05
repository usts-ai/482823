import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/cn";

export function InlineIcon({ name }: { name: "spark" | "bolt" | "shield" | "arrow" | "play" }) {
  const common = "inline-block";
  if (name === "spark") {
    return (
      <svg className={common} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l1.6 6.1L20 12l-6.4 3.9L12 22l-1.6-6.1L4 12l6.4-3.9L12 2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "bolt") {
    return (
      <svg className={common} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L3 14h8l-1 8 11-14h-8l0-6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg className={common} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l8 4v6c0 6-3.5 9.8-8 10-4.5-.2-8-4-8-10V6l8-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9.5 12l1.8 1.8L15 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "play") {
    return (
      <svg className={common} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 7l10 5-10 5V7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className={common} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NoiseLayer() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-soft-light"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.45'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

export function GradientOrb({ className }: { className: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute -z-10 rounded-full blur-3xl",
        "bg-[radial-gradient(circle_at_30%_30%,rgba(255,111,0,.55),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(230,0,35,.50),transparent_55%),radial-gradient(circle_at_50%_50%,rgba(76,175,80,.35),transparent_60%)]",
        className
      )}
    />
  );
}

export function SectionHeading({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-wide text-white/80">
        <span className="text-[#FF6F00]">
          <InlineIcon name="spark" />
        </span>
        <span>{kicker}</span>
      </div>
      <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
      <p className="mt-4 text-pretty text-sm leading-relaxed text-white/70 sm:text-base">{subtitle}</p>
    </div>
  );
}

export function GlassCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_60px_-30px_rgba(0,0,0,0.9)]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(255,111,0,0.12),transparent_50%),radial-gradient(circle_at_80%_85%,rgba(76,175,80,0.10),transparent_55%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function MagneticButton({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [xy, setXy] = useState({ x: 0, y: 0 });
  const shouldReduce = useReducedMotion();

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={(e) => {
        if (shouldReduce) return;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.18;
        setXy({ x, y });
      }}
      onMouseLeave={() => setXy({ x: 0, y: 0 })}
      animate={shouldReduce ? { x: 0, y: 0 } : xy}
      transition={{ type: "spring", stiffness: 280, damping: 18, mass: 0.2 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold",
        "bg-white text-zinc-950 shadow-[0_10px_35px_-12px_rgba(255,255,255,0.55)]",
        "active:scale-[0.98]",
        className
      )}
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70" />
      {children}
    </motion.button>
  );
}

