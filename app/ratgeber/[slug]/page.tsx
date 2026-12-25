import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Anfrage } from "@/components/anfrage"
import { Schema } from "@/components/schema"
import { Seitenkopf } from "@/components/seitenkopf"
import { datum } from "@/lib/datum"
import { ARTIKEL } from "@/lib/inhalt/ratgeber"
import { meta } from "@/lib/meta"
import { absolut, firmaRef, personRef } from "@/lib/schema"

type Props = { params: Promise<{ slug: string }> }
const finden = (slug: string) => ARTIKEL.find((a) => a.slug === slug)

export const dynamicParams = false
export const generateStaticParams = () => ARTIKEL.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = finden((await params).slug)
  return a ? meta(a.metaTitel, a.kurz, `/ratgeber/${a.slug}`, a.bild) : {}
}

export default async function ArtikelSeite({ params }: Props) {
  const a = finden((await params).slug)
  if (!a) notFound()
  const pfad = `/ratgeber/${a.slug}`
  const kurztitel = a.titel.split(":")[0]
  const krumen = [{ titel: "Ratgeber", href: "/ratgeber" }, { titel: kurztitel, href: pfad }]
  return (
    <>
      <Schema pfad={pfad} titel={a.titel} beschreibung={a.kurz} krumen={krumen} mehr={[{
        "@type": "BlogPosting", "@id": `${absolut(pfad)}#artikel`, headline: a.titel, description: a.kurz, datePublished: a.datum,
        image: absolut(a.bild), inLanguage: "de-DE", author: personRef, publisher: firmaRef, mainEntityOfPage: { "@id": `${absolut(pfad)}#seite` },
      }]} />
      <Seitenkopf krumen={krumen} titel={kurztitel} text={<>{a.kurz} <span className="mt-3 block text-base">Horst Kellner, <time dateTime={a.datum}>{datum(a.datum)}</time></span></>} bild={{ src: a.bild, alt: a.bildAlt, name: `artikel-${a.slug}` }} />
      <article className="abschnitt">
        <div className="rahmen">
          <div className="lesen mx-auto [&>:first-child]:mt-0">
            {a.bloecke.map((b, i) => {
              const Tag = b.art
              return <Tag key={i}>{b.text}</Tag>
            })}
            <h2>Vom Vorhaben zum Raum</h2>
            <p>
              Wie ein Trainingsraum im Betrieb aussehen kann, steht unter <Link href="/branchen/firmen">Fitnessräume für Unternehmen</Link>. Größen, Ausstattung und Ablauf finden Sie unter <Link href="/raumkonzepte">Raumkonzepte</Link>.
            </p>
          </div>
        </div>
      </article>
      <Anfrage />
    </>
  )
}
