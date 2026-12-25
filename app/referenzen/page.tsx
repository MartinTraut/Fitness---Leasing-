import Image from "next/image"

import { Anfrage } from "@/components/anfrage"
import { ProjektBuehne } from "@/components/projekte"
import { ReferenzRaster } from "@/components/referenz-raster"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { REFERENZEN, WEITERE_KUNDEN } from "@/lib/inhalt/referenzen"
import { meta } from "@/lib/meta"
import { absolut } from "@/lib/schema"

const TITEL = "Referenzen: Fitnessräume in Hotels und Firmen"
const TEXT = "Ausgeführte Fitnessräume in Deutschland, Österreich, der Schweiz, Südtirol und Luxemburg: Hotels, Firmen, Bildungseinrichtungen und Feuerwachen."
const KRUMEN = [{ titel: "Referenzen", href: "/referenzen" }]
export const metadata = meta(TITEL, TEXT, "/referenzen")

export default function Referenzen() {
  return (
    <ProjektBuehne>
      <Schema pfad="/referenzen" typ="CollectionPage" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} mehr={[{
        "@type": "ItemList",
        "@id": `${absolut("/referenzen")}#liste`,
        itemListElement: REFERENZEN.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: `${r.name}, ${r.ort}` })),
      }]} />
      <Seitenkopf krumen={KRUMEN} titel="Fitnessräume, die im Einsatz sind" text={`${REFERENZEN.length} ausgewählte Projekte aus über 20 Jahren, vom Bergdorf in der Schweiz bis zum Wohnturm in Berlin.`} />
      <section className="pt-10 pb-(--abschnitt)" aria-label="Projekte">
        <div className="rahmen"><h2 className="sr-only">Ausgewählte Projekte</h2><ReferenzRaster filter /></div>
      </section>
      <section className="licht" aria-labelledby="mokni">
        <div className="rahmen grid items-center gap-x-16 lg:grid-cols-2">
          <div className="relative -mx-(--rand) aspect-6/5 overflow-hidden lg:mx-0">
            <Image src="/img/mokni-kellner-hofmann.webp" alt="Fünf Personen im neuen Fitnessbereich des Palais Hotel Mokni" fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="py-12 lg:py-16">
            <h2 id="mokni" className="t-titel">Besuch bei Familie Mokni in Bad Wildbad</h2>
            <p className="t-lead mt-5 max-w-[46ch] text-stahl">Aus dem ehemaligen Restaurant des Palais Hotels wurde ein Trainingsraum. Nach der Fertigstellung haben wir ihn gemeinsam mit den Gastgebern besichtigt.</p>
            <p className="mt-6 max-w-[52ch] text-stahl">Im Bild: Selim Mokni und Familie Mokni mit Alexandra Hofmann und Horst Kellner von der Fitness Leasing GmbH.</p>
          </div>
        </div>
      </section>
      <section className="abschnitt" aria-labelledby="weitere">
        <div className="rahmen">
          <h2 id="weitere" className="t-klein">Außerdem haben wir gearbeitet für</h2>
          <p className="t-zwischen mt-4 max-w-[60ch] leading-[1.4]">{WEITERE_KUNDEN.join(", ")}</p>
        </div>
      </section>
      <Anfrage />
    </ProjektBuehne>
  )
}
