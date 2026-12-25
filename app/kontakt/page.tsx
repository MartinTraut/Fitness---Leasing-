import { Anfrage } from "@/components/anfrage"
import { Brotkrumen } from "@/components/seitenkopf"
import { Schema } from "@/components/schema"
import { meta } from "@/lib/meta"
import { FIRMA } from "@/lib/site"

const TITEL = "Kontakt und Angebot"
const TEXT = "Angebot für Ihren Fitnessraum anfordern: per Formular, Telefon 07931 992 98 34 oder WhatsApp. Antwort innerhalb von 24 Stunden."
const KRUMEN = [{ titel: "Kontakt", href: "/kontakt" }]
export const metadata = meta(TITEL, TEXT, "/kontakt")

export default function Kontakt() {
  return (
    <>
      <Schema pfad="/kontakt" typ="ContactPage" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} />
      <div className="rahmen py-2"><Brotkrumen krumen={KRUMEN} /></div>
      <Anfrage als="h1" />
      <section className="abschnitt" aria-label="Kontaktdaten">
        <dl className="rahmen grid gap-10 sm:grid-cols-2 lg:grid-cols-4 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_dt]:font-semibold">
          <div><dt>Telefon</dt><dd><a href={FIRMA.telefonLink} className="t-klein">{FIRMA.telefon}</a></dd></div>
          <div><dt>Mobil und WhatsApp</dt><dd><a href={FIRMA.whatsappLink} className="t-klein" target="_blank" rel="noreferrer">{FIRMA.mobil}</a></dd></div>
          <div><dt>E-Mail</dt><dd><a href={`mailto:${FIRMA.email}`} className="t-klein">{FIRMA.email}</a></dd></div>
          <div><dt>Adresse</dt><dd className="mt-2 text-stahl">{FIRMA.name}<br />{FIRMA.strasse}<br />{FIRMA.plz} {FIRMA.ort}</dd></div>
        </dl>
      </section>
    </>
  )
}
