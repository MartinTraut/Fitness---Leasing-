import Image from "next/image"

import { Anfrage } from "@/components/anfrage"
import { AnfrageLink } from "@/components/anfrage-link"
import { Faq } from "@/components/faq"
import { KundenWahl } from "@/components/kunden-wahl"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { buttonVariants } from "@/components/ui/button"
import { FAQ_GERAETE } from "@/lib/inhalt/faq"
import { GERAETEGRUPPEN, MARKEN, WEITERE_MARKEN } from "@/lib/inhalt/geraete"
import { meta } from "@/lib/meta"

const TITEL = "Profi-Fitnessgeräte leasen: Geräte und Marken"
const TEXT = "Laufbänder, Crosstrainer, Kraftstationen, Racks und Therapiegeräte von Life Fitness, Precor, Matrix, gym80 und weiteren Herstellern."
const KRUMEN = [{ titel: "Geräte und Marken", href: "/geraete" }]
export const metadata = meta(TITEL, TEXT, "/geraete", "/img/raum-rudern.webp")

export default function Geraete() {
  return (
    <>
      <Schema pfad="/geraete" titel={TITEL} beschreibung={TEXT} krumen={KRUMEN} faq={FAQ_GERAETE} />
      <Seitenkopf
        krumen={KRUMEN}
        titel={<span className="paar"><span className="nur-firma">Geräte für den täglichen Dauereinsatz</span><span className="nur-privat">Profigeräte für zuhause</span></span>}
        text={
          <span className="paar">
            <span className="nur-firma">Wir stellen Geräte verschiedener Hersteller zusammen, passend zu Raum, Nutzern und Budget. Neu oder gebraucht, geleast, gemietet oder gekauft.</span>
            <span className="nur-privat">Geräte verschiedener Hersteller, einzeln oder als Ausstattung für den ganzen Raum. Neu oder gebraucht, als Kauf oder in Raten.</span>
          </span>
        }
        bild={{ src: "/img/raum-rudern.webp", alt: "Rudergerät und Rad vor einer Fensterfront", fokus: "35% 50%" }}
      >
        <KundenWahl groesse="gross" className="w-full" />
        <a href="#anfrage" className={buttonVariants({ size: "gross", className: "nur-firma" })}>Geräte anfragen</a>
        <AnfrageLink wahl={{ raum: "geraet" }} size="gross" className="nur-privat">Einzelnes Gerät anfragen</AnfrageLink>
      </Seitenkopf>
      {GERAETEGRUPPEN.map((g, i) => (
        <section key={g.id} id={g.id} className={i % 2 ? "abschnitt licht-fluss" : "abschnitt"} aria-labelledby={`${g.id}-t`}>
          <div className="rahmen grid gap-x-16 gap-y-10 lg:grid-cols-2">
            <div className="lg:sticky lg:top-[calc(var(--kopf)+2.5rem)] lg:self-start">
              <h2 id={`${g.id}-t`} className="t-titel">{g.titel}</h2>
              <p className="t-lead mt-4 max-w-[46ch] text-stahl">{g.text}</p>
              <div className="wisch relative mt-8 aspect-4/3 overflow-hidden">
                <Image src={g.bild} alt={g.alt} fill sizes="(min-width: 64rem) 50vw, 100vw" style={{ objectPosition: g.fokus }} className="object-cover" />
              </div>
            </div>
            <dl>
              {g.geraete.map((x) => (
                <div key={x.name} className="border-b border-graphit/25 py-6 first:pt-0 lg:first:pt-2">
                  <dt className="t-zwischen">{x.name}</dt>
                  <dd className="mt-1.5 text-stahl">{x.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
      <section className="abschnitt licht" aria-labelledby="marken">
        <div className="rahmen">
          <h2 id="marken" className="t-titel max-w-[22ch]">Vier Marken empfehlen wir besonders oft</h2>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {MARKEN.map((m) => (
              <li key={m.name} className="border-t border-graphit/25 py-7">
                <h3 className="t-titel">{m.name}</h3>
                <p className="mt-2 max-w-[42ch] text-stahl">{m.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[72ch] text-stahl">Außerdem im Programm: {WEITERE_MARKEN.join(", ")}.</p>
        </div>
      </section>
      <Faq fragen={FAQ_GERAETE} titel="Fragen zu Geräten" />
      <Anfrage />
    </>
  )
}
