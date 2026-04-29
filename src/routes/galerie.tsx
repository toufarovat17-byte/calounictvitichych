import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Layout, PageHeader } from "@/components/site/Layout";

import baroko from "@/assets/photos/baroko-pohovka.jpg";
import barokoKreslo from "@/assets/photos/baroko-kreslo.jpg";
import empireKreslo from "@/assets/photos/empire-kreslo-detail.jpg";
import empireRada from "@/assets/photos/empire-zidle-rada.jpg";
import empireDetail from "@/assets/photos/empire-zidle-detail.jpg";
import halabalaModra from "@/assets/photos/halabala-modra.jpg";
import halabalaPar from "@/assets/photos/halabala-par.jpg";
import halabalaPruhy from "@/assets/photos/halabala-pruhy.jpg";
import halabalaTroj from "@/assets/photos/halabala-trojuhelniky.jpg";
import kresloOranz from "@/assets/photos/kreslo-oranzove.jpg";
import motoCerne from "@/assets/photos/motosedlo-cerne.jpg";
import motoCervCerne from "@/assets/photos/motosedlo-cerveno-cerne.jpg";
import motoDiamond from "@/assets/photos/motosedlo-diamond.jpg";
import motoHondaAfrica from "@/assets/photos/motosedlo-honda-africa.jpg";
import motoHonda from "@/assets/photos/motosedlo-honda.jpg";
import motoSetCerny from "@/assets/photos/motosedlo-set-cerny.jpg";
import motoSportSedy from "@/assets/photos/motosedlo-sport-sedy.jpg";
import motoCervena from "@/assets/photos/motosedla-cervena.jpg";
import pohovkaCerv from "@/assets/photos/pohovka-cervena-damask.jpg";
import sedackyCerveneKoz from "@/assets/photos/sedacky-cervene-koz.jpg";
import sedackyCervene from "@/assets/photos/sedacky-cervene.jpg";
import usakDamask from "@/assets/photos/usak-cerveny-damask.jpg";
import usakZada from "@/assets/photos/usak-cerveny-zada.jpg";
import usakSedy from "@/assets/photos/usak-sedy.jpg";
import veteranCernaKuze from "@/assets/photos/veteran-cerna-kuze.jpg";
import veteranInterier from "@/assets/photos/veteran-interier.jpg";
import veteranInterierCerny from "@/assets/photos/veteran-interier-cerny.jpg";
import veteranSkoda from "@/assets/photos/veteran-skoda-modra.jpg";
import veteranStropBily from "@/assets/photos/veteran-strop-bily.jpg";
import veteranStrop from "@/assets/photos/veteran-strop.jpg";
import veteranSedackaBila from "@/assets/photos/veteran-sedacka-bila.jpg";
import veteranDvere from "@/assets/photos/veteran-dvere.jpg";
import autoSportovni from "@/assets/photos/auto-sportovni-sedacky.jpg";
import autoMansestr from "@/assets/photos/auto-sedacka-mansestr.jpg";
import autoMansestr2 from "@/assets/photos/auto-sedacka-mansestr-2.jpg";
import autoLatka from "@/assets/photos/auto-sedacka-latka.jpg";
import autoCerne from "@/assets/photos/auto-sedacky-cerne.jpg";
import autoZadni from "@/assets/photos/auto-zadni-sedacka.jpg";
import autoZadni2 from "@/assets/photos/auto-zadni-sedacka-2.jpg";
import zidleDamask from "@/assets/photos/zidle-damask.jpg";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Galerie realizací — Čalounictví Tichých" },
      {
        name: "description",
        content:
          "Ukázky realizovaných zakázek z naší dílny — nábytek, křesla, motosedla a interiéry veteránů.",
      },
      { property: "og:title", content: "Galerie realizací — Čalounictví Tichých" },
      {
        property: "og:description",
        content: "Vybrané kusy, na kterých jsme v dílně pracovali.",
      },
      { property: "og:url", content: "https://calounictvitichych.lovable.app/galerie" },
    ],
    links: [{ rel: "canonical", href: "https://calounictvitichych.lovable.app/galerie" }],
  }),
  component: Galerie,
});

type Item = { src: string; t: string; c: string };

const items: Item[] = [
  { src: usakDamask, t: "Ušák — damaškový potah", c: "Křesla" },
  { src: pohovkaCerv, t: "Třímístná pohovka", c: "Nábytek" },
  { src: motoHonda, t: "Sedlo Honda — diamond", c: "Moto" },
  { src: veteranSkoda, t: "Škoda — kompletní interiér", c: "Veteráni" },
  { src: halabalaTroj, t: "Halabala — geometrický potah", c: "Křesla" },
  { src: motoCervCerne, t: "Sedlo červeno-černé", c: "Moto" },
  { src: kresloOranz, t: "Skořepinové křeslo", c: "Křesla" },
  { src: baroko, t: "Barokní pohovka", c: "Nábytek" },
  { src: barokoKreslo, t: "Barokní křeslo", c: "Nábytek" },
  { src: empireKreslo, t: "Empírové křeslo — detail", c: "Křesla" },
  { src: empireRada, t: "Empírové židle — řada", c: "Nábytek" },
  { src: empireDetail, t: "Empírové židle — detail", c: "Nábytek" },
  { src: veteranCernaKuze, t: "Veterán — černá kůže", c: "Veteráni" },
  { src: motoDiamond, t: "Motosedlo — prošití diamond", c: "Moto" },
  { src: usakSedy, t: "Šedý ušák", c: "Křesla" },
  { src: usakZada, t: "Ušák — zadní pohled", c: "Křesla" },
  { src: zidleDamask, t: "Sada jídelních židlí", c: "Nábytek" },
  { src: halabalaModra, t: "Halabala — modrý potah", c: "Křesla" },
  { src: motoSetCerny, t: "Set sedel — moto", c: "Moto" },
  { src: veteranStropBily, t: "Stropní čalounění — bílé", c: "Veteráni" },
  { src: veteranStrop, t: "Stropní čalounění", c: "Veteráni" },
  { src: sedackyCervene, t: "Sedačky veterána — červené", c: "Veteráni" },
  { src: halabalaPruhy, t: "Halabala — pruhy", c: "Křesla" },
  { src: motoHondaAfrica, t: "Honda Africa Twin", c: "Moto" },
  { src: veteranInterier, t: "Interiér veterána", c: "Veteráni" },
  { src: veteranInterierCerny, t: "Interiér — černá kůže", c: "Veteráni" },
  { src: motoCerne, t: "Černé motosedlo", c: "Moto" },
  { src: halabalaPar, t: "Pár křesel Halabala", c: "Křesla" },
  { src: autoSportovni, t: "Sportovní sedačky", c: "Veteráni" },
  { src: motoCervena, t: "Pár sedel — červená lemovka", c: "Moto" },
  { src: sedackyCerveneKoz, t: "Sedačky — červená koženka", c: "Veteráni" },
  { src: autoMansestr, t: "Manšestrové sedačky", c: "Veteráni" },
  { src: autoMansestr2, t: "Manšestr — boční pohled", c: "Veteráni" },
  { src: autoLatka, t: "Auto sedačka — látka", c: "Veteráni" },
  { src: autoCerne, t: "Auto sedačky — černé", c: "Veteráni" },
  { src: autoZadni, t: "Zadní sedačka — kůže", c: "Veteráni" },
  { src: autoZadni2, t: "Zadní sedačka — detail", c: "Veteráni" },
  { src: motoSportSedy, t: "Sportovní moto sedlo", c: "Moto" },
  { src: veteranSedackaBila, t: "Veterán — bílá kůže", c: "Veteráni" },
  { src: veteranDvere, t: "Výplň dveří veterána", c: "Veteráni" },
];

function Galerie() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % items.length)),
    [],
  );
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, next, prev]);

  const current = openIndex !== null ? items[openIndex] : null;

  return (
    <Layout>
      <PageHeader
        eyebrow="Galerie"
        title="Vybrané kusy, na kterých jsme pracovali."
        intro="Každá zakázka je jiná. Tady postupně doplňujeme ukázky toho, co dílnou prošlo — od drobných oprav po kompletní renovace. Klikněte na fotku pro zvětšení."
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-5 [column-fill:_balance]">
          {items.map((it, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group mb-4 md:mb-5 block w-full break-inside-avoid overflow-hidden rounded-sm border border-border bg-secondary text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              aria-label={`Zvětšit: ${it.t}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={it.src}
                  alt={it.t}
                  loading="lazy"
                  className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {current && openIndex !== null && (
        <div
          className="fixed inset-0 z-30 bg-ink/60 backdrop-blur-[2px] flex items-center justify-center pt-20"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={current.t}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            className="absolute top-4 right-4 md:top-6 md:right-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-background/10 hover:bg-background/20 text-background transition-colors"
            aria-label="Zavřít"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-background/10 hover:bg-background/20 text-background transition-colors"
            aria-label="Předchozí"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-background/10 hover:bg-background/20 text-background transition-colors"
            aria-label="Další"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <figure
            className="relative max-w-[92vw] max-h-[88vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.t}
              className="max-w-[92vw] max-h-[80vh] w-auto h-auto object-contain rounded-sm shadow-2xl"
            />
            <figcaption className="mt-4 flex items-baseline justify-end w-full text-background">
              <span className="text-xs uppercase tracking-[0.2em] text-background/60">
                {current.c} · {openIndex + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </Layout>
  );
}
