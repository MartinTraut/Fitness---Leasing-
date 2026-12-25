# Fitness Leasing – Website

Relaunch von fitness-leasing.com mit Next.js 16 (App Router), React 19, Tailwind 4 und three.js.
Strategie, Annahmen und offene Punkte stehen im internen Projektbrief, der nicht im Repository liegt.

## Starten

```bash
npm install
cp .env.example .env.local   # Werte eintragen
npm run dev                  # http://localhost:3000
```

Vor jeder Übergabe: `npm run typecheck`, `npm run lint`, `npm run build`.

## Umgebungsvariablen

| Variable | Zweck |
| --- | --- |
| `RESEND_API_KEY` | Versand der Anfragen über Resend |
| `ANFRAGE_TO` | Empfänger der Anfragen |
| `ANFRAGE_FROM` | Absender mit bei Resend bestätigter Domain |
| `NEXT_PUBLIC_SITE_URL` | Öffentliche Adresse für Canonicals, Sitemap und JSON-LD |

Fehlt eine der drei Versandvariablen, antwortet `/api/anfrage` mit 503. Das Formular zeigt dann
E-Mail und Telefon als Ausweichweg und behält alle Eingaben.

## Aufbau

- `app/` Seiten, `api/anfrage`, Sitemap, Robots
- `components/` Bausteine, `components/planer/` 3D-Raumplaner
- `lib/inhalt/` alle Texte, Preise, Referenzen und Fragen
- `lib/auswahl.ts` Kundenart und gewählter Raum, einzige Quelle für Planer und Formular
- `lib/site.ts` Firmendaten, `lib/schema.ts` JSON-LD
- `next.config.ts` Weiterleitungen der alten Adressen (`/de/...`), Sicherheits-Header

## Firma und Privat

Beide Textfassungen stehen im HTML. `lib/kunde-skript.ts` setzt `data-kunde` vor dem ersten Bild an `<html>`,
CSS zeigt dann `.nur-firma` oder `.nur-privat`. In Bausteinen mit eigener Logik liefert `useKunde()` den Wert.
