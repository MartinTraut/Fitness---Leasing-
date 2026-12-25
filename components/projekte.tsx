"use client"

import Image from "next/image"
import { createContext, use, useCallback, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react"

import { REFERENZEN, type Referenz } from "@/lib/inhalt/referenzen"
import { cn } from "@/lib/utils"

/** Ein Projektfoto lässt sich überall gleich öffnen: Das Bild wächst zur Projektansicht,
 *  dort blättert man per Wischen, Pfeil oder Taste. */
export const ProjektOeffnen = createContext<(id: string, reihe: string[], bild: HTMLElement) => void>(() => {})

const wechsel = (tu: () => void) => {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tu()
    return Promise.resolve()
  }
  document.documentElement.dataset.projekt = ""
  const v = document.startViewTransition(tu)
  return v.finished.finally(() => delete document.documentElement.dataset.projekt)
}

export function ProjektBuehne({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const spur = useRef<HTMLDivElement>(null)
  const quelle = useRef<HTMLElement | null>(null)
  const zug = useRef<{ x: number; y: number; dx: number } | null>(null)
  const [reihe, setReihe] = useState<Referenz[]>([])
  const [n, setN] = useState(0)
  const aktuell = reihe[n]

  const oeffnen = useCallback((id: string, ids: string[], bild: HTMLElement) => {
    const liste = ids.map((i) => REFERENZEN.find((r) => r.id === i)).filter((r) => r !== undefined)
    quelle.current = bild
    bild.style.viewTransitionName = "projektbild"
    wechsel(() => {
      bild.style.viewTransitionName = ""
      flushSync(() => {
        setReihe(liste)
        setN(ids.indexOf(id))
      })
      dialog.current?.showModal()
    })
  }, [])

  const schliessen = () => {
    const bild = quelle.current
    wechsel(() => {
      dialog.current?.close()
      if (bild) bild.style.viewTransitionName = "projektbild"
    }).then(() => {
      if (bild) bild.style.viewTransitionName = ""
    })
  }

  const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches
  const blaettern = useCallback(
    (d: 1 | -1) => {
      const el = spur.current
      const neu = n + d
      const von = zug.current?.dx ?? 0
      if (neu < 0 || neu >= reihe.length) {
        if (!ruhig()) el?.animate([{ translate: `${von || -d * 22}px` }, { translate: "0px" }], { duration: 380, easing: "cubic-bezier(0.22,1,0.36,1)" })
        return
      }
      setN(neu)
      if (!ruhig())
        el?.animate(
          [{ translate: `${d * 70}px`, opacity: 0.2 }, { translate: "0px", opacity: 1 }],
          { duration: 300, easing: "cubic-bezier(0.22,1,0.36,1)" }
        )
    },
    [n, reihe.length]
  )

  useEffect(() => {
    const el = dialog.current
    const taste = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") blaettern(1)
      if (e.key === "ArrowLeft") blaettern(-1)
    }
    el?.addEventListener("keydown", taste)
    return () => el?.removeEventListener("keydown", taste)
  }, [blaettern])

  const los = () => {
    const z = zug.current
    const el = spur.current
    if (!z || !el) return
    el.style.translate = ""
    const d = z.dx < 0 ? 1 : -1
    if (Math.abs(z.dx) > 56) blaettern(d)
    else if (z.dx && !ruhig()) el.animate([{ translate: `${z.dx}px` }, { translate: "0px" }], { duration: 260, easing: "cubic-bezier(0.22,1,0.36,1)" })
    zug.current = null
  }

  const knopf = "rund grid size-12 place-items-center transition-colors duration-150 hover:bg-estrich aria-disabled:opacity-40"
  return (
    <ProjektOeffnen value={oeffnen}>
      {children}
      <dialog
        ref={dialog}
        aria-label={aktuell ? `Projekt ${aktuell.name}` : "Projekt"}
        onCancel={(e) => {
          e.preventDefault()
          schliessen()
        }}
        onClick={(e) => e.target === e.currentTarget && schliessen()}
        className="m-auto max-h-dvh w-full max-w-[68rem] overflow-y-auto overscroll-contain bg-weiss text-graphit backdrop:bg-graphit/80 max-lg:mb-0"
      >
        {aktuell && (
          <div className="grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            <div
              className="relative aspect-4/3 touch-pan-y overflow-hidden bg-estrich select-none lg:aspect-auto lg:min-h-[32rem]"
              onPointerDown={(e) => {
                if (e.button !== 0) return
                zug.current = { x: e.clientX, y: e.clientY, dx: 0 }
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (zug.current && e.buttons === 0) return los()
                const z = zug.current
                if (!z || !spur.current) return
                const roh = e.clientX - z.x
                const rand = (roh > 0 && n === 0) || (roh < 0 && n === reihe.length - 1)
                z.dx = rand ? Math.sign(roh) * 54 * (1 - Math.exp(-Math.abs(roh) / 120)) : roh
                spur.current.style.translate = `${z.dx}px`
              }}
              onPointerUp={los}
              onPointerCancel={los}
            >
              <div ref={spur} className="absolute inset-0" style={{ viewTransitionName: "projektbild" }}>
                <Image key={aktuell.id} src={aktuell.bild} alt={aktuell.alt} fill draggable={false} sizes="(min-width: 64rem) 680px, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="flex flex-col p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div aria-live="polite">
                  <p className="t-zwischen">{aktuell.name}</p>
                  <p className="mt-1 text-stahl">
                    {aktuell.ort}
                    {aktuell.jahr && `, ${aktuell.jahr}`}
                  </p>
                </div>
                <button type="button" onClick={schliessen} className={cn(knopf, "-mt-1 -mr-1 shrink-0")} aria-label="Projekt schließen">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <p className="mt-5 min-h-[9lh] sm:min-h-0">{aktuell.text}</p>
              <div className="mt-auto -ml-3 flex items-center pt-6">
                <button type="button" onClick={() => blaettern(-1)} aria-disabled={n === 0} className={knopf} aria-label="Vorheriges Projekt">
                  <ArrowLeft className="size-5" aria-hidden />
                </button>
                <button type="button" onClick={() => blaettern(1)} aria-disabled={n === reihe.length - 1} className={knopf} aria-label="Nächstes Projekt">
                  <ArrowRight className="size-5" aria-hidden />
                </button>
                <p className="ml-4 text-sm text-stahl">
                  {n + 1} von {reihe.length}
                </p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </ProjektOeffnen>
  )
}

export function ProjektBild({
  projekt, reihe, className, sizes, bildKlasse, children, wisch,
}: {
  projekt: Referenz
  reihe: string[]
  className?: string
  bildKlasse?: string
  sizes: string
  wisch?: boolean
  children?: React.ReactNode
}) {
  const oeffnen = use(ProjektOeffnen)
  const bild = useRef<HTMLSpanElement>(null)
  return (
    <button
      type="button"
      onClick={() => bild.current && oeffnen(projekt.id, reihe, bild.current)}
      aria-haspopup="dialog"
      aria-label={`Projekt ansehen: ${projekt.name}, ${projekt.ort}`}
      className={cn("ring-innen group/bild relative block w-full overflow-hidden text-left", className)}
    >
      <span ref={bild} className={cn("absolute inset-0 overflow-hidden bg-estrich", wisch && "wisch")}>
        <Image src={projekt.bild} alt={projekt.alt} fill sizes={sizes} className={cn("object-cover transition-transform duration-450 ease-griff group-hover/bild:scale-[1.025]", bildKlasse)} />
      </span>
      <span aria-hidden className="absolute right-3 bottom-3 text-weiss drop-shadow-[0_0_5px_rgb(0_0_0/0.75)] transition-opacity duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/bild:opacity-100 [@media(hover:hover)]:group-focus-visible/bild:opacity-100">
        <Expand className="size-6" />
      </span>
      {children}
    </button>
  )
}
