import type { MetadataRoute } from "next"

import { BRANCHEN } from "@/lib/inhalt/branchen"
import { ARTIKEL } from "@/lib/inhalt/ratgeber"
import { absolut } from "@/lib/schema"
import { FUSSNAVIGATION, NAVIGATION, RECHTLICHES } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolut("/"), priority: 1 },
    ...[...NAVIGATION, ...FUSSNAVIGATION].map((n) => ({ url: absolut(n.href), priority: 0.8 })),
    ...BRANCHEN.map((b) => ({ url: absolut(`/branchen/${b.slug}`), priority: 0.8 })),
    ...ARTIKEL.map((a) => ({ url: absolut(`/ratgeber/${a.slug}`), lastModified: a.datum, priority: 0.5 })),
    ...RECHTLICHES.map((r) => ({ url: absolut(r.href), priority: 0.1 })),
  ]
}
