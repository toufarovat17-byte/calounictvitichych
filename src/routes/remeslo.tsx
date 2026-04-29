import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";

import imgPrace from "@/assets/photos/veteran-sedacka-rozdelana.jpg";
import imgMaterial from "@/assets/photos/empire-kreslo-detail.jpg";
import imgDetail from "@/assets/photos/motosedlo-set-cerny.jpg";
import imgVzornik from "@/assets/photos/sedacky-cervene.jpg";

export const Route = createFileRoute("/remeslo")({
  head: () => ({
    meta: [
      { title: "Řemeslo a postupy — Čalounictví Tichých" },
      {
        name: "description",
        content:
          "Jak v naší dílně pracujeme. Materiály, postupy a důraz na trvanlivost čalounické práce.",
      },
      { property: "og:title", content: "Řemeslo a postupy — Čalounictví Tichých" },
      {
        property: "og:description",
        content: "Postupy, materiály a filozofie naší čalounické dílny.",
      },
      { property: "og:url", content: "https://calounictvitichych.lovable.app/remeslo" },
    ],
    links: [{ rel: "canonical", href: "https://calounictvitichych.lovable.app/remeslo" }],
  }),
  component: Remeslo,
});

const principy = [
  {
    t: "Začínáme konstrukcí",
    d: "Než se dotkneme látky, posoudíme nosné části. Zpevníme to, co bude dál nést váhu — jinak by byla nová potažka jen zástěrkou.",
  },
  {
    t: "Materiály volíme podle účelu",
    d: "Křeslo do obývacího pokoje vyžaduje něco jiného než motosedlo. Doporučujeme to, co reálně vydrží provoz, kterému kus bude vystaven.",
  },
  {
    t: "Detail rozhoduje o trvanlivosti",
    d: "Stehy, hrany, napnutí potahu — to všechno rozhoduje, jestli věc vydrží roky, nebo měsíce. V tom se nedá šetřit.",
  },
  {
    t: "Respekt k původnosti",
    d: "U historických kusů se snažíme zachovat charakter doby. Někdy je správnou volbou nedělat více, než je potřeba.",
  },
];

function Remeslo() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Řemeslo"
        title="Postupujeme tak, aby věc vydržela další generaci."
        intro="Čalounictví je řemeslo s dlouhou tradicí. Naše práce stojí na čtyřech principech, které platí pro jakýkoli kus, ať už jde o židli, sedačku nebo interiér veterána."
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-px bg-border">
          {principy.map((p, i) => (
            <div key={p.t} className="bg-background p-8 lg:p-10 grid grid-cols-[auto_1fr] gap-8">
              <div className="font-display text-3xl text-primary/40">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="font-display text-2xl mb-3">{p.t}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{p.d}</p>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 self-start">
          <Photo src={imgPrace} ratio="portrait" alt="Práce v dílně — rozdělaná sedačka" />
          <div className="grid grid-cols-2 gap-6">
            <Photo src={imgMaterial} ratio="square" alt="Detail materiálu" />
            <Photo src={imgDetail} ratio="square" alt="Detail šití" />
          </div>
        </aside>
      </section>

      <section className="bg-secondary/40 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-primary mb-6">
              Materiály
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance mb-8">
              Pracujeme s kůží, alcantarou, technickými potahy i klasickými látkami.
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Konkrétní materiál vždy vybíráme podle toho, k čemu kus slouží
              a v jakém prostředí bude. Vzorky procházíme společně —
              jak vypadají na kusu samotném, jak působí v rukou, jak stárnou.
            </p>
          </div>
          <Photo src={imgVzornik} ratio="landscape" alt="Vzorník materiálů" />
        </div>
      </section>
    </Layout>
  );
}
