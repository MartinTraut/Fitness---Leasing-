import { GrundrissPlan } from "@/components/grundriss-plan"
import { cn } from "@/lib/utils"

type Text = string | { firma: string; privat: string }
const SCHRITTE: { titel: string; zeit: Text; text: Text; nurFirma?: boolean }[] = [
  { titel: "Gespräch", zeit: "Antwort innerhalb von 24 Stunden", text: "Per Telefon, Video oder bei Ihnen vor Ort klären wir Nutzung, Fläche und Budget." },
  {
    titel: "Angebot",
    zeit: "Nach dem Gespräch",
    text: {
      firma: "Sie bekommen eine Geräteauswahl und die Monatsrate, auf Wunsch mehrere Varianten im Vergleich.",
      privat: "Sie bekommen eine Geräteauswahl mit Preis, auf Wunsch mehrere Varianten im Vergleich.",
    },
  },
  { titel: "Planung", zeit: "Vor der Bestellung", text: "Die 2D-Planung zeigt, was wohin passt. Eine 3D-Ansicht gibt es auf Wunsch gegen Aufpreis." },
  {
    titel: "Montage",
    zeit: "Zum vereinbarten Termin",
    text: {
      firma: "Unsere Montageteams liefern, bauen auf, prüfen jede Funktion und weisen Ihr Team ein.",
      // TODO: Lieferung und Aufbau in Privathaushalten mit dem Kunden klären. Die AGB nennen Lieferung bis Bordsteinkante.
      privat: "Den Umfang von Lieferung und Aufbau legen wir im Angebot fest, passend zu Stockwerk und Zugang.",
    },
  },
  { titel: "Betrieb", zeit: "Alle 18 bis 24 Monate", text: "Regelmäßige Wartung hält die Geräte sicher. Sie kann schon in der Rate enthalten sein.", nurFirma: true },
]

const Je = ({ t }: { t: Text }) =>
  typeof t === "string" ? t : (
    <>
      <span className="nur-firma">{t.firma}</span>
      <span className="nur-privat">{t.privat}</span>
    </>
  )

export function Ablauf() {
  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
      <div className="lg:sticky lg:top-[calc(var(--kopf)+3rem)] lg:self-start">
        <h2 className="t-titel">
          <span className="nur-firma">Vom leeren Raum zur ersten Trainingsstunde in 10 bis 16 Wochen</span>
          <span className="nur-privat">Vom leeren Zimmer zur ersten Trainingsstunde</span>
        </h2>
        <div className="mt-10 max-w-140 text-stahl">
          <GrundrissPlan />
        </div>
      </div>
      <ol className="ablauf-schritte lg:pt-3">
        {SCHRITTE.map((s, i) => (
          <li key={s.titel} className={cn("grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-4 border-t border-graphit/25 py-7 first:border-0 first:pt-0 lg:py-10", s.nurFirma && "nur-firma")}>
            <span className="t-zwischen text-stahl">{i + 1}</span>
            <div>
              <h3 className="t-zwischen">{s.titel}</h3>
              <p className="mt-1 font-medium"><Je t={s.zeit} /></p>
              <p className="mt-3 max-w-[46ch] text-stahl"><Je t={s.text} /></p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
