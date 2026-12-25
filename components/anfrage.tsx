"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useId, useRef, useState } from "react"
import { ArrowLeft, Check, LoaderCircle, Mail, Phone } from "lucide-react"

import { KundenWahl } from "@/components/kunden-wahl"
import { Button, buttonVariants } from "@/components/ui/button"
import { WhatsApp } from "@/components/whatsapp"
import {
  alsText, BRANCHEN_WAHL, LAENGE, LEERE_ANFRAGE, MODELL_WAHL, pruefen, RAUM_WAHL, saeubern,
  type Anfrage as Daten, type Fehler, type Kunde, type Textfeld,
} from "@/lib/anfrage"
import { merken, useAuswahl, useKunde } from "@/lib/auswahl"
import { FIRMA } from "@/lib/site"
import { cn } from "@/lib/utils"

const SCHRITTE: { titel: Record<Kunde, string>; felder: (keyof Daten)[] }[] = [
  { titel: { firma: "Ihr Raum", privat: "Ihr Vorhaben" }, felder: ["branche", "raum"] },
  { titel: { firma: "Finanzierung", privat: "Zahlung" }, felder: ["modell"] },
  { titel: { firma: "Kontakt", privat: "Kontakt" }, felder: ["name", "firma", "email", "telefon", "ort", "nachricht"] },
]
type Merkfeld = "raum" | "modell" | "branche"

/** Auswahl als Felder. masse zeichnet die Fläche maßstäblich dazu. */
function Felder({ name, frage, optionen, wert, fehler, masse, setze }: {
  name: string
  frage: string
  optionen: readonly { wert: string; titel: string }[]
  wert: string
  fehler?: string
  masse?: boolean
  setze: (w: string) => void
}) {
  const id = useId()
  return (
    <fieldset aria-describedby={fehler ? id : undefined}>
      <legend className="t-klein">{frage}</legend>
      <div className="rund mt-3 flex flex-wrap bg-estrich p-1">
        {optionen.map((o) => {
          const an = wert === o.wert
          const flaeche = masse ? Number(/(\d+) m²/.exec(o.titel)?.[1] ?? 0) : 0
          return (
            <label
              key={o.wert}
              className={cn(
                "rund-innen relative flex min-w-0 flex-[1_1_40%] cursor-pointer justify-between px-4 leading-tight font-medium transition-colors duration-220 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-graphit",
                masse ? cn("min-h-26 flex-col-reverse py-3 sm:min-h-32", optionen.length > 5 ? "sm:flex-[1_1_30%]" : "sm:flex-[1_1_18%]") : "min-h-14 items-center py-3 sm:flex-[1_1_30%]",
                an ? "bg-laub" : "hover:bg-estrich-tief"
              )}
            >
              <input type="radio" name={name} value={o.wert} checked={an} onChange={() => setze(o.wert)} className="sr-only" />
              {o.titel}
              {masse && (
                // Die Flächen stehen im selben Maßstab nebeneinander
                <span
                  aria-hidden
                  className={cn("block max-w-full border-[1.5px] border-current", !flaeche && "border-dashed opacity-60")}
                  style={{ width: `${Math.sqrt(flaeche || 20) * 0.46}rem`, height: `${Math.sqrt(flaeche || 20) * 0.34}rem` }}
                />
              )}
              <Check aria-hidden data-an={an} className="symbol absolute top-2.5 right-3 size-4.5" />
            </label>
          )
        })}
      </div>
      {fehler && <p id={id} role="alert" className="mt-2 text-sm font-medium text-destructive">{fehler}</p>}
    </fieldset>
  )
}

function Feld({ titel, fehler, optional, mehrzeilig, ...p }: {
  titel: string
  fehler?: string
  optional?: boolean
  mehrzeilig?: boolean
} & React.ComponentProps<"input">) {
  const id = useId()
  const klasse = cn(
    "rund mt-1.5 w-full bg-weiss px-4 text-base shadow-[inset_0_0_0_1px_var(--input)] transition-shadow duration-150 outline-none placeholder:text-stahl focus:shadow-[inset_0_0_0_2px_var(--graphit)]",
    fehler && "shadow-[inset_0_0_0_2px_var(--destructive)] focus:shadow-[inset_0_0_0_2px_var(--destructive)]",
    mehrzeilig ? "min-h-28 resize-y py-3" : "h-13"
  )
  const gemeinsam = { id, className: klasse, "aria-invalid": !!fehler, "aria-describedby": fehler ? `${id}-f` : undefined }
  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {titel}
        {optional && <span className="font-normal text-stahl"> (optional)</span>}
      </label>
      {mehrzeilig ? (
        <textarea {...(p as unknown as React.ComponentProps<"textarea">)} {...gemeinsam} />
      ) : (
        <input {...p} {...gemeinsam} />
      )}
      {mehrzeilig && String(p.value ?? "").length >= (p.maxLength ?? Infinity) && (
        <p role="status" className="mt-1.5 text-sm text-stahl">Mehr als {p.maxLength} Zeichen passen hier nicht hinein. Lange Listen schicken Sie uns gern per E-Mail.</p>
      )}
      {fehler && <p id={`${id}-f`} className="mt-1.5 text-sm font-medium text-destructive">{fehler}</p>}
    </div>
  )
}

// Das Formular ist höher als die Bestätigung: ohne Nachführen läge sie mobil außerhalb des Bildes
const zeigen = (el: HTMLDivElement | null) => {
  if (!el) return
  el.focus({ preventScroll: true })
  const { top, bottom } = el.getBoundingClientRect()
  if (top < 80 || bottom > window.innerHeight) el.scrollIntoView({ block: "start" })
}

const zumKasten = (el: HTMLDivElement | null) => {
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: "nearest" })
}

/** Hält Eingaben beim Blättern zwischen Seiten. Nur im Arbeitsspeicher, weil es persönliche Daten sind. */
let entwurf: { texte: Partial<Daten>; schritt: number } = { texte: {}, schritt: 0 }

type Status = "offen" | "sendet" | "gesendet" | "fehler"

function Formular() {
  const auswahl = useAuswahl()
  const suche = useSearchParams()
  const kunde = useKunde()
  const [texte, setTexte] = useState(entwurf.texte)
  const [schritt, setSchritt] = useState(entwurf.schritt)
  const [zurueck, setZurueck] = useState(false)
  const [fehler, setFehler] = useState<Fehler>({})
  const [status, setStatus] = useState<Status>("offen")
  const form = useRef<HTMLFormElement>(null)
  const falle = useRef<HTMLInputElement>(null)

  useEffect(() => {
    entwurf = status === "gesendet" ? { texte: {}, schritt: 0 } : { texte, schritt }
  }, [texte, schritt, status])

  // Raum, Zahlung und Branche liegen im gemeinsamen Speicher, der letzte Klick auf der Seite gilt.
  // Link-Parameter wie ?raum=50 füllen nur vor.
  const daten: Daten = {
    ...LEERE_ANFRAGE,
    ...texte,
    kunde,
    raum: auswahl.raum ?? suche.get("raum") ?? "",
    modell: auswahl.modell ?? suche.get("modell") ?? "",
    branche: auswahl.branche ?? suche.get("branche") ?? "",
  }
  const fehlerWeg = (k: keyof Daten) => {
    if (fehler[k]) setFehler((f) => ({ ...f, [k]: undefined }))
  }
  const waehle = (k: Merkfeld) => (w: string) => {
    merken({ [k]: w })
    fehlerWeg(k)
  }
  const eingabe = (k: Exclude<Textfeld, Merkfeld>) => ({
    name: k,
    maxLength: LAENGE[k],
    value: daten[k],
    fehler: fehler[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const w = e.target.value
      setTexte((d) => ({ ...d, [k]: w }))
      fehlerWeg(k)
    },
  })

  const zumFehler = () =>
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"], fieldset[aria-describedby] input')?.focus())

  const zuSchritt = (n: number, fehlerhaft = false) => {
    setZurueck(n < schritt)
    setSchritt(n)
    if (fehlerhaft) return zumFehler()
    requestAnimationFrame(() => {
      const f = form.current
      f?.querySelector<HTMLElement>("[data-schritt] legend, [data-schritt] input")?.closest<HTMLElement>("[data-schritt]")?.focus({ preventScroll: true })
      if (f && f.getBoundingClientRect().top < 80) f.scrollIntoView({ block: "start" })
    })
  }

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "sendet") return
    const sauber = saeubern(daten)
    const alle = pruefen(sauber)
    // Auch frühere Schritte prüfen: Die Kundenart lässt sich jederzeit an anderer Stelle umstellen
    const offen = SCHRITTE.findIndex((s, i) => i <= schritt && s.felder.some((k) => alle[k]))
    setFehler(offen < 0 ? {} : Object.fromEntries(Object.entries(alle).filter(([k]) => SCHRITTE[offen].felder.includes(k as keyof Daten))))
    if (offen >= 0) {
      if (offen !== schritt) zuSchritt(offen, true)
      else zumFehler()
      return
    }
    if (schritt < 2) return zuSchritt(schritt + 1)
    setStatus("sendet")
    try {
      const r = await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...sauber, hp_feld: falle.current?.value }),
      })
      if (r.status === 422) {
        const { fehler: f } = (await r.json()) as { fehler: Fehler }
        setFehler(f)
        setStatus("offen")
        const n = SCHRITTE.findIndex((s) => s.felder.some((k) => f[k]))
        if (n >= 0 && n !== schritt) zuSchritt(n, true)
        else zumFehler()
        return
      }
      setStatus(r.ok ? "gesendet" : "fehler")
    } catch {
      setStatus("fehler")
    }
  }

  const mailto = `mailto:${FIRMA.email}?subject=${encodeURIComponent("Anfrage Fitnessraum")}&body=${encodeURIComponent(alsText(saeubern(daten)))}`

  if (status === "gesendet")
    return (
      <div ref={zeigen} tabIndex={-1} role="status" className="rund scroll-mt-24 outline-none flex h-full flex-col justify-center bg-weiss p-6 text-graphit sm:p-10">
        <span className="puls rund bg-laub grid size-16 place-items-center">
          <Check className="size-8 animate-[einblenden_360ms_var(--ease)]" aria-hidden />
        </span>
        <p className="t-zwischen mt-6">Ihre Anfrage ist angekommen.</p>
        <p className="mt-3 max-w-[48ch] text-stahl">
          Sie erhalten innerhalb von 24 Stunden eine Antwort an {daten.email}. Wenn es eilt, erreichen Sie uns unter {FIRMA.telefon}.
        </p>
      </div>
    )

  return (
    <form ref={form} onSubmit={absenden} noValidate className="rund relative scroll-mt-24 bg-weiss p-5 text-graphit sm:p-10">
      <ol className="flex gap-2" aria-label="Fortschritt">
        {SCHRITTE.map((s, i) => (
          <li key={i} className="min-w-0 flex-1" aria-current={i === schritt ? "step" : undefined}>
            <span className={cn("block truncate text-sm", i === schritt ? "font-semibold" : "text-stahl")}>
              {i + 1} {s.titel[kunde]}
            </span>
            <span aria-hidden className="mt-2 block h-1 overflow-hidden rounded-full bg-estrich-tief">
              <span className={cn("block h-full origin-left rounded-full bg-laub transition-transform duration-400 ease-griff", i > schritt && "scale-x-0")} />
            </span>
          </li>
        ))}
      </ol>

      <div key={schritt} data-schritt role="group" aria-label={`Schritt ${schritt + 1} von 3: ${SCHRITTE[schritt].titel[kunde]}`} tabIndex={-1} style={{ "--von": zurueck ? "-24px" : "24px" } as React.CSSProperties} className="mt-8 grid gap-7 outline-none animate-[schritt_260ms_var(--ease)]">
        {schritt === 0 && (
          <>
            <div>
              <p aria-hidden className="t-klein mb-3">Firma oder privat?</p>
              <KundenWahl groesse="gross" />
            </div>
            {kunde === "firma" && (
              <Felder name="branche" frage="Wofür ist der Raum gedacht?" optionen={BRANCHEN_WAHL.map((b) => ({ wert: b, titel: b }))} wert={daten.branche} fehler={fehler.branche} setze={waehle("branche")} />
            )}
            <div key={kunde} className="animate-[auftauchen_240ms_ease-out]">
              <Felder masse name="raum" frage={kunde === "firma" ? "Wie groß ist die Fläche?" : "Was möchten Sie einrichten?"} optionen={RAUM_WAHL[kunde]} wert={daten.raum} fehler={fehler.raum} setze={waehle("raum")} />
            </div>
          </>
        )}
        {schritt === 1 && (
          <>
            <Felder name="modell" frage={kunde === "firma" ? "Wie möchten Sie finanzieren?" : "Wie möchten Sie bezahlen?"} optionen={MODELL_WAHL[kunde]} wert={daten.modell} fehler={fehler.modell} setze={waehle("modell")} />
            <Feld titel="Was sollen wir noch wissen?" optional mehrzeilig placeholder={kunde === "firma" ? "Zum Beispiel Wunschtermin oder vorhandene Geräte" : "Zum Beispiel gewünschte Geräte, Stockwerk oder Budget"} {...eingabe("nachricht")} />
          </>
        )}
        {schritt === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Feld titel="Name" autoComplete="name" {...eingabe("name")} />
            {kunde === "firma" && <Feld titel="Unternehmen" autoComplete="organization" {...eingabe("firma")} />}
            <Feld titel="E-Mail" type="email" inputMode="email" autoComplete="email" {...eingabe("email")} />
            <Feld titel="Telefon" optional type="tel" autoComplete="tel" {...eingabe("telefon")} />
            <Feld titel="PLZ und Ort" optional autoComplete="off" {...eingabe("ort")} />
          </div>
        )}
      </div>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Bitte frei lassen
          <input ref={falle} name="hp_feld" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
        </label>
      </div>

      {status === "fehler" && (
        <div ref={zumKasten} tabIndex={-1} role="alert" className="rund mt-7 scroll-mb-4 bg-estrich p-5 outline-none">
          <p className="font-semibold">Die Anfrage konnte nicht gesendet werden.</p>
          <p className="mt-1 text-stahl">Ihre Angaben sind noch da. Schicken Sie sie per E-Mail oder rufen Sie uns an.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={mailto} className={buttonVariants({ variant: "linie", size: "klein" })}>
              <Mail aria-hidden /> Per E-Mail senden
            </a>
            <a href={FIRMA.telefonLink} className={buttonVariants({ variant: "linie", size: "klein" })}>
              <Phone aria-hidden /> {FIRMA.telefon}
            </a>
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center gap-3">
        {schritt > 0 && (
          <button type="button" onClick={() => zuSchritt(schritt - 1)} className="rund -ml-3 grid size-14 shrink-0 place-items-center transition-colors duration-150 hover:bg-estrich" aria-label="Einen Schritt zurück">
            <ArrowLeft className="size-5" aria-hidden />
          </button>
        )}
        <Button type="submit" size="gross" aria-disabled={status === "sendet"} className="max-sm:flex-1">
          {status === "sendet" && (
            <span className="animate-[einblenden_200ms_var(--ease)]">
              <LoaderCircle className="animate-spin" aria-hidden />
            </span>
          )}
          {schritt < 2 ? "Weiter" : status === "sendet" ? "Wird gesendet" : status === "fehler" ? "Erneut senden" : "Angebot anfordern"}
        </Button>
      </div>
      <p className="mt-5 text-sm text-stahl">
        {schritt < 2
          ? "Drei kurze Schritte, unverbindlich und kostenlos."
          : <>Wir verwenden Ihre Angaben nur, um die Anfrage zu beantworten. Mehr dazu im <Link href="/datenschutz" target="_blank" className="underline underline-offset-2">Datenschutz</Link>.</>}
      </p>
    </form>
  )
}

export function Anfrage({ als: H = "h2", titel = "Angebot anfordern", text }: { als?: "h1" | "h2"; titel?: string; text?: string }) {
  return (
    <section id="anfrage" className="gruen" aria-labelledby="anfrage-titel">
      <div className="rahmen grid gap-8 pt-(--abschnitt) pb-16 lg:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16">
        <div className="max-lg:contents lg:flex lg:flex-col">
          <div>
          <H id="anfrage-titel" className="t-titel">{titel}</H>
          <div className="t-lead mt-5 max-w-[40ch]">
            {text ?? (
              <p className="paar">
                <span className="nur-firma">Sagen Sie uns, was Sie vorhaben. Wir antworten innerhalb von 24 Stunden und klären offene Fragen. Danach bekommen Sie ein Angebot mit Ausstattung und Monatsrate.</span>
                <span className="nur-privat">Sagen Sie uns, welche Geräte Sie suchen und wohin sie sollen. Wir antworten innerhalb von 24 Stunden. Danach bekommen Sie Ihr Angebot.</span>
              </p>
            )}
          </div>
          </div>
          {/* Mobil steht der direkte Kontakt hinter dem Formular, sonst endet der Sprung vom Knopf davor */}
          <div className="max-lg:order-3 lg:mt-10">
              <p className="font-semibold">{FIRMA.inhaber}</p>
              <p >Ihr Ansprechpartner von der Planung bis zur Übergabe</p>
          <div className="mt-4 flex flex-wrap gap-x-7">
            <a href={FIRMA.telefonLink} className="t-klein inline-flex min-h-12 items-center gap-2.5 underline-offset-6 hover:underline">
              <Phone className="size-5" aria-hidden /> {FIRMA.telefon}
            </a>
            <a href={FIRMA.whatsappLink} target="_blank" rel="noreferrer" className="t-klein inline-flex min-h-12 items-center gap-2.5 underline-offset-6 hover:underline">
              <WhatsApp className="size-5" /> WhatsApp
            </a>
          </div>
          <p className="mt-1 text-sm">{FIRMA.zeiten}</p>
          </div>
        </div>
        <Suspense fallback={<div className="rund min-h-120 bg-weiss" />}>
          <Formular />
        </Suspense>
      </div>
    </section>
  )
}
