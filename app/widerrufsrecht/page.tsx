import { Rechtsseite } from "@/components/rechtsseite"
import { WIDERRUF } from "@/lib/inhalt/widerruf"
import { meta } from "@/lib/meta"

export const metadata = meta("Widerrufsrecht", "Widerrufsbelehrung und Muster-Widerrufsformular der Fitness Leasing GmbH.", "/widerrufsrecht")

const UEBERSCHRIFT = ["Widerrufsbelehrung", "Folgen des Widerrufs", "Muster Widerrufsformular", "Ausschluss des Widerrufsrechts"]

export default function Widerrufsrecht() {
  return (
    <Rechtsseite titel="Widerrufsrecht" pfad="/widerrufsrecht">
      {WIDERRUF.map((t, i) => (UEBERSCHRIFT.includes(t) ? <h2 key={i}>{t}</h2> : <p key={i} className="wrap-anywhere">{t}</p>))}
    </Rechtsseite>
  )
}
