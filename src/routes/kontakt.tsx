import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";

import { MapPin, Mail, Phone, Clock } from "lucide-react";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt — Čalounictví Tichých, Hlupín a Noutonice" },
      {
        name: "description",
        content:
          "Čalounická dílna v Hlupíně 10, okres Strakonice a v Noutonicích u Prahy. Tel. 606 077 776, vytvarnice.sarka@seznam.cz. Návštěvy po domluvě.",
      },
      { property: "og:title", content: "Kontakt — Čalounictví Tichých" },
      {
        property: "og:description",
        content: "Najdete nás v Hlupíně na Strakonicku a v Noutonicích u Prahy.",
      },
      { property: "og:url", content: "https://calounictvitichych.lovable.app/kontakt" },
    ],
    links: [{ rel: "canonical", href: "https://calounictvitichych.lovable.app/kontakt" }],
  }),
  component: Kontakt,
});

function Kontakt() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Kontakt"
        title="Pojďme se na váš kus podívat společně."
        intro="Nejlepší je, když nám napíšete pár vět o tom, o jaký kus jde a co od renovace čekáte. Ideálně přiložte i fotografii. Ozveme se obvykle do dvou pracovních dnů."
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 grid lg:grid-cols-12 gap-16">
        {/* Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-8"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Jméno" name="name" />
              <Field label="E-mail" name="email" type="email" />
            </div>
            <Field label="Telefon (nepovinné)" name="phone" />
            <Field
              label="Čeho se zakázka týká?"
              name="topic"
              placeholder="např. ušák po babičce, sedlo motocyklu, sedačka 70. let…"
            />
            <Field
              label="Více detailů"
              name="message"
              textarea
              placeholder="Stav kusu, vaše představa, časový horizont…"
            />
            <button
              type="submit"
              className="inline-flex items-center bg-primary text-primary-foreground px-7 py-4 rounded-sm text-base font-medium tracking-wide hover:bg-primary/90 transition-colors"
            >
              Odeslat poptávku
            </button>
            <p className="text-sm text-muted-foreground">
              Odesláním souhlasíte se zpracováním údajů pro účely vyřízení poptávky.
            </p>
          </form>
        </div>

        {/* Info */}
        <aside className="lg:col-span-5 space-y-10">
          <div className="space-y-10">
            <div>
              <div className="font-display text-sm tracking-[0.28em] text-primary mb-5">
                Dílna Hlupín
              </div>
              <div className="space-y-6">
                <InfoRow
                  icon={<MapPin size={18} />}
                  label="Adresa"
                  value="Hlupín 10, okres Strakonice"
                />
                <InfoRow
                  icon={<Phone size={18} />}
                  label="Telefon"
                  value={
                    <div className="space-y-1">
                      <div>606 077 776</div>
                      <div>723 141 952</div>
                    </div>
                  }
                />
                <InfoRow
                  icon={<Mail size={18} />}
                  label="E-mail"
                  value="vytvarnice.sarka@seznam.cz"
                />
                <InfoRow
                  icon={<Clock size={18} />}
                  label="Otevírací doba"
                  value="Po–Pá · po telefonické domluvě"
                />
              </div>
            </div>

            <div>
              <div className="font-display text-sm tracking-[0.28em] text-primary mb-5">
                Dílna Noutonice
              </div>
              <div className="space-y-6">
                <InfoRow
                  icon={<MapPin size={18} />}
                  label="Adresa"
                  value="Noutonice — nedaleko Prahy 6"
                />
                <InfoRow
                  icon={<Phone size={18} />}
                  label="Telefon"
                  value="731 119 219"
                />
              </div>
              <p className="text-base text-muted-foreground mt-5 leading-relaxed">
                Dílna v Noutonicích slouží klientům z Prahy a okolí — zakázky zde přijímáme i zpracováváme.
              </p>
            </div>
          </div>

          
        </aside>
      </section>
    </Layout>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  placeholder?: string;
}) {
  const cls =
    "w-full bg-transparent border-0 border-b border-border focus:border-primary outline-none py-3 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors";
  return (
    <label className="block">
      <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea name={name} rows={4} className={cls} placeholder={placeholder} />
      ) : (
        <input name={name} type={type} className={cls} placeholder={placeholder} />
      )}
    </label>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-5 items-start border-b border-border pb-6">
      <div className="text-primary mt-1">{icon}</div>
      <div>
        <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-1">
          {label}
        </div>
        <div className="text-lg text-foreground">{value}</div>
      </div>
    </div>
  );
}
