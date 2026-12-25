import { Schema } from "@/components/schema"
import { Brotkrumen } from "@/components/seitenkopf"

export function Rechtsseite({ titel, pfad, children }: { titel: string; pfad: string; children: React.ReactNode }) {
  const krumen = [{ titel, href: pfad }]
  return (
    <div className="rahmen pt-6 pb-(--abschnitt)">
      <Schema pfad={pfad} titel={titel} beschreibung={`${titel} der Fitness Leasing GmbH`} krumen={krumen} />
      <Brotkrumen krumen={krumen} />
      <h1 className="t-titel mt-4 mb-10 hyphens-auto">{titel}</h1>
      <div className="lesen">{children}</div>
    </div>
  )
}
