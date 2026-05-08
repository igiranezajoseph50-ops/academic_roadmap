import { createFileRoute } from "@tanstack/react-router";
import { resourceCategories } from "@/data/roadmap";
import { useState } from "react";
import { ChevronDown, ExternalLink, Database, Sigma, BrainCircuit, Server, Bot } from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — STEM Roadmap" },
      { name: "description", content: "Curated resources across System Design, Math, AI, Backend, and Robotics." },
      { property: "og:title", content: "Resources — STEM Roadmap" },
      { property: "og:description", content: "Hand-picked links to level up across the entire stack." },
    ],
  }),
  component: ResourcesPage,
});

const iconMap: Record<string, any> = {
  "System Design": Database,
  "Mathematics": Sigma,
  "Artificial Intelligence": BrainCircuit,
  "Backend Engineering": Server,
  "Robotics": Bot,
};

const accentClass = {
  pink: "text-neon-pink border-neon-pink",
  cyan: "text-neon-cyan border-neon-cyan",
  purple: "text-neon-purple border-neon-purple",
};

function ResourcesPage() {
  const [open, setOpen] = useState<Record<string, boolean>>(
    Object.fromEntries(resourceCategories.map((c) => [c.title, true]))
  );

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="text-center">
        <p className="font-display text-xs tracking-[0.3em] text-neon-cyan">// THE ARCHIVE</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-black text-gradient-neon">Resource Grid</h1>
        <p className="mt-4 text-muted-foreground">Hand-picked signals from the noise. Plug in and level up.</p>
      </header>

      <div className="mt-12 space-y-4">
        {resourceCategories.map((cat) => {
          const Icon = iconMap[cat.title] ?? BrainCircuit;
          const a = accentClass[cat.accent];
          const isOpen = open[cat.title];
          return (
            <div key={cat.title} className={`rounded-xl border bg-card-gradient ${a.split(" ")[1]}/40`}>
              <button
                onClick={() => setOpen({ ...open, [cat.title]: !isOpen })}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <Icon className={`h-6 w-6 ${a.split(" ")[0]}`} />
                  <h2 className="font-display text-xl font-bold">{cat.title}</h2>
                </div>
                <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""} ${a.split(" ")[0]}`} />
              </button>
              {isOpen && (
                <div className="grid gap-2 px-5 pb-5 animate-fade-in-up">
                  {cat.items.map((it) => (
                    <a
                      key={it.url}
                      href={it.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-lg border border-border px-4 py-3 transition-glow hover:border-neon-cyan hover:shadow-neon-cyan"
                    >
                      <span className="text-sm">{it.label}</span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground transition-glow group-hover:text-neon-cyan" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
