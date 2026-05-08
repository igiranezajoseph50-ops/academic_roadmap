import { Link } from "@tanstack/react-router";
import { Cpu } from "lucide-react";

const links: { to: string; label: string; exact?: boolean }[] = [
  { to: "/", label: "Home", exact: true },
  { to: "/phase/1", label: "Year 4" },
  { to: "/phase/2", label: "Year 5" },
  { to: "/phase/3", label: "Year 6" },
  { to: "/resources", label: "Resources" },
  { to: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-md bg-card-gradient border border-neon-cyan shadow-neon-cyan">
            <Cpu className="h-4 w-4 text-neon-cyan" />
          </span>
          <span className="font-display text-lg font-bold tracking-widest text-gradient-neon">
            ROADMAP_3Y
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to as any}
              activeOptions={l.exact ? { exact: true } : undefined}
              className="px-3 py-2 text-sm font-medium text-muted-foreground transition-glow hover:text-neon-cyan rounded-md"
              activeProps={{ className: "px-3 py-2 text-sm font-semibold text-neon-pink rounded-md bg-secondary/40" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-10 text-center">
        <p className="font-display text-sm tracking-widest text-muted-foreground">
          // FROM RWANDA TO THE WORLD —{" "}
          <span className="text-gradient-neon font-bold">BUILDING TOMORROW</span>
        </p>
      </div>
    </footer>
  );
}
