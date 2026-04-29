import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Úvod" },
  { to: "/remeslo", label: "Řemeslo" },
  { to: "/sluzby", label: "Služby" },
  { to: "/galerie", label: "Galerie" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <Mark />
          <div className="leading-tight">
            <div className="font-display text-xl tracking-tight">Čalounictví Tichých</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Hlupín
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground transition-colors relative"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {({ isActive }) => (
                <>
                  {n.label}
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 right-0 h-px bg-primary" />
                  )}
                </>
              )}
            </Link>
          ))}
        </nav>

        <Link
          to="/kontakt"
          className="hidden md:inline-flex items-center text-sm font-medium text-primary border-b border-primary/40 hover:border-primary transition-colors pb-0.5"
        >
          Konzultace →
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 -mr-2 text-foreground"
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background">
          <nav className="px-6 py-6 flex flex-col gap-5">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-base text-foreground/80"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`h-9 w-9 text-primary ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <rect x="4" y="4" width="32" height="32" rx="2" />
      <path d="M4 12 H36 M4 28 H36 M12 4 V36 M28 4 V36" opacity="0.35" />
      <path d="M14 14 Q20 10 26 14 Q30 20 26 26 Q20 30 14 26 Q10 20 14 14 Z" />
      <circle cx="20" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}
