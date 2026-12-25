import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Anfrage } from "@/components/anfrage"
import { BrancheMerken } from "@/components/branche-merken"
import { Faq } from "@/components/faq"
import { KundenWahl } from "@/components/kunden-wahl"
import { ProjektBuehne } from "@/components/projekte"
import { ReferenzRaster } from "@/components/referenz-raster"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { buttonVariants } from "@/components/ui/button"
import { branche, BRANCHEN } from "@/lib/inhalt/branchen"
import { referenz } from "@/lib/inhalt/referenzen"
import { meta } from "@/lib/meta"
import { dienst } from "@/lib/schema"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => BRANCHEN.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = branche((await params).slug)
  return b ? meta(b.metaTitel, b.metaText, `/branchen/${b.slug}`, b.bild) : {}
}

export default async function BranchenSeite({ params }: Props) {
  const b = branche((await params).slug)
  if (!b) notFound()
  const pfad = `/branchen/${b.slug}`
  const krumen = [{ titel: "Branchen", href: "/branchen" }, { titel: b.name, href: pfad }]
  return (
    <ProjektBuehne>
      <BrancheMerken branche={b.wahl} />
      <Schema pfad={pfad} titel={b.metaTitel} beschreibung={b.metaText} krumen={krumen} faq={b.faq} mehr={[dienst(pfad, `Fitnessräume für ${b.fuer}`, b.metaText, b.name)]} />
      <Seitenkopf krumen={krumen} titel={b.titel} text={b.einleitung} bild={{ src: b.bild, alt: b.alt, fokus: b.fokus, name: `branche-${b.slug}` }}>
        <div className="w-full">
          <p className="mb-3 font-medium">Diese Seite richtet sich an Unternehmen und öffentliche Einrichtungen.</p>
          <KundenWahl groesse="gross" />
        </div>
        <a href="#anfrage" className={buttonVariants({ size: "gross" })}>Angebot anfordern</a>
        <Link href="/preise" className={buttonVariants({ size: "gross", variant: "linie" })}>Preise ansehen</Link>
      </Seitenkopf>

      <section className="abschnitt" aria-labelledby="punkte">
        <div className="rahmen grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          <h2 id="punkte" className="t-titel">{b.punkteTitel}</h2>
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {b.punkte.map((p) => (
              <div key={p.titel} className="border-t border-graphit/25 py-6">
                <dt className="t-zwischen">{p.titel}</dt>
                <dd className="mt-2 text-stahl">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="abschnitt licht" aria-labelledby="flaechen">
        <div className="rahmen">
          <h2 id="flaechen" className="t-titel">{b.flaechenTitel}</h2>
          <dl className="mt-10">
            {b.flaechen.map((f) => (
              <div key={f.mass} className="grid items-baseline gap-x-12 gap-y-2 border-t border-graphit/25 py-7 lg:grid-cols-2">
                <dt className="t-titel">{f.mass}</dt>
                <dd className="t-lead text-stahl">{f.text}</dd>
              </div>
            ))}
          </dl>
          {b.hinweis && (
            <div className="rund mt-8 bg-laub p-7 sm:p-10 lg:grid lg:grid-cols-2 lg:gap-12">
              <h3 className="t-zwischen">{b.hinweis.titel}</h3>
              <p className="max-lg:mt-3">{b.hinweis.text}</p>
            </div>
          )}
        </div>
      </section>

      <section className="abschnitt" aria-labelledby="projekte">
        <div className="rahmen">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="projekte" className="t-titel">Projekte aus unserer Praxis</h2>
            <Link href="/referenzen" className="textlink">Alle Referenzen ansehen</Link>
          </div>
          <ReferenzRaster liste={b.referenzen.map(referenz)} />
        </div>
      </section>

      <div className="licht-fluss"><Faq fragen={b.faq} titel={`Fragen zu Fitnessräumen für ${b.fuer}`} /></div>
      <Anfrage />
    </ProjektBuehne>
  )
}
