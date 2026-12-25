"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Box, Grid2x2, Users } from "lucide-react"

import { AnfrageLink } from "@/components/anfrage-link"
import { KundenWahl } from "@/components/kunden-wahl"
import type { Kunde } from "@/lib/anfrage"
import { merken, useAuswahl, useKunde } from "@/lib/auswahl"
import { PREIS_BEDINGUNG, RAEUME_FUER, preisText, type Raum } from "@/lib/inhalt/raeume"
import { cn } from "@/lib/utils"
import type { PlanerSzene } from "./szene"

function useZaehler(ziel: number) {
  const [wert, setWert] = useState(ziel)
  const ist = useRef(ziel)
  useEffect(() => {
    const von = ist.current
    if (von === ziel) return
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches
    const t0 = performance.now()
    let bild = requestAnimationFrame(function lauf(t) {
      const p = ruhig ? 1 : Math.min(1, Math.max(0, (t - t0) / 420))
      ist.current = Math.round((von + (ziel - von) * (1 - Math.pow(1 - p, 3))) / 5) * 5
      if (p === 1) ist.current = ziel
      setWert(ist.current)
      if (p < 1) bild = requestAnimationFrame(lauf)
    })
    return () => cancelAnimationFrame(bild)
  }, [ziel])
  return wert
}

/** Größenregler: klicken, Pfeiltasten oder die Fläche mit dem Finger ziehen. */
function Regler({ raeume, wahl, waehlen, name }: { raeume: Raum[]; wahl: number; waehlen: (i: number) => void; name: string }) {
  const spur = useRef<HTMLDivElement>(null)
  const zug = useRef<{ id: number; x: number; start: number; zieht: boolean } | null>(null)
  const [ort, setOrt] = useState<number | null>(null)
  const ende = raeume.length - 1
  const los = () => {
    zug.current = null
    setOrt(null)
  }
  return (
    <div
      ref={spur}
      className="rund relative grid touch-pan-y grid-cols-4 bg-weiss p-1 shadow-[inset_0_0_0_1px_var(--linie)] select-none"
      onPointerDown={(e) => {
        if (e.button === 0) zug.current = { id: e.pointerId, x: e.clientX, start: wahl, zieht: false }
      }}
      onPointerMove={(e) => {
        // Außerhalb losgelassen, bevor der Zug begann: nicht an der Maus kleben
        if (zug.current && e.buttons === 0) los()
        const z = zug.current
        if (!z || z.id !== e.pointerId || !spur.current) return
        const weg = e.clientX - z.x
        if (!z.zieht) {
          if (Math.abs(weg) < 6) return
          z.zieht = true
          e.currentTarget.setPointerCapture(e.pointerId)
        }
        const roh = z.start + weg / ((spur.current.clientWidth - 8) / raeume.length)
        // Gummiband an beiden Enden
        const drin = Math.min(ende, Math.max(0, roh))
        setOrt(drin + 0.12 * Math.tanh(roh - drin))
        const naechste = Math.round(drin)
        if (naechste !== wahl) waehlen(naechste)
      }}
      onPointerUp={los}
      onPointerCancel={los}
      // Nach dem Ziehen darf der Klick nicht noch einmal wählen
      onClickCapture={(e) => {
        if (ort !== null) e.preventDefault()
      }}
    >
      <span
        aria-hidden
        className={cn("marke rund-innen absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/4)] bg-laub ease-griff", ort === null && "transition-transform duration-300")}
        style={{ transform: `translateX(${(ort ?? wahl) * 100}%)` }}
      />
      {raeume.map((r, i) => (
        <label
          key={r.id}
          className="rund-innen relative flex min-h-12 cursor-pointer items-center justify-center font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-graphit"
        >
          <input type="radio" name={name} value={r.id} className="sr-only" checked={i === wahl} onChange={() => waehlen(i)} />
          {r.flaeche} m²
        </label>
      ))}
    </div>
  )
}

const START = 1

export function RaumPlaner({ kopf }: { kopf: React.ReactNode }) {
  const kunde = useKunde()
  const auswahl = useAuswahl()
  const [grundriss, setGrundriss] = useState(false)
  const [bereit, setBereit] = useState(false)
  const [ohne3d, setOhne3d] = useState(false)
  const [geraet, setGeraet] = useState<{ name: string; anzahl: number } | null>(null)
  const buehne = useRef<HTMLDivElement>(null)
  const schild = useRef<HTMLDivElement>(null)
  const szene = useRef<PlanerSzene | null>(null)
  const zug = useRef<{ x: number; y: number; id: number; zieht: boolean } | null>(null)

  const wahlFuer = (k: Kunde) => {
    const i = RAEUME_FUER[k].findIndex((r) => r.id === auswahl.raum)
    return i < 0 ? START : i
  }
  const raum = RAEUME_FUER[kunde][wahlFuer(kunde)]
  const jetzt = useRef(raum)
  const preis = useZaehler(RAEUME_FUER.firma[wahlFuer("firma")].preis ?? 0)

  // Die Szene folgt der Auswahl, egal ob sie hier, im Formular oder über die Kundenart fällt
  useEffect(() => {
    jetzt.current = raum
    szene.current?.raum(raum.id, raum.masse)
  }, [raum])

  useEffect(() => {
    const el = buehne.current
    if (!el) return
    let weg = false
    const laden = async () => {
      try {
        const { planerSzene } = await import("./szene")
        await document.fonts.ready
        if (weg) return
        const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches
        const s = planerSzene(el, ruhig, {
          bereit: () => setBereit(true),
          verloren: () => setBereit(false),
          geraet: setGeraet,
          ort: (x, y) => {
            if (schild.current) schild.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, calc(-100% - 0.5rem))`
          },
        })
        s.raum(jetzt.current.id, jetzt.current.masse, true)
        szene.current = s
      } catch {
        // Ohne WebGL bleibt das vorgerenderte Bild des Raums stehen.
        if (!weg) setOhne3d(true)
      }
    }
    // Erst Text und Bild, dann das Modell
    const warten =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(laden, { timeout: 1200 })
        : globalThis.setTimeout(laden, 300)
    return () => {
      weg = true
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(warten as number)
      else globalThis.clearTimeout(warten)
      szene.current?.ende()
      szene.current = null
    }
  }, [])

  const umschalten = (an: boolean) => {
    setGrundriss(an)
    szene.current?.ansicht(an)
  }
  const ortIn = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top, b: r.width, h: r.height }
  }
  const loslassen = () => {
    if (zug.current?.zieht) szene.current?.loslassen()
    zug.current = null
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 lg:min-h-[calc(100svh-var(--kopf))] lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,33rem)_minmax(0,1fr)]">
      <div className="order-1 flex flex-col justify-end pt-5 lg:pt-8 lg:pb-7">
        <KundenWahl groesse="gross" className="mb-5 lg:mb-8" />
        {kopf}
      </div>

      <div className="relative order-2 -mx-(--rand) h-[clamp(15rem,70vw,30rem)] lg:order-2 lg:row-span-2 lg:-mr-(--rand) lg:ml-[-5rem] lg:h-auto">
        <div
          ref={buehne}
          className={cn("absolute inset-0 touch-pan-y overflow-clip select-none", !grundriss && bereit && "cursor-grab active:cursor-grabbing")}
          onPointerDown={(e) => {
            if (szene.current && e.button === 0) zug.current = { x: e.clientX, y: e.clientY, id: e.pointerId, zieht: false }
          }}
          onPointerMove={(e) => {
            const s = szene.current
            if (!s) return
            if (zug.current && e.buttons === 0) loslassen()
            const z = zug.current
            if (z?.id === e.pointerId) {
              if (!z.zieht && Math.abs(e.clientX - z.x) > 7 && !grundriss) {
                z.zieht = true
                z.x = e.clientX
                e.currentTarget.setPointerCapture(e.pointerId)
                s.greifen()
              }
              if (z.zieht) s.drehen(-(e.clientX - z.x) * 0.0045)
              return
            }
            // Maus: Kamera folgt, das Gerät unter dem Zeiger hebt sich. Finger: siehe onPointerUp.
            if (e.pointerType !== "mouse") return
            const o = ortIn(e)
            if (!grundriss) s.neigen((o.x / o.b) * 2 - 1, (o.y / o.h) * 2 - 1)
            s.waehlen(o.x, o.y)
          }}
          onPointerUp={(e) => {
            const z = zug.current
            if (z && !z.zieht && e.pointerType !== "mouse" && Math.hypot(e.clientX - z.x, e.clientY - z.y) < 8) {
              const o = ortIn(e)
              szene.current?.waehlen(o.x, o.y)
            }
            loslassen()
          }}
          onPointerCancel={loslassen}
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return
            szene.current?.neigen(0, 0)
            szene.current?.abwaehlen()
          }}
        >
          {(["firma", "privat"] as const).map((k) => {
            const r = RAEUME_FUER[k][wahlFuer(k)]
            return (
              <Image
                key={k}
                src={`/img/planer-${r.id}.webp`}
                alt={`Modell eines Fitnessraums mit ${r.flaeche} m²: ${r.ausstattung.join(", ")}`}
                fill
                preload={k === "firma"}
                loading={k === "privat" ? "eager" : undefined}
                sizes="(min-width: 64rem) 65vw, 100vw"
                draggable={false}
                className={cn("object-contain transition-opacity duration-300", `nur-${k}`, bereit && "opacity-0")}
              />
            )
          })}
          <div ref={schild} aria-hidden className="pointer-events-none absolute top-0 left-0 z-1 will-change-transform">
            {geraet && (
              <span key={geraet.name} className="rund-innen block animate-[einblenden_160ms_var(--ease)] bg-graphit px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-weiss">
                {geraet.anzahl > 1 && `${geraet.anzahl} × `}{geraet.name}
              </span>
            )}
          </div>
        </div>
        <div hidden={ohne3d} className="absolute right-(--rand) flex [&[hidden]]:hidden max-lg:-bottom-1 max-lg:-mr-2.5 lg:top-8" role="group" aria-label="Ansicht">
          {[
            { an: false, name: "3D", Symbol: Box },
            { an: true, name: "Grundriss", Symbol: Grid2x2 },
          ].map(({ an, name, Symbol }) => (
            <button
              key={name}
              type="button"
              aria-pressed={grundriss === an}
              aria-label={name}
              title={name}
              disabled={!bereit}
              onClick={() => umschalten(an)}
              className={cn(
                "relative grid size-12 place-items-center transition-colors duration-200 after:absolute after:inset-x-3 after:bottom-1 after:h-[3px] after:rounded-full after:bg-laub after:transition-[scale] after:duration-250 after:ease-griff",
                grundriss === an ? "text-graphit" : "text-stahl/80 after:scale-x-0 hover:text-graphit"
              )}
            >
              <Symbol className="size-6" strokeWidth={1.75} aria-hidden />
            </button>
          ))}
        </div>
      </div>

      <div className="order-3 pb-8 max-lg:pt-3 lg:pb-10">
        {(["firma", "privat"] as const).map((k) => (
          <fieldset key={k} className={`nur-${k}`}>
            <legend className="sr-only">Ihre Raumgröße</legend>
            <Regler raeume={RAEUME_FUER[k]} wahl={wahlFuer(k)} waehlen={(i) => merken({ raum: RAEUME_FUER[k][i].id })} name={`planer-raum-${k}`} />
          </fieldset>
        ))}

        <div className="mt-4 flex min-h-[clamp(2.9rem,2.6vw+1.9rem,4.95rem)] items-end justify-between gap-4">
          <p className="nur-firma flex items-baseline gap-2">
            <span className="sr-only">
              {raum.flaeche} Quadratmeter ab {preisText(raum.preis ?? 0)} Euro netto im Monat
            </span>
            <span aria-hidden className="font-medium">ab</span>
            <span aria-hidden className="t-zahl">{preisText(preis)} €</span>
            <span aria-hidden className="leading-tight font-medium sm:whitespace-nowrap">netto im Monat</span>
          </p>
          <p className="nur-privat t-zwischen pb-1 sm:text-[1.5rem] sm:whitespace-nowrap">Preis nach Geräteauswahl</p>
          <p className="hidden items-center gap-2 pb-1.5 text-[0.9375rem] whitespace-nowrap text-stahl sm:flex lg:max-xl:hidden">
            <Users className="size-4" aria-hidden />
            {raum.personen} Personen
          </p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
          <AnfrageLink wahl={{ raum: raum.id }} size="gross" className="max-sm:w-full">
            Angebot für {raum.flaeche} m² anfordern
          </AnfrageLink>
        </div>
        <div className="paar mt-4 max-w-[60ch] text-[0.8125rem] leading-snug text-stahl">
          <p className="nur-firma">Planungsbeispiel. {PREIS_BEDINGUNG}</p>
          <p className="nur-privat">
            Planungsbeispiel. Ihr Angebot richtet sich nach Geräten, Lieferort und Aufbau.{" "}
            <AnfrageLink roh wahl={{ raum: "geraet" }} className="textlink text-graphit">Nur ein einzelnes Gerät anfragen</AnfrageLink>
          </p>
        </div>
      </div>
    </div>
  )
}
