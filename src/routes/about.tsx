import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Quote } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — STEM Roadmap" },
      { name: "description", content: "About the mission: a global STEM journey in AI, Robotics and Software Engineering." },
      { property: "og:title", content: "About — STEM Roadmap" },
      { property: "og:description", content: "From Rwanda to the World — a 3-year mission." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-display text-xs tracking-[0.3em] text-neon-cyan text-center">// IDENTITY</p>
      <h1 className="mt-3 text-center font-display text-5xl font-black text-gradient-neon">The Mission</h1>

      <div className="mt-10 rounded-2xl border border-neon-purple/50 bg-card-gradient p-8 shadow-neon-purple">
        <Quote className="h-8 w-8 text-neon-purple" />
        <p className="mt-4 text-xl italic text-foreground/90 leading-relaxed">
          "The future will not be handed down — it will be built, line by line, circuit by circuit,
          by those bold enough to imagine it. Rwanda is my launchpad. The world is my horizon."
        </p>
      </div>

      <section className="mt-12 space-y-5 text-foreground/85 leading-relaxed">
        <p>
          This roadmap is the operating system for a 3-year journey through Artificial Intelligence,
          Robotics, and Software Engineering — built around real projects, real competitions, and
          relentless curiosity.
        </p>
        <p>
          Every phase is a checkpoint. Every milestone is a launch. The goal isn't just to learn —
          it's to <span className="text-neon-pink font-semibold">build, ship, and inspire</span>.
        </p>
      </section>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
        <a href="mailto:hello@example.com" className="inline-flex items-center gap-2 rounded-md border border-neon-cyan px-5 py-3 text-sm font-display tracking-widest text-neon-cyan transition-glow hover:shadow-neon-cyan">
          <Mail className="h-4 w-4" /> CONTACT
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-display tracking-widest text-muted-foreground transition-glow hover:text-neon-pink hover:border-neon-pink">
          <Github className="h-4 w-4" /> GITHUB
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-display tracking-widest text-muted-foreground transition-glow hover:text-neon-purple hover:border-neon-purple">
          <Linkedin className="h-4 w-4" /> LINKEDIN
        </a>
      </div>
    </div>
  );
}
