"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

/** Waagerechte Scroll-Leiste. Der Rand läuft nur dort weich aus, wo noch Inhalt kommt. */
export function Leiste({ als = "div", className, ...rest }: { als?: "div" | "ul" } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const pruefen = () => {
      const rollt = getComputedStyle(el).overflowX !== "visible"
      el.toggleAttribute("data-links", rollt && el.scrollLeft > 2)
      el.toggleAttribute("data-rechts", rollt && el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
    }
    pruefen()
    el.addEventListener("scroll", pruefen, { passive: true })
    const waechter = new ResizeObserver(pruefen)
    waechter.observe(el)
    for (const kind of el.children) waechter.observe(kind)
    return () => {
      el.removeEventListener("scroll", pruefen)
      waechter.disconnect()
    }
  }, [])
  const Tag = als as "div"
  return <Tag ref={ref as React.Ref<HTMLDivElement>} className={cn("leiste keine-leiste overflow-x-auto", className)} {...rest} />
}
