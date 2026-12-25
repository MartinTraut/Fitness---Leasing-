"use client"

import { useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

import type { Kunde } from "./anfrage"
import { KUNDE_SCHLUESSEL } from "./kunde-skript"

/** Was Besucher gewählt haben. Einzige Quelle für Raumplaner, Finanzierung und Formular:
 *  Der letzte Klick gewinnt, egal an welcher Stelle. */
export type Auswahl = { raum?: string; modell?: string; branche?: string }

let stand: Auswahl = {}
const LEER: Auswahl = {}
const gemerkt: Record<Kunde, Auswahl> = { firma: {}, privat: {} }
const hoerer = new Set<() => void>()
const melden = () => hoerer.forEach((h) => h())

const abonnieren = (h: () => void) => {
  hoerer.add(h)
  return () => hoerer.delete(h)
}

export function merken(neu: Auswahl) {
  stand = { ...stand, ...neu }
  melden()
}

export const useAuswahl = () => useSyncExternalStore(abonnieren, () => stand, () => LEER)

/* Kundenart: steht als data-kunde am <html>, gesetzt vor dem ersten Bild (siehe kunde-skript.ts).
   Texte beider Fassungen sind im HTML, CSS zeigt die passende. So flackert nichts. */
const lesen = (): Kunde => (document.documentElement.dataset.kunde === "privat" ? "privat" : "firma")

// checkVisibility gibt es in Safari erst ab 17.4
const sichtbar = (el: Element) => el.checkVisibility?.({ visibilityProperty: true }) ?? el.getClientRects().length > 0
// Mitlaufende Elemente bleiben von selbst stehen und verraten nicht, dass sich der Inhalt daneben verschiebt
const klebt = (el: Element | null): boolean =>
  !!el && el.tagName !== "MAIN" && (getComputedStyle(el).position === "sticky" || klebt(el.parentElement))

const LESBAR = "main :is(h1, h2, h3, p, dt, legend, button, img, form), footer :is(h2, address)"
const KOPF = 72

/** Die Fassungen sind verschieden hoch. Damit beim Umschalten nichts springt, bleibt ein Punkt stehen:
 *  der angeklickte Schalter oder, bei Kopfleiste und Menü, das Oberste, was man gerade liest.
 *  Verschwindet es, rückt sein Gegenstück in der anderen Fassung an dieselbe Stelle. */
function festhalten(schalter: Element | undefined, tu: () => void) {
  const html = document.documentElement
  const oben = (el: Element) => el.getBoundingClientRect().top
  const fest = !schalter || schalter.closest("header, dialog")
  const punkte = (fest ? [...document.querySelectorAll(LESBAR)] : [schalter])
    .map((el) => ({ el, r: el.getBoundingClientRect(), block: el.closest(".nur-firma, .nur-privat") }))
    .filter(({ el, r }) => !fest || (r.bottom > KOPF && r.top < window.innerHeight && sichtbar(el) && !klebt(el)))
    .map(({ el, r, block }) => ({ el, y: r.top, block, blockY: block ? oben(block) : 0 }))
    // Erst was ganz im Bild steht, von oben nach unten, dann was oben angeschnitten ist
    .sort((a, b) => Number(a.y < KOPF) - Number(b.y < KOPF) || a.y - b.y)
  html.style.overflowAnchor = "none"
  html.dataset.ruhe = ""
  try {
    tu()
    const weg = () => {
      for (const { el, y, block, blockY } of punkte) {
        if (sichtbar(el)) return oben(el) - y
        const gegen = [block?.nextElementSibling, block?.previousElementSibling].find((g) => g?.matches(":is(.nur-firma, .nur-privat):not(li)") && sichtbar(g))
        if (gegen) return oben(gegen) - Math.max(blockY, Math.min(KOPF + 24, window.innerHeight * 0.5 - gegen.getBoundingClientRect().height))
      }
      // Der ganze gelesene Abschnitt entfällt: weiter beim nächsten
      let naechster = punkte[0]?.block?.nextElementSibling
      while (naechster && !sichtbar(naechster)) naechster = naechster.nextElementSibling
      return naechster ? oben(naechster) - KOPF : 0
    }
    if (window.scrollY > 0) window.scrollBy({ top: weg(), behavior: "instant" })
  } finally {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        html.style.overflowAnchor = ""
        delete html.dataset.ruhe
      })
    )
  }
}

export function kundeSetzen(kunde: Kunde, schalter?: Element) {
  if (kunde === lesen()) return
  festhalten(schalter, () => umstellen(kunde))
}

function umstellen(kunde: Kunde) {
  const html = document.documentElement
  html.dataset.kunde = kunde
  // Erst ein bewusster Wechsel blendet die Texte über, nicht der Seitenaufruf
  html.dataset.wechsel = ""
  try {
    localStorage.setItem(KUNDE_SCHLUESSEL, kunde)
  } catch {
    // Ohne Speicher gilt die Wahl nur für diesen Besuch.
  }
  // Räume und Zahlungsarten unterscheiden sich. Jede Fassung behält ihre Wahl, gemeinsame Antworten gelten für beide.
  const vorher = stand
  gemerkt[kunde === "privat" ? "firma" : "privat"] = vorher
  stand = {
    raum: vorher.raum === "offen" ? "offen" : gemerkt[kunde].raum,
    modell: vorher.modell === "kauf" || vorher.modell === "beratung" ? vorher.modell : gemerkt[kunde].modell,
    branche: vorher.branche,
  }
  flushSync(melden)
}

export const useKunde = () => useSyncExternalStore(abonnieren, lesen, (): Kunde => "firma")
export const useGewechselt = () =>
  useSyncExternalStore(abonnieren, () => document.documentElement.dataset.wechsel !== undefined, () => false)
