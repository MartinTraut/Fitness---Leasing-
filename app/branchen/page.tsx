import Image from "next/image"
import Link from "next/link"
import { ViewTransition } from "react"

import { Anfrage } from "@/components/anfrage"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { BRANCHEN } from "@/lib/inhalt/branchen"
import { meta } from "@/lib/meta"

const TITEL = "Fitnessräume nach Branche"
const TEXT = "Fitnessräume für Hotels, Firmen, Praxen, Feuerwehr, Polizei und Bundeswehr: Geräte, Flächen und Finanzierung passend zur Nutzung."
const KRUMEN = [{ titel: "Branchen", href: "/branchen" }]
export const metadata = meta(TITEL, TEXT, "/branchen")

export default function Branchen() {
  return (
    <>
      <Schema pfad="/branchen" typ="CollectionPage" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} />
      <Seitenkopf krumen={KRUMEN} titel="Wer trainiert, bestimmt den Raum" text="Sechs Bereiche, für die wir regelmäßig planen. Vereine, Schulen und Wohnanlagen statten wir ebenfalls aus." />
      <section className="abschnitt" aria-label="Branchen">
        <ul className="rahmen grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {BRANCHEN.map((b) => (
            <li key={b.slug}>
              <Link href={`/branchen/${b.slug}`} className="group block">
                <ViewTransition name={`branche-${b.slug}`} share="foto" default="none">
                  <span className="relative block aspect-16/10 overflow-hidden bg-estrich">
                    <Image src={b.bild} alt="" fill sizes="(min-width: 40rem) 50vw, 100vw" style={{ objectPosition: b.fokus }} className="object-cover transition-transform duration-450 ease-griff group-hover:scale-[1.025]" />
                  </span>
                </ViewTransition>
                <h2 className="t-zwischen mt-4 decoration-laub decoration-2 underline-offset-6 group-hover:underline">{b.name}</h2>
                <p className="mt-1 text-stahl">{b.panel}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Anfrage />
    </>
  )
}
