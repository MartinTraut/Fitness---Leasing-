import Link from "next/link"

import { Anfrage } from "@/components/anfrage"
import { Faq } from "@/components/faq"
import { KundenWahl } from "@/components/kunden-wahl"
import { Preisliste } from "@/components/preisliste"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { FAQ_FINANZ, FAQ_START } from "@/lib/inhalt/faq"
import { PREIS_BEDINGUNG } from "@/lib/inhalt/raeume"
import { meta } from "@/lib/meta"
import { dienst } from "@/lib/schema"

const TITEL = "Preise: Fitnessraum leasen ab 190 € im Monat"
const TEXT = "Monatsraten für Fitnessräume mit 30, 50, 70 und 90 m². Netto, bei Leasing oder Mietkauf über 54 Monate, nur für Gewerbekunden."
const KRUMEN = [{ titel: "Preise", href: "/preise" }]
const FAQ = [FAQ_START[0], FAQ_START[3], FAQ_FINANZ[2], FAQ_FINANZ[1], FAQ_START[7]]
export const metadata = meta(TITEL, TEXT, "/preise")

export default function Preise() {
  return (
    <>
      <Schema pfad="/preise" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} faq={FAQ} mehr={[dienst("/preise", "Fitnessraum zur Monatsrate", TEXT)]} />
      <Seitenkopf
        krumen={KRUMEN}
        titel={<span className="paar"><span className="nur-firma">Was ein Fitnessraum im Monat kostet</span><span className="nur-privat">Was ein Fitnessraum zuhause braucht</span></span>}
        text={
          <span className="paar">
            <span className="nur-firma">Vier Raumgrößen als Orientierung. Den genauen Betrag bestimmen Geräteauswahl, Laufzeit und Servicepaket.</span>
            <span className="nur-privat">Vier Raumgrößen als Orientierung. Der Preis hängt von den Geräten ab und steht in Ihrem Angebot.</span>
          </span>
        }
      >
        <KundenWahl groesse="gross" className="w-full" />
      </Seitenkopf>
      <section className="abschnitt">
        <div className="rahmen">
          <Preisliste kunde="firma" />
          <Preisliste kunde="privat" />
          <p className="nur-firma mt-6 max-w-[72ch] text-stahl">
            {PREIS_BEDINGUNG} Die Bilder zeigen Planungsbeispiele. <Link href="/finanzierung" className="textlink text-graphit">Leasing, Miete, Mietkauf und Kauf vergleichen</Link>
          </p>
          <p className="nur-privat mt-6 max-w-[72ch] text-stahl">
            Die Bilder zeigen Planungsbeispiele. Einzelne Geräte bekommen Sie ebenfalls. <Link href="/finanzierung" className="textlink text-graphit">Kauf und Ratenzahlung ansehen</Link>
          </p>
        </div>
      </section>
      <div className="licht-fluss"><Faq fragen={FAQ} titel="Fragen zu Preisen" /></div>
      <Anfrage />
    </>
  )
}
