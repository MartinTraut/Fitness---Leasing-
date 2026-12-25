import Image from "next/image"
import Link from "next/link"
import { Phone } from "lucide-react"

import { Ablauf } from "@/components/ablauf"
import { Anfrage } from "@/components/anfrage"
import { PrivatWahl } from "@/components/privat-wahl"
import { BranchenPanels } from "@/components/branchen-panels"
import { Faq } from "@/components/faq"
import { FinanzWahl } from "@/components/finanz-wahl"
import { Geschichten } from "@/components/geschichten"
import { Kundenliste } from "@/components/kundenliste"
import { RaumPlaner } from "@/components/planer/raum-planer"
import { ProjektBuehne } from "@/components/projekte"
import { Schema } from "@/components/schema"
import { buttonVariants } from "@/components/ui/button"
import { BRANCHEN } from "@/lib/inhalt/branchen"
import { FAQ_START } from "@/lib/inhalt/faq"
import { GERAETEGRUPPEN, MARKEN } from "@/lib/inhalt/geraete"
import { meta } from "@/lib/meta"
import { dienst } from "@/lib/schema"
import { FIRMA } from "@/lib/site"

const TITEL = "Fitnessraum leasen für Firmen und Hotels"
const TEXT =
  "Fitnessräume für Firmen und Hotels: Planung, Profigeräte und Montage aus einer Hand, Wartung auf Wunsch. 30 m² ab 190 € netto im Monat."

export const metadata = { ...meta(TITEL, TEXT, "/"), title: { absolute: `${TITEL} | Fitness Leasing` } }

export default function Startseite() {
  return (
    <ProjektBuehne>
      <Schema pfad="/" titel={TITEL} beschreibung={TEXT} faq={FAQ_START} mehr={[dienst("/", "Fitnessraum-Leasing", TEXT, "Unternehmen, Hotels, Praxen, Behörden")]} />

      <section className="overflow-clip licht-hero">
        <div className="rahmen">
          <RaumPlaner
            kopf={
              <>
                <h1 className="t-hero">
                  <span className="auftritt block">Ihr Fitnessraum,</span>{" "}
                  <span className="auftritt paar" style={{ "--v": "90ms" } as React.CSSProperties}>
                    <span className="nur-firma">fertig eingerichtet</span>{" "}
                    <span className="nur-privat">geplant für</span>
                  </span>{" "}
                  <span className="auftritt paar" style={{ "--v": "180ms" } as React.CSSProperties}>
                    <span className="nur-firma">zur Monatsrate</span>{" "}
                    <span className="nur-privat">Ihr Zuhause</span>
                  </span>
                </h1>
                <p className="paar mt-4 max-w-[42ch] text-balance text-stahl lg:text-[1.25rem] lg:leading-normal">
                  <span className="nur-firma">Planung, Geräte und Montage aus einer Hand. Wartung auf Wunsch.</span>
                  <span className="nur-privat">Profigeräte verschiedener Hersteller, vom einzelnen Laufband bis zum ganzen Raum.</span>
                </p>
              </>
            }
          />
        </div>
      </section>

      <section className="abschnitt" aria-labelledby="kunden">
        <div className="rahmen">
          <Kundenliste>
            <p className="max-w-[48ch] text-stahl">
              Seit über 20 Jahren richten wir Fitnessräume ein, ohne Bindung an einen Hersteller.{" "}
              <Link href="/referenzen" className="textlink text-graphit">Alle Referenzen ansehen</Link>
            </p>
          </Kundenliste>
        </div>
      </section>

      <section className="pb-(--abschnitt)" aria-labelledby="projekte">
        <div className="rahmen">
          <h2 id="projekte" className="t-titel mb-10 max-w-[20ch]">Vier Räume mit besonderen Voraussetzungen</h2>
          <Geschichten />
        </div>
      </section>

      <PrivatWahl />

      <section className="nur-firma licht pt-(--abschnitt)" aria-labelledby="branchen">
        <div className="rahmen">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 id="branchen" className="t-titel max-w-[17ch]">Jede Branche trainiert anders</h2>
            <p className="max-w-[44ch] text-stahl">
              Hotelgäste brauchen Geräte, die sich selbst erklären. Eine Feuerwache braucht Treppensteiger und Racks. Danach richtet sich der Raum.
            </p>
          </div>
        </div>
        <div>
          <BranchenPanels branchen={BRANCHEN.map(({ slug, name, panel, bild, fokus, fokusSchmal }) => ({ slug, name, panel, bild, fokus, fokusSchmal }))} />
        </div>
      </section>

      <section className="ablauf-buehne abschnitt">
        <div className="rahmen">
          <Ablauf />
        </div>
      </section>

      <section className="abschnitt licht-fluss" aria-labelledby="finanzierung">
        <div className="rahmen">
          <h2 id="finanzierung" className="t-titel mb-10 max-w-[20ch]">
            <span className="nur-firma">Vier Wege, einen Fitnessraum zu finanzieren</span>
            <span className="nur-privat">Kaufen oder in Raten zahlen</span>
          </h2>
          <FinanzWahl>
            <p className="mt-4 lg:pl-1.5">
              <Link href="/finanzierung" className="textlink text-graphit">Alle vier Modelle im Vergleich</Link>
            </p>
          </FinanzWahl>
        </div>
      </section>

      <section className="abschnitt" aria-labelledby="geraete">
        <div className="rahmen">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <h2 id="geraete" className="t-titel">Profigeräte von Herstellern mit Service in Deutschland</h2>
            <p className="t-lead self-end text-stahl">
              Wir empfehlen, was zu Raum und Nutzung passt, unabhängig von der Marke. Wichtig ist uns, dass Techniker und Ersatzteile schnell bei Ihnen sind.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <div className="wisch relative aspect-4/3 overflow-hidden lg:aspect-auto lg:min-h-120">
              <Image src={GERAETEGRUPPEN[0].bild} alt={GERAETEGRUPPEN[0].alt} fill sizes="(min-width: 64rem) 60vw, 100vw" className="object-cover object-[100%_50%]" />
            </div>
            <div>
              <ul>
                {MARKEN.map((m) => (
                  <li key={m.name} className="border-b py-4 first:pt-0">
                    <h3 className="t-zwischen">{m.name}</h3>
                    <p className="mt-1 text-stahl">{m.text}</p>
                  </li>
                ))}
              </ul>
              <Link href="/geraete" className={buttonVariants({ variant: "linie", className: "mt-7" })}>Geräte und Marken ansehen</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="licht" aria-labelledby="ansprechpartner">
        <div className="rahmen grid items-end gap-x-16 lg:grid-cols-[1.15fr_1fr]">
          <figure className="order-2 -mx-(--rand) lg:order-1 lg:mx-0 lg:self-stretch">
            <div className="relative aspect-6/5 overflow-hidden lg:aspect-auto lg:h-full lg:min-h-150">
              <Image src="/img/beratung.webp" alt="Handschlag nach einem Beratungsgespräch im Fitnessraum" fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
            </div>
          </figure>
          <div className="order-1 py-(--abschnitt) lg:order-2">
            <h2 id="ansprechpartner" className="t-titel">Ein Ansprechpartner von der Planung bis zur Übergabe</h2>
            <p className="t-lead mt-6 text-stahl">
              Horst Kellner führt die Fitness Leasing GmbH und betreut Projekte persönlich, vom ersten Anruf bis zur Einweisung vor Ort.
            </p>
            <blockquote className="mt-10 border-t border-graphit/25 pt-6">
              <p className="t-zwischen">„Herzlichen Dank, Herr Kellner, für den erstklassigen Fitnessraum!“</p>
              <footer className="mt-2 text-stahl">Familie Schulz, Hotel Alexa</footer>
            </blockquote>
            <a href={FIRMA.telefonLink} className={buttonVariants({ variant: "linie", className: "mt-9" })}>
              <Phone aria-hidden /> {FIRMA.telefon}
            </a>
          </div>
        </div>
      </section>

      <Faq
        fragen={FAQ_START}
        text={<>Ihre Frage ist nicht dabei? <a href="#anfrage" className="textlink text-graphit">Schreiben Sie uns</a></>}
      />
      <Anfrage />
    </ProjektBuehne>
  )
}
