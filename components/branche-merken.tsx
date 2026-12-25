"use client"

import { useEffect } from "react"

import { merken } from "@/lib/auswahl"

/** Wer eine Branchenseite öffnet, hat die erste Formularfrage damit beantwortet. */
export function BrancheMerken({ branche }: { branche: string }) {
  useEffect(() => merken({ branche }), [branche])
  return null
}
