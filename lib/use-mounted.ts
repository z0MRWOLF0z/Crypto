"use client"

import { useEffect, useState } from "react"

/**
 * True only after the first client commit.
 *
 * Framer Motion serializes derived motion values with different float
 * precision on the server than in the browser (`"0.321619"` vs
 * `0.32161862710939465`), which trips React's hydration diff. Gating those
 * generated styles on mount lets the markup and its text content still render
 * on the server while the transform layer attaches cleanly on the client.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
