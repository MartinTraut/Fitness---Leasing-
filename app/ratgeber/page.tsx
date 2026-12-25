import Image from "next/image"
import Link from "next/link"
import { ViewTransition } from "react"

import { Anfrage } from "@/components/anfrage"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { ARTIKEL } from "@/lib/inhalt/ratgeber"
import { datum } from "@/lib/datum"
import { meta } from "@/lib/meta"

const TITEL = "Ratgeber: Gesundheit und Bewegung im Unternehmen"
const TEXT = "Artikel von Horst Kellner über Bewegung am Arbeitsplatz, betriebliches Gesundheitsmanagement und Resilienz."
const KRUMEN = [{ titel: "Ratgeber", href: "/ratgeber" }]
export const metadata = meta(TITEL, TEXT, "/ratgeber")

export default function Ratgeber() {
  return (
    <>
      <Schema pfad="/ratgeber" typ="CollectionPage" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} />
      <Seitenkopf krumen={KRUMEN} titel="Bewegung und Gesundheit im Unternehmen" text="Hintergründe für alle, die Firmenfitness einführen oder ausbauen möchten." />
      <section className="abschnitt" aria-label="Artikel">
        <ul className="rahmen grid gap-14">
          {ARTIKEL.map((a) => (
            <li key={a.slug}>
              <Link href={`/ratgeber/${a.slug}`} className="group grid items-center gap-x-12 gap-y-5 lg:grid-cols-2">
                <ViewTransition name={`artikel-${a.slug}`} share="foto" default="none">
                  <span className="relative block aspect-16/10 overflow-hidden bg-estrich">
                    <Image src={a.bild} alt="" fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover transition-transform duration-450 ease-griff group-hover:scale-[1.025]" />
                  </span>
                </ViewTransition>
                <div>
                  <h2 className="t-zwischen decoration-laub decoration-2 underline-offset-6 group-hover:underline">{a.titel}</h2>
                  <p className="mt-3 text-stahl">{a.kurz}</p>
                  <p className="mt-3 text-sm text-stahl"><time dateTime={a.datum}>{datum(a.datum)}</time></p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Anfrage />
    </>
  )
}
