import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";

import heroMain from "@/assets/photos/usak-cerveny-damask.jpg";
import heroDetail from "@/assets/photos/motosedlo-honda.jpg";
import sBaroko from "@/assets/photos/baroko-pohovka.jpg";
import sMoto from "@/assets/photos/motosedlo-diamond.jpg";
import sUsak from "@/assets/photos/usak-sedy.jpg";
import sVeteran from "@/assets/photos/veteran-skoda-modra.jpg";

const SITE_URL = "https://calounictvitichych.lovable.app";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Čalounictví Tichých",
  description:
    "Rodinná čalounická dílna v jižních Čechách. Čalounění nábytku, motosedel, křesel a interiérů historických vozidel.",
  url: SITE_URL,
  image: `${SITE_URL}/favicon.png`,
  telephone: ["+420606077776", "+420723141952", "+420731119219"],
  email: "vytvarnice.sarka@seznam.cz",
  priceRange: "$$",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Hlupín 10",
      addressLocality: "Hlupín",
      addressRegion: "Jihočeský kraj",
      postalCode: "387 73",
      addressCountry: "CZ",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Noutonice",
      addressLocality: "Lichoceves",
      addressRegion: "Středočeský kraj",
      addressCountry: "CZ",
    },
  ],
  areaServed: ["Strakonice", "České Budějovice", "Praha", "Česká republika"],
  knowsAbout: [
    "Čalounictví",
    "Renovace nábytku",
    "Čalounění motosedel",
    "Renovace veteránů",
    "Čalounění křesel",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Čalounictví Tichých — řemeslná čalounická dílna v Hlupíně" },
      {
        name: "description",
        content:
          "Rodinná čalounická dílna v Hlupíně na Strakonicku. Čalounění nábytku, motosedel, křesel a interiérů historických vozidel. Druhá dílna v Noutonicích u Prahy.",
      },
      {
        name: "keywords",
        content:
          "čalounictví, čalounění nábytku, čalounění motosedel, renovace křesel, čalounění veteránů, čalounická dílna, Hlupín, Strakonice, Noutonice, Praha, jižní Čechy",
      },
      { property: "og:title", content: "Čalounictví Tichých — řemeslná čalounická dílna v Hlupíně" },
      {
        property: "og:description",
        content:
          "Rodinná čalounická dílna v jižních Čechách. Nábytek, motosedla, křesla a veteráni.",
      },
      { property: "og:url", content: SITE_URL + "/" },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessJsonLd),
      },
    ],
  }),
  component: Index,
});

const services = [
  { n: "01", t: "Nábytek", d: "Sedací soupravy, židle a křesla — od renovací po nové potahy.", img: sBaroko },
  { n: "02", t: "Motosedla", d: "Tvarování i čalounění sedel pro běžný provoz i sport.", img: sMoto },
  { n: "03", t: "Křesla", d: "Klasická i moderní křesla, ušáky, designové kusy.", img: sUsak },
  { n: "04", t: "Veteráni", d: "Obnova interiérů historických vozidel s důrazem na původnost.", img: sVeteran },
];

function Index() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-24 lg:pt-28 lg:pb-32 grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <div className="text-xs uppercase tracking-[0.28em] text-primary mb-8">
              Čalounická dílna · Hlupín
            </div>
            <h1 className="font-display text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.98] tracking-tight text-balance">
              Řemeslo, které <em className="text-primary not-italic">dává</em>
              <br />
              věcem druhý život.
            </h1>
            <p className="mt-10 max-w-xl text-lg text-muted-foreground leading-relaxed text-pretty">
              Vítejte v čalounictví Tichých, kde váš projekt bude zpracován s maximální pozorností k detailům, řemeslnou precizností a kvalitními materiály. Vaše spokojenost je naší nejvyšší prioritou. Dejte nám možnost přeměnit vaše vize v realitu.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/kontakt"
                className="inline-flex items-center bg-primary text-primary-foreground px-6 py-3.5 rounded-sm text-sm font-medium tracking-wide hover:bg-primary/90 transition-colors"
              >
                Domluvit konzultaci
              </Link>
              <Link
                to="/remeslo"
                className="text-sm text-foreground/80 hover:text-primary border-b border-foreground/20 hover:border-primary pb-0.5 transition-colors"
              >
                Jak pracujeme
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <Photo src={heroMain} alt="Renovované křeslo s damaškovým potahem" ratio="portrait" loading="eager" />
              <div className="absolute -bottom-6 -left-6 w-2/3 hidden md:block">
                <Photo src={heroDetail} alt="Detail motosedla" ratio="landscape" loading="eager" />
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* INTRO / O DÍLNĚ */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-28 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <div className="text-xs uppercase tracking-[0.28em] text-primary mb-6">O dílně</div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
            Rodinná čalounická dílna v Hlupíně.
          </h2>
        </div>
        <div className="lg:col-span-7 lg:pt-4 space-y-6 text-lg text-foreground/80 leading-relaxed text-pretty">
          <p>
            Čalounictví Tichých je rodinná dílna v Hlupíně na Strakonicku.
            Každý kus, který sem přijde, posuzujeme nejprve jako celek —
            konstrukci, výplň, povrchový materiál — a teprve potom
            navrhujeme rozsah práce.
          </p>
          <p className="text-muted-foreground">
            Všechnu práci děláme ručně — ať už jde o židli po babičce nebo sedadlo na motorku, věnujeme tomu maximální péči.
          </p>
        </div>
      </section>

      {/* SLUŽBY */}
      <section className="bg-secondary/40 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-28">
          <div className="flex items-end justify-between flex-wrap gap-8 mb-16">
            <div className="max-w-xl">
              <div className="text-xs uppercase tracking-[0.28em] text-primary mb-6">
                Specializace
              </div>
              <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
                Specializujeme se hlavně na tyto oblasti:
              </h2>
            </div>
            <Link
              to="/sluzby"
              className="text-sm text-foreground/80 hover:text-primary border-b border-foreground/20 hover:border-primary pb-0.5"
            >
              Všechny služby →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {services.map((s) => (
              <article
                key={s.n}
                className="bg-background p-8 lg:p-10 group hover:bg-card transition-colors"
              >
                <div className="font-display text-xs tracking-[0.2em] text-primary mb-8">
                  {s.n}
                </div>
                <Photo src={s.img} alt={s.t} ratio="square" className="mb-8" />
                <h3 className="font-display text-2xl mb-3">{s.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCES */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-28">
        <div className="text-xs uppercase tracking-[0.28em] text-primary mb-6">Postup</div>
        <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance max-w-2xl mb-16">
          Od první konzultace k hotovému kusu.
        </h2>
        <ol className="grid md:grid-cols-3 gap-px bg-border">
          {[
            ["Konzultace", "Společně projdeme stav věci, vaše představy a vhodné materiály."],
            ["Návrh & cenová rozvaha", "Navrhneme rozsah prací, materiály a transparentní cenu."],
            ["Realizace v dílně", "Pracujeme s pozorností k detailu. Termín dohodneme předem."],
          ].map(([t, d], i) => (
            <li key={t} className="bg-background p-8 lg:p-10">
              <div className="font-display text-5xl text-primary/30 mb-6">
                0{i + 1}
              </div>
              <h3 className="font-display text-2xl mb-3">{t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-8">
        <div className="bg-primary text-primary-foreground rounded-sm p-12 lg:p-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="text-xs uppercase tracking-[0.28em] text-primary-foreground/70 mb-6">
              Máte na mysli konkrétní kus?
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
              Rádi se na něj podíváme a poradíme, co s ním.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/kontakt"
              className="inline-flex items-center bg-ivory text-ink px-7 py-4 rounded-sm text-sm font-medium tracking-wide hover:bg-ivory/90 transition-colors"
            >
              Napsat dílně
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
