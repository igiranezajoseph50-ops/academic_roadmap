import { Link } from "@tanstack/react-router";
import type { Phase } from "@/data/roadmap";
import { ChevronRight } from "lucide-react";

const accentMap = {
  pink: { text: "text-neon-pink", border: "border-neon-pink", shadow: "shadow-neon-pink" },
  cyan: { text: "text-neon-cyan", border: "border-neon-cyan", shadow: "shadow-neon-cyan" },
  purple: { text: "text-neon-purple", border: "border-neon-purple", shadow: "shadow-neon-purple" },
};

export function PhaseCard({ phase, index }: { phase: Phase; index: number }) {
  const a = accentMap[phase.accent];
  return (
    <Link
      to="/phase/$phaseId"
      params={{ phaseId: phase.id }}
      className={`group relative block rounded-2xl border ${a.border} bg-card-gradient p-6 transition-glow hover:${a.shadow} hover:-translate-y-1 animate-fade-in-up`}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={`font-display text-xs tracking-[0.3em] ${a.text}`}>PHASE {phase.id}</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-foreground">{phase.year}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{phase.title}</p>
        </div>
        <span className={`flex h-10 w-10 items-center justify-center rounded-full border ${a.border} ${a.text} animate-pulse-glow`}>
          {phase.id}
        </span>
      </div>
      <p className="mt-5 text-sm text-foreground/80 italic">"{phase.tagline}"</p>
      <div className={`mt-6 flex items-center gap-2 text-sm font-semibold ${a.text}`}>
        Explore phase
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
