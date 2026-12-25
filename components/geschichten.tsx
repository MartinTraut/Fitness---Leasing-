import { Leiste } from "@/components/leiste"
import { ProjektBild } from "@/components/projekte"
import { GESCHICHTEN, referenz } from "@/lib/inhalt/referenzen"

const REIHE = GESCHICHTEN.map((g) => g.ref)

export function Geschichten() {
  return (
    <Leiste als="ul" className="stapel -mx-(--rand) flex snap-x snap-mandatory scroll-px-(--rand) gap-3 overscroll-x-contain px-(--rand) lg:mx-0 lg:grid lg:gap-10 lg:overflow-visible lg:px-0">
      {GESCHICHTEN.map((g, i) => {
        const r = referenz(g.ref)
        return (
          <li key={g.ref} className="w-[86%] shrink-0 snap-start sm:w-[60%] lg:w-auto" style={{ "--i": i, "--raum": g.verlauf } as React.CSSProperties}>
            <article className="grid h-full grid-rows-[auto_1fr] overflow-hidden text-weiss lg:grid-rows-none [background:var(--korn),var(--raum)] lg:h-[min(36rem,calc(100svh-9rem))] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <ProjektBild projekt={r} reihe={REIHE} sizes="(min-width: 88rem) 770px, (min-width: 64rem) 60vw, 100vw" className="aspect-4/3 sm:aspect-video lg:aspect-auto lg:h-full" />
              <div className="flex flex-col p-6 sm:p-9 lg:p-11">
                <h3 className="t-zwischen lg:text-[clamp(1.75rem,1.5vw+0.9rem,2.5rem)]">{g.titel}</h3>
                <p className="mt-4 mb-7 text-weiss/90 lg:text-[1.1875rem]">{r.text}</p>
                <div className="mt-auto border-t border-linie-hell pt-4">
                  <p className="t-klein">{r.name}</p>
                  <p className="text-weiss/85">{r.ort}{r.jahr && `, ${r.jahr}`}</p>
                </div>
              </div>
            </article>
          </li>
        )
      })}
    </Leiste>
  )
}
