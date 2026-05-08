import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { phases, type Phase } from "@/data/roadmap";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, ExternalLink, Code2, Target } from "lucide-react";

export const Route = createFileRoute("/phase/$phaseId")({
  head: ({ params }) => {
    const phase = phases.find((p) => p.id === params.phaseId);
    const title = phase ? `${phase.year} — ${phase.title}` : "Phase";
    return {
      meta: [
        { title: `${title} • Roadmap` },
        { name: "description", content: phase?.goal ?? "Phase details" },
        { property: "og:title", content: title },
        { property: "og:description", content: phase?.goal ?? "" },
      ],
    };
  },
  loader: ({ params }) => {
    const phase = phases.find((p) => p.id === params.phaseId);
    if (!phase) throw notFound();
    return { phase };
  },
  component: PhasePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-display text-4xl text-gradient-neon">Phase not found</h1>
      <Link to="/" className="mt-6 inline-block text-neon-cyan">← Back to roadmap</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-display text-2xl text-neon-pink">Error</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
    </div>
  ),
});

const accentMap = {
  pink: { text: "text-neon-pink", border: "border-neon-pink", shadow: "shadow-neon-pink", bg: "bg-neon-pink" },
  cyan: { text: "text-neon-cyan", border: "border-neon-cyan", shadow: "shadow-neon-cyan", bg: "bg-neon-cyan" },
  purple: { text: "text-neon-purple", border: "border-neon-purple", shadow: "shadow-neon-purple", bg: "bg-neon-purple" },
};

function PhasePage() {
  const { phase } = Route.useLoaderData() as { phase: Phase };
  const a = accentMap[phase.accent];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-neon-cyan transition-glow">
        <ArrowLeft className="h-4 w-4" /> Back to roadmap
      </Link>

      <header className="mt-8">
        <p className={`font-display text-xs tracking-[0.3em] ${a.text}`}>PHASE {phase.id} // {phase.year.toUpperCase()}</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-black text-gradient-neon">{phase.title}</h1>
        <p className="mt-4 text-lg italic text-muted-foreground">"{phase.tagline}"</p>

        <div className={`mt-8 rounded-xl border ${a.border} bg-card-gradient p-6`}>
          <div className="flex items-start gap-3">
            <Target className={`mt-1 h-5 w-5 ${a.text}`} />
            <div>
              <h2 className="font-display text-sm tracking-widest text-foreground">GOAL</h2>
              <p className="mt-2 text-foreground/90">{phase.goal}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Skills */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold mb-6">
          <span className={a.text}>// </span>Skills & Learning Tracks
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {phase.skills.map((s) => (
            <div key={s.name} className="rounded-lg border border-border bg-card-gradient p-4 transition-glow hover:border-neon-cyan/60">
              <div className="flex items-center justify-between">
                <span className="font-medium">{s.name}</span>
                <span className="text-xs font-display tracking-widest text-muted-foreground">{s.track}</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--neon-pink)] to-[var(--neon-purple)] shadow-neon-pink"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Milestones */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold mb-6">
          <span className={a.text}>// </span>Milestones
        </h2>
        <div className="space-y-3">
          {phase.milestones.map((m, i) => {
            const open = openIndex === i;
            return (
              <button
                key={m.title}
                onClick={() => setOpenIndex(open ? null : i)}
                className={`w-full text-left rounded-xl border ${open ? a.border : "border-border"} bg-card-gradient p-5 transition-glow hover:${a.shadow}`}
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className={`h-5 w-5 ${a.text} ${open ? "animate-pulse-glow rounded-full" : ""}`} />
                  <span className="font-display text-base font-semibold">{m.title}</span>
                </div>
                {open && (
                  <p className="mt-3 pl-8 text-sm text-muted-foreground animate-fade-in-up">{m.description}</p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold mb-6">
          <span className={a.text}>// </span>Flagship Projects
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {phase.projects.map((p) => (
            <div key={p.name} className={`group rounded-xl border border-border bg-card-gradient p-5 transition-glow hover:-translate-y-1 hover:${a.shadow}`}>
              <Code2 className={`h-6 w-6 ${a.text}`} />
              <h3 className="mt-3 font-display text-lg font-bold">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              <p className="mt-4 text-xs font-display tracking-widest text-muted-foreground/70">// PLACEHOLDER FOR DEMO</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold mb-6">
          <span className={a.text}>// </span>Resources
        </h2>
        <div className="grid gap-3">
          {phase.resources.map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-lg border border-border bg-card-gradient px-4 py-3 transition-glow hover:border-neon-cyan hover:shadow-neon-cyan"
            >
              <span className="text-sm text-foreground">{r.label}</span>
              <ExternalLink className="h-4 w-4 text-muted-foreground transition-glow group-hover:text-neon-cyan" />
            </a>
          ))}
        </div>
      </section>

      {/* Phase navigation */}
      <nav className="mt-16 flex flex-wrap gap-3">
        {phases.map((p) => (
          <Link
            key={p.id}
            to="/phase/$phaseId"
            params={{ phaseId: p.id }}
            className={`rounded-md border px-4 py-2 font-display text-xs tracking-widest transition-glow ${
              p.id === phase.id ? `${a.border} ${a.text} ${a.shadow}` : "border-border text-muted-foreground hover:text-neon-cyan hover:border-neon-cyan"
            }`}
          >
            {p.year}
          </Link>
        ))}
      </nav>
    </div>
  );
}
