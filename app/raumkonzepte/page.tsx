import Image from "next/image"

import { Ablauf } from "@/components/ablauf"
import { Anfrage } from "@/components/anfrage"
import { AnfrageLink } from "@/components/anfrage-link"
import { Faq } from "@/components/faq"
import { KundenWahl } from "@/components/kunden-wahl"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { buttonVariants } from "@/components/ui/button"
import { FAQ_RAUM } from "@/lib/inhalt/faq"
import { preisText, RAEUME_FUER } from "@/lib/inhalt/raeume"
import { meta } from "@/lib/meta"
import { dienst } from "@/lib/schema"
import { cn } from "@/lib/utils"

const TITEL = "Raumkonzepte: Fitnessraum planen und einrichten"
const TEXT = "Fitnessräume von 30 bis 90 m² und mehr: Planung, Geräteauswahl, Lieferung, Montage und Wartung aus einer Hand, in 10 bis 16 Wochen."
const KRUMEN = [{ titel: "Raumkonzepte", href: "/raumkonzepte" }]
export const metadata = meta(TITEL, TEXT, "/raumkonzepte")

const LEISTUNGEN: { titel: string; text: string; privat?: string; nurFirma?: boolean }[] = [
  { titel: "Beratung", text: "Wir sehen uns Raum, Licht, Zugänge und Boden an und klären, wer dort trainieren wird.", privat: "Per Telefon, Video oder vor Ort klären wir Raum, Zugang und Boden und wer trainieren wird." },
  { titel: "2D- und 3D-Planung", text: "Die 2D-Planung gehört zur Beratung. Eine 3D-Visualisierung ist gegen Aufpreis möglich und wird bei Umsetzung häufig angerechnet." },
  { titel: "Lieferung und Montage", text: "Transport, Aufbau, Ausrichtung und Funktionsprüfung durch unsere Montageteams in Deutschland, Österreich und der Schweiz.", privat: "Den Umfang legen wir im Angebot fest, passend zu Stockwerk und Zugang." },
  { titel: "Einweisung", text: "Ausführliche Übergabe an jedem Gerät, auf Wunsch mit eigener Schulung für Ihr Team.", nurFirma: true },
  { titel: "Wartung", text: "In der Regel alle 18 bis 24 Monate, auf Wunsch als Teil der Monatsrate.", nurFirma: true },
  { titel: "Alte Geräte", text: "Wir kümmern uns um die Entsorgung oder den Verkauf Ihrer vorhandenen Einrichtung." },
]

export default function Raumkonzepte() {
  return (
    <>
      <Schema pfad="/raumkonzepte" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} faq={FAQ_RAUM} mehr={[dienst("/raumkonzepte", "Planung und Einrichtung von Fitnessräumen", TEXT)]} />
      <Seitenkopf krumen={KRUMEN} titel="Fitnessräume, die zu Fläche und Nutzung passen" text={<>Planen Sie 8 bis 10 m² pro Person ein, die gleichzeitig trainiert. Daraus ergeben sich Größe, Geräte und <span className="nur-firma">Monatsrate</span><span className="nur-privat">Preis</span>.</>} bild={{ src: "/img/gewoelbe.webp", alt: "Langer Fitnessraum in einem Backsteingewölbe" }}>
        <KundenWahl groesse="gross" className="w-full" />
        <a href="#anfrage" className={buttonVariants({ size: "gross" })}>Raum anfragen</a>
      </Seitenkopf>

      <section className="abschnitt" aria-label="Raumgrößen">
        {(["firma", "privat"] as const).map((k) => (
        <ul key={k} className={`nur-${k} rahmen grid gap-(--abschnitt)`}>
          {RAEUME_FUER[k].map((r, i) => (
            <li key={r.id} className="grid items-center gap-x-14 gap-y-7 lg:grid-cols-12">
              <div className={`wisch relative aspect-2/1 overflow-hidden bg-estrich lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={r.bild} alt={r.bildAlt} fill sizes="(min-width: 64rem) 58vw, 100vw" className={r.preis ? "object-cover" : "object-contain p-3"} />
              </div>
              <div className="lg:col-span-5">
                <h2>
                  <span className="t-titel block">{r.flaeche} m²</span>{" "}
                  <span className="t-zwischen mt-1 block text-stahl">für {r.personen} Personen</span>
                </h2>
                <p className="mt-4 text-stahl">{r.text}</p>
                <p className="mt-4">{r.ausstattung.join(", ")}</p>
                <p className="mt-6 font-medium">
                  {r.preis ? <>ab <span className="t-zwischen">{preisText(r.preis)} €</span> netto im Monat</> : <span className="t-klein">Preis nach Geräteauswahl</span>}
                </p>
                <p className="mt-4">
                  <AnfrageLink wahl={{ raum: r.id }} variant="linie">Angebot für {r.flaeche} m²</AnfrageLink>
                </p>
              </div>
            </li>
          ))}
        </ul>
        ))}
      </section>

      <section className="abschnitt licht-fluss" aria-labelledby="leistungen">
        <div className="rahmen">
          <h2 id="leistungen" className="t-titel max-w-[20ch]">Was wir übernehmen</h2>
          <dl className="mt-10 grid gap-x-16 sm:grid-cols-2">
            {LEISTUNGEN.map((l) => (
              <div key={l.titel} className={cn("border-t border-graphit/25 py-6", l.nurFirma && "nur-firma")}>
                <dt className="t-klein">{l.titel}</dt>
                <dd className="mt-1.5 max-w-[52ch] text-stahl">{l.privat ? <><span className="nur-firma">{l.text}</span><span className="nur-privat">{l.privat}</span></> : l.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ablauf-buehne abschnitt"><div className="rahmen"><Ablauf /></div></section>
      <div className="licht-fluss"><Faq fragen={FAQ_RAUM} titel="Fragen zur Planung" /></div>
      <Anfrage />
    </>
  )
}
