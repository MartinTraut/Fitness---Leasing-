import Image from "next/image"

import { Anfrage } from "@/components/anfrage"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { meta } from "@/lib/meta"

const TITEL = "Über uns: Fitnessraumplaner aus Igersheim"
const TEXT = "Seit über 20 Jahren planen und richten wir Fitnessräume ein, ohne Herstellerbindung. Geführt von Horst Kellner, Sitz in Igersheim bei Bad Mergentheim."
const KRUMEN = [{ titel: "Über uns", href: "/ueber-uns" }]
export const metadata = meta(TITEL, TEXT, "/ueber-uns", "/img/legere-luxemburg.webp")

const PUNKTE = [
  { titel: "Ohne Herstellerbindung", text: "Wir empfehlen Geräte nach Nutzung, Fläche und Budget. Kein Hersteller gibt uns vor, was wir verkaufen." },
  { titel: "Projekt statt Warenkorb", text: "Jeder Raum wird einzeln geplant. Deshalb finden Sie bei uns Beispiele statt eines Shops. Monatsraten gelten für Gewerbekunden, Privatkunden erhalten ein eigenes Angebot." },
  { titel: "Alles aus einer Hand", text: "Planung, Finanzierung, Lieferung, Montage, Einweisung und Wartung laufen über einen Ansprechpartner." },
  { titel: "DEHOGA-Partner", text: "In Baden-Württemberg sind wir Partner des Hotel- und Gaststättenverbands und haben beide DEHOGA-Campus ausgestattet." },
]

export default function UeberUns() {
  return (
    <>
      <Schema pfad="/ueber-uns" typ="AboutPage" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} />
      <Seitenkopf krumen={KRUMEN} titel="Seit über 20 Jahren richten wir Fitnessräume ein" text="Die Fitness Leasing GmbH sitzt in Igersheim bei Bad Mergentheim. Horst Kellner führt das Unternehmen und begleitet Projekte vom ersten Gespräch bis zur Übergabe." />
      <section className="abschnitt">
        <div className="rahmen grid gap-x-16 gap-y-10 lg:grid-cols-[1.2fr_1fr]">
          <figure>
            <div className="wisch relative aspect-3/2 lg:aspect-5/4 overflow-hidden">
              <Image src="/img/legere-luxemburg.webp" alt="Heller Fitnessraum mit Laufband, Crosstrainer und Hantelbereich im Légère Hotel Luxemburg" fill loading="eager" sizes="(min-width: 64rem) 55vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-stahl">Von uns eingerichtet: der Fitnessraum im Légère Hotel Luxemburg.</figcaption>
          </figure>
          <dl>
            {PUNKTE.map((p) => (
              <div key={p.titel} className="border-b py-6 first:pt-0">
                <dt className="t-zwischen">{p.titel}</dt>
                <dd className="mt-2 text-stahl">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Anfrage />
    </>
  )
}
