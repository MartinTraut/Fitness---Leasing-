import { Rechtsseite } from "@/components/rechtsseite"
import { meta } from "@/lib/meta"
import { FIRMA } from "@/lib/site"

export const metadata = meta("Datenschutz", "Datenschutzhinweise der Fitness Leasing GmbH.", "/datenschutz")

// TODO vor dem Livegang: Text rechtlich prüfen lassen, Hosting-Anbieter und Versanddienst mit
// Anschrift, Auftragsverarbeitung und Drittlandtransfer ergänzen. Die alte Seite /datenschutz
// lieferte nur eine Fehlermeldung, es gab also keinen Text zum Übernehmen.
export default function Datenschutz() {
  return (
    <Rechtsseite titel="Datenschutz" pfad="/datenschutz">
      <h2>Verantwortlich</h2>
      <p>{FIRMA.name}, {FIRMA.strasse}, {FIRMA.plz} {FIRMA.ort}. Telefon {FIRMA.telefon}, E-Mail <a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a>.</p>
      <h2>Aufruf der Website</h2>
      <p>Beim Aufruf verarbeitet der Webserver technisch notwendige Daten, darunter IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp. Das ist nötig, um die Seite auszuliefern und Angriffe abzuwehren (Art. 6 Abs. 1 lit. f DSGVO).</p>
      <h2>Cookies und Analyse</h2>
      <p>Diese Website setzt keine Cookies zu Analyse- oder Werbezwecken und bindet keine Trackingdienste ein. Schriften werden vom eigenen Server geladen. Ob Sie die Ansicht für Firmen oder für Privatkunden gewählt haben, merkt sich nur Ihr Browser (lokaler Speicher). Diese Einstellung hat keinen Bezug zu Ihrer Person und wird erst übertragen, wenn Sie eine Anfrage absenden.</p>
      <h2>Angebotsanfrage</h2>
      <p>Wenn Sie das Formular absenden, verarbeiten wir Ihre Angaben: Firma oder Privatkunde, Vorhaben, Name, E-Mail, bei Firmen das Unternehmen und optional Telefon, Ort und Nachricht. Wir nutzen sie nur, um Ihre Anfrage zu beantworten und ein Angebot zu erstellen (Art. 6 Abs. 1 lit. b DSGVO). Zum Versand der Nachricht setzen wir den Dienst Resend ein.</p>
      <h2>WhatsApp</h2>
      <p>Wenn Sie uns über WhatsApp schreiben, verarbeitet auch der Anbieter WhatsApp Ihre Daten. Eine Verbindung entsteht erst, wenn Sie den Link anklicken. Alternativ erreichen Sie uns per Telefon oder E-Mail.</p>
      <h2>Speicherdauer</h2>
      <p>Wir löschen Anfragen, sobald sie erledigt sind und keine gesetzlichen Aufbewahrungspflichten bestehen.</p>
      <h2>Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>
    </Rechtsseite>
  )
}
