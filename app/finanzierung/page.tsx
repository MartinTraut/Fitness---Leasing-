import { Anfrage } from "@/components/anfrage"
import { Faq } from "@/components/faq"
import { FinanzWahl } from "@/components/finanz-wahl"
import { KundenWahl } from "@/components/kunden-wahl"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { FAQ_FINANZ } from "@/lib/inhalt/faq"
import { MODELLE } from "@/lib/inhalt/finanzierung"
import { meta } from "@/lib/meta"
import { dienst } from "@/lib/schema"

const TITEL = "Fitnessgeräte leasen, mieten oder per Mietkauf"
const TEXT = "Leasing, Miete, Mietkauf und Kauf von Fitnessgeräten im Vergleich: Liquidität, Eigentum, Steuer, Bilanz und Laufzeit für Gewerbekunden."
const KRUMEN = [{ titel: "Finanzierung", href: "/finanzierung" }]
export const metadata = meta(TITEL, TEXT, "/finanzierung", "/img/beratung.webp")

const ZEILEN = [
  ["Liquidität", "liquiditaet"], ["Eigentum", "eigentum"], ["Steuer", "steuer"], ["Bilanz", "bilanz"], ["Laufzeit", "laufzeit"], ["Vertragsende", "ende"], ["Passt für", "passt"],
] as const

export default function Finanzierung() {
  return (
    <>
      <Schema pfad="/finanzierung" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} faq={FAQ_FINANZ} mehr={[dienst("/finanzierung", "Leasing, Miete und Mietkauf von Fitnessgeräten", TEXT)]} />
      <Seitenkopf
        krumen={KRUMEN}
        titel={<span className="paar"><span className="nur-firma">Leasing, Miete, Mietkauf oder Kauf</span><span className="nur-privat">Kaufen oder in Raten zahlen</span></span>}
        text={
          <span className="paar">
            <span className="nur-firma">Entscheidend ist, was Ihnen wichtig ist: freies Kapital, kurze Bindung oder Eigentum. Wir arbeiten mit mehreren etablierten Leasingbanken zusammen.</span>
            <span className="nur-privat">Leasing und Mietkauf gibt es nur für Gewerbekunden. Privat kaufen Sie die Geräte direkt oder zahlen sie in Raten.</span>
          </span>
        }
        bild={{ src: "/img/beratung.webp", alt: "Handschlag nach einem Beratungsgespräch im Fitnessraum", fokus: "45% 50%" }}
      >
        <KundenWahl groesse="gross" className="w-full" />
      </Seitenkopf>
      <section className="abschnitt licht-fluss" aria-label="Passendes Modell finden">
        <div className="rahmen"><h2 className="sr-only">Passendes Modell finden</h2><FinanzWahl /></div>
      </section>
      <section className="nur-firma abschnitt" aria-labelledby="vergleich">
        <div className="rahmen">
          <h2 id="vergleich" className="t-titel">Alle Modelle nebeneinander</h2>
          <div className="mt-10 max-lg:hidden">
            <table className="w-full table-fixed text-left align-top">
              <thead>
                <tr className="border-b border-graphit">
                  <td className="w-[12%]" />
                  {MODELLE.map((m) => <th key={m.id} scope="col" className="t-zwischen pr-6 pb-4">{m.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {ZEILEN.map(([t, k]) => (
                  <tr key={k} className="border-b align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold">{t}</th>
                    {MODELLE.map((m) => <td key={m.id} className="py-4 pr-6 text-stahl">{m[k]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-10 lg:hidden">
            {ZEILEN.map(([t, k]) => (
              <div key={k}>
                <h3 className="t-zwischen">{t}</h3>
                <dl className="mt-3 border-t border-graphit">
                  {MODELLE.map((m) => (
                    <div key={m.id} className="grid grid-cols-[6rem_1fr] gap-3 border-b py-3">
                      <dt className="font-semibold">{m.name}</dt>
                      <dd className="text-stahl">{m[k]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[70ch] text-sm text-stahl">
            Allgemeine Übersicht, keine Steuerberatung. Die verbindliche Einordnung für Ihr Unternehmen trifft Ihre Steuerberatung.
          </p>
        </div>
      </section>
      <div><Faq fragen={FAQ_FINANZ} titel="Fragen zur Finanzierung" /></div>
      <Anfrage />
    </>
  )
}
