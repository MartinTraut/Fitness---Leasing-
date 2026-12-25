import { Rechtsseite } from "@/components/rechtsseite"
import { meta } from "@/lib/meta"
import { FIRMA } from "@/lib/site"

export const metadata = meta("Impressum", "Impressum der Fitness Leasing GmbH, Igersheim.", "/impressum")

export default function Impressum() {
  return (
    <Rechtsseite titel="Impressum" pfad="/impressum">
      <p>{FIRMA.name}<br />{FIRMA.strasse}<br />{FIRMA.plz} {FIRMA.ort}<br />Deutschland</p>
      <h2>Vertretung</h2>
      <p>Geschäftsführer: {FIRMA.inhaber}</p>
      <h2>Kontakt</h2>
      <p>Telefon: <a href={FIRMA.telefonLink}>{FIRMA.telefon}</a><br />Mobil: <a href="tel:+4916090763392">{FIRMA.mobil}</a><br />E-Mail: <a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a></p>
      <h2>Register und Steuern</h2>
      <p>Handelsregister: {FIRMA.register}<br />Umsatzsteuer-Identifikationsnummer: {FIRMA.ustId}<br />Steuernummer: {FIRMA.steuernummer}</p>
      <h2>Verantwortlich für den Inhalt</h2>
      <p>{FIRMA.inhaber}, Anschrift wie oben</p>
    </Rechtsseite>
  )
}
