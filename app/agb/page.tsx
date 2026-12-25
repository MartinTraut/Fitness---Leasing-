import { Rechtsseite } from "@/components/rechtsseite"
import { AGB } from "@/lib/inhalt/agb"
import { meta } from "@/lib/meta"

export const metadata = meta("Allgemeine Geschäftsbedingungen", "AGB der Fitness Leasing GmbH.", "/agb")

export default function Agb() {
  return (
    <Rechtsseite titel="Allgemeine Geschäftsbedingungen" pfad="/agb">
      {AGB.map((a) => (
        <section key={a.titel}>
          <h2>{a.titel}</h2>
          {a.absaetze.map((t, i) => <p key={i}>{t}</p>)}
        </section>
      ))}
    </Rechtsseite>
  )
}
