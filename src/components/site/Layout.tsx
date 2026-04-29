import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-20">
        <div className="text-xs uppercase tracking-[0.28em] text-primary mb-6">{eyebrow}</div>
        <h1 className="font-display text-5xl md:text-7xl text-balance leading-[1.05] max-w-4xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
