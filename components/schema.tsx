import { seitenGraph } from "@/lib/schema"

export function Schema(props: Parameters<typeof seitenGraph>[0]) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(seitenGraph(props)).replace(/</g, "\\u003c") }}
    />
  )
}
