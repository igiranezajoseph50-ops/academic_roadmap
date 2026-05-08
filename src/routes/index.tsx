import { createFileRoute, Link } from "@tanstack/react-router";
import { phases } from "@/data/roadmap";
import { PhaseCard } from "@/components/phase-card";
import { ArrowRight, Sparkles, Rocket, BrainCircuit, Bot } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "3-Year STEM Roadmap — AI, Robotics & Software Engineering" },
      { name: "description", content: "An interactive cyberpunk roadmap for a 3-year journey into AI, Robotics and Software Engineering. From Rwanda to the World." },
      { property: "og:title", content: "3-Year STEM Roadmap — AI, Robotics & Software Engineering" },
      { property: "og:description", content: "Interactive cyberpunk roadmap: phases, milestones, projects, resources." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.65_0.27_300/0.25),transparent_60%)]" />
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.78_0.25_340/0.35),transparent_70%)] blur-2xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-card/40 px-4 py-1.5 text-xs font-medium tracking-widest text-neon-cyan animate-fade-in-up">
            <Sparkles className="h-3.5 w-3.5" />
            STEM • AI • ROBOTICS
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-black leading-[1.05] animate-fade-in-up" style={{ animationDelay: "120ms" }}>
            <span className="text-foreground">From </span>
            <span className="text-gradient-neon">Rwanda</span>
            <span className="text-foreground"> to the </span>
            <span className="text-gradient-neon">World</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "240ms" }}>
            A 3-year mission blueprint — building AI, Robotics, and Software for tomorrow.
            Hack the future, one phase at a time.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "360ms" }}>
            <Link
              to="/phase/$phaseId"
              params={{ phaseId: "1" }}
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display text-sm font-bold tracking-widest text-primary-foreground shadow-neon-pink transition-glow hover:-translate-y-0.5"
            >
              ENTER PHASE 01
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 rounded-md border border-neon-cyan px-6 py-3 font-display text-sm font-bold tracking-widest text-neon-cyan transition-glow hover:shadow-neon-cyan"
            >
              ACCESS GRID
            </Link>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { Icon: BrainCircuit, title: "Artificial Intelligence", color: "text-neon-purple", border: "border-neon-purple" },
            { Icon: Bot, title: "Robotics & Embedded", color: "text-neon-pink", border: "border-neon-pink" },
            { Icon: Rocket, title: "Software Engineering", color: "text-neon-cyan", border: "border-neon-cyan" },
          ].map(({ Icon, title, color, border }, i) => (
            <div
              key={title}
              className={`group rounded-xl border ${border}/50 bg-card-gradient p-6 transition-glow hover:-translate-y-1 animate-fade-in-up`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Icon className={`h-8 w-8 ${color} animate-float`} />
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Forged through projects, competitions, and obsessive curiosity.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap timeline */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center mb-12">
          <p className="font-display text-xs tracking-[0.3em] text-neon-cyan">// THE ROADMAP</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold text-gradient-neon">
            Three Phases. One Mission.
          </h2>
        </div>

        <div className="relative">
          {/* connecting line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-neon-cyan via-neon-pink to-neon-purple md:block" />
          <div className="grid gap-8 md:grid-cols-3">
            {phases.map((p, i) => (
              <PhaseCard key={p.id} phase={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
