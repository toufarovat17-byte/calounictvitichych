import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";

import imgNabytek from "@/assets/photos/baroko-pohovka.jpg";
import imgMoto from "@/assets/photos/motosedlo-honda.jpg";
import imgKresla from "@/assets/photos/halabala-trojuhelniky.jpg";
import imgVeteran from "@/assets/photos/veteran-skoda-modra.jpg";

export const Route = createFileRoute("/sluzby")({
  head: () => ({
    meta: [
      { title: "Služby — Čalounictví Tichých" },
      {
        name: "description",
        content:
          "Čalounění nábytku, motosedel, křesel a interiérů historických vozidel. Řemeslná dílna v Hlupíně a Noutonicích.",
      },
      {
        name: "keywords",
        content:
          "čalounění nábytku, čalounění motosedel, renovace křesel, čalounění veteránů, čalounická dílna",
      },
      { property: "og:title", content: "Služby — Čalounictví Tichých" },
      {
        property: "og:description",
        content:
          "Čtyři specializace dílny: nábytek, motosedla, křesla a veterány.",
      },
      { property: "og:url", content: "https://calounictvitichych.lovable.app/sluzby" },
    ],
    links: [{ rel: "canonical", href: "https://calounictvitichych.lovable.app/sluzby" }],
  }),
  component: Sluzby,
});

const sluzby = [
  {
    n: "01",
    t: "Čalounění nábytku",
    d: "Renovace sedacích souprav, židlí a dalšího bytového nábytku. Posuzujeme stav konstrukce, výplně i potahu a navrhujeme rozsah práce, který dává smysl — od částečné opravy po kompletní přepotažení.",
    body: ["Sedací soupravy a pohovky", "Jídelní židle a lavice", "Postele a čela postelí", "Atypické zakázky"],
    img: imgNabytek,
  },
  {
    n: "02",
    t: "Čalounění motosedel",
    d: "Tvarujeme a potahujeme sedla pro běžný provoz i pro motorky upravené na míru jezdci. Volíme materiály odolné vůči slunci, vlhku a oděru.",
    body: ["Úprava tvaru a výšky", "Voděodolné a prodyšné materiály", "Sportovní i klasický styl", "Sedla pro veterány"],
    img: imgMoto,
  },
  {
    n: "03",
    t: "Čalounění křesel",
    d: "Klasická křesla, ušáky, designové kusy 20. století i moderní křesla. Často jde o kusy s rodinnou historií.",
    body: ["Ušáky a klasická křesla", "Designové kusy poválečné éry", "Otočná a kancelářská křesla", "Konstrukční opravy"],
    img: imgKresla,
  },
  {
    n: "04",
    t: "Interiéry historických vozidel",
    d: "Obnova interiérů veteránů s ohledem na původní vzhled. Spolupracujeme s majiteli a renovátory na rekonstrukci sedaček, čalounění dveří, stropů a doplňků.",
    body: ["Sedačky a opěrky hlavy", "Výplně dveří a bočnice", "Stropní čalounění", "Doplňky a koberce"],
    img: imgVeteran,
  },
];

function Sluzby() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Služby"
        title="Čtyři specializace, na kterých dílna stojí."
        intro="Soustředíme se na to, čemu rozumíme. Každá oblast má svá specifika — materiály, techniky i očekávání. Společné mají to, že je děláme pořádně."
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 space-y-32">
        {sluzby.map((s, i) => (
          <article
            key={s.n}
            className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-start ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="lg:col-span-6">
              <Photo src={s.img} alt={s.t} ratio="landscape" />
            </div>
            <div className="lg:col-span-6">
              <div className="font-display text-xs tracking-[0.28em] text-primary mb-6">
                {s.n} · Specializace
              </div>
              <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance mb-6">
                {s.t}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty mb-8">
                {s.d}
              </p>
              <ul className="space-y-3 border-t border-border pt-6">
                {s.body.map((b) => (
                  <li key={b} className="flex items-start gap-4 text-sm">
                    <span className="text-primary mt-1">—</span>
                    <span className="text-foreground/80">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="border-t border-border pt-12">
          <div className="font-display text-xs tracking-[0.28em] text-primary mb-6">
            Orientační ceník
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance mb-6 max-w-3xl">
            Cenu vždy určujeme po osobní prohlídce.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty max-w-3xl mb-10">
            Každá zakázka je jiná — záleží na stavu konstrukce, výplně a vybraném materiálu. Ceny jsou proto individuální a stanovujeme je až po osobním posouzení. Pro představu uvádíme orientační rozmezí.
          </p>

          <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-4 max-w-3xl border-t border-border pt-6">
            {[
              { t: "Židle", p: "600 – 2 500 Kč" },
              { t: "Křeslo", p: "5 000 – 20 000 Kč" },
              { t: "Pohovka 2místná", p: "12 000 – 25 000 Kč" },
              { t: "Pohovka 3místná", p: "17 000 – 30 000 Kč" },
            ].map((r) => (
              <li
                key={r.t}
                className="flex items-baseline justify-between gap-6 border-b border-border/60 py-3"
              >
                <span className="text-foreground/90">{r.t}</span>
                <span className="font-display text-base text-primary whitespace-nowrap">
                  {r.p}
                </span>
              </li>
            ))}
          </ul>

          <p className="text-sm text-muted-foreground mt-6 max-w-3xl">
            Ostatní zakázky dle osobní domluvy.
          </p>
        </div>

        <div className="border-t border-border mt-16 pt-12 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-2xl max-w-xl text-balance">
            Nenašli jste přesně to, co potřebujete? Napište nám, často poradíme i s netypickou zakázkou.
          </p>
          <Link
            to="/kontakt"
            className="inline-flex items-center bg-primary text-primary-foreground px-6 py-3.5 rounded-sm text-sm font-medium hover:bg-primary/90"
          >
            Kontaktovat dílnu →
          </Link>
        </div>
      </section>
    </Layout>
  );
}
