import { Link } from "@tanstack/react-router";
import { Mark } from "./Header";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-sm">
          <div className="flex items-center gap-3">
            <Mark />
            <div className="font-display text-xl">Čalounictví Tichých</div>
          </div>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Rodinná čalounická dílna v jižních Čechách. Pracujeme s nábytkem,
            motosedly, křesly a interiéry historických vozidel.
          </p>
        </div>

        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Navigace
          </div>
          <ul className="space-y-2 text-base">
            <li><Link to="/remeslo" className="hover:text-primary">Řemeslo</Link></li>
            <li><Link to="/sluzby" className="hover:text-primary">Služby</Link></li>
            <li><Link to="/galerie" className="hover:text-primary">Galerie</Link></li>
            <li><Link to="/kontakt" className="hover:text-primary">Kontakt</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Dílna
          </div>
          <ul className="space-y-2 text-base text-muted-foreground">
            <li>Hlupín 10, okres Strakonice</li>
            <li>Po–Pá · po domluvě</li>
            <li>vytvarnice.sarka@seznam.cz</li>
            <li>IČO: 07622015</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between gap-2 text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} Čalounictví Tichých</div>
          <div className="tracking-wider uppercase">Řemeslo · Materiál · Trvanlivost</div>
        </div>
      </div>
    </footer>
  );
}
