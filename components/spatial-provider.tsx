"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { useMotionValue, useSpring, type MotionValue } from "framer-motion"
import type { PlatformId } from "@/lib/dictionary"

export const WORLDS = ["hero", "ring", "floor", "vault"] as const
export type WorldId = (typeof WORLDS)[number]

type SpatialContextValue = {
  index: number
  world: WorldId
  goTo: (index: number) => void
  next: () => void
  prev: () => void
  /** normalised pointer, springed. range roughly -0.5 .. 0.5 */
  px: MotionValue<number>
  py: MotionValue<number>
  /** raw normalised pointer, no spring — for the cursor itself */
  rawX: MotionValue<number>
  rawY: MotionValue<number>
  platform: PlatformId
  setPlatform: (id: PlatformId) => void
  amount: string
  setAmount: (value: string) => void
  vaultOpen: boolean
  setVaultOpen: (open: boolean) => void
}

const SpatialContext = createContext<SpatialContextValue | null>(null)

const TRAVEL_LOCK_MS = 780

export function SpatialProvider({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0)
  const [platform, setPlatform] = useState<PlatformId>("binance")
  const [amount, setAmount] = useState("500")
  const [vaultOpen, setVaultOpen] = useState(false)

  const lockedUntil = useRef(0)
  const wheelAccumulator = useRef(0)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 70, damping: 22, mass: 0.7 })
  const py = useSpring(rawY, { stiffness: 70, damping: 22, mass: 0.7 })

  const goTo = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(WORLDS.length - 1, target))
    setIndex((current) => {
      if (current === clamped) return current
      lockedUntil.current = Date.now() + TRAVEL_LOCK_MS
      wheelAccumulator.current = 0
      return clamped
    })
  }, [])

  const next = useCallback(() => setIndex((i) => Math.min(WORLDS.length - 1, i + 1)), [])
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), [])

  /* ---- pointer depth field ---- */
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      rawX.set(event.clientX / window.innerWidth - 0.5)
      rawY.set(event.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [rawX, rawY])

  /* ---- travel gestures: wheel, keys, touch ---- */
  useEffect(() => {
    const travel = (direction: 1 | -1) => {
      if (Date.now() < lockedUntil.current) return
      lockedUntil.current = Date.now() + TRAVEL_LOCK_MS
      wheelAccumulator.current = 0
      setIndex((i) => Math.max(0, Math.min(WORLDS.length - 1, i + direction)))
    }

    /**
     * A guarded region keeps the wheel to itself only while it still has room
     * to scroll in that direction. At its edge it hands control back to the
     * spatial camera so the user is never trapped inside a panel.
     */
    const guardHoldsWheel = (target: HTMLElement | null, deltaY: number) => {
      const guard = target?.closest<HTMLElement>("[data-scroll-guard]")
      if (!guard) return false
      const room = guard.scrollHeight - guard.clientHeight
      if (room < 8) return false
      if (deltaY > 0) return guard.scrollTop < room - 2
      return guard.scrollTop > 2
    }

    const onWheel = (event: WheelEvent) => {
      const target = event.target as HTMLElement | null
      if (guardHoldsWheel(target, event.deltaY)) {
        wheelAccumulator.current = 0
        return
      }
      if (Date.now() < lockedUntil.current) return

      wheelAccumulator.current += event.deltaY
      if (Math.abs(wheelAccumulator.current) > 90) {
        travel(wheelAccumulator.current > 0 ? 1 : -1)
      }
    }

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return
      if (["ArrowDown", "PageDown", "ArrowRight"].includes(event.key)) travel(1)
      if (["ArrowUp", "PageUp", "ArrowLeft"].includes(event.key)) travel(-1)
      if (event.key === "Home") goTo(0)
      if (event.key === "End") goTo(WORLDS.length - 1)
    }

    let touchStart = 0
    const onTouchStart = (event: TouchEvent) => {
      touchStart = event.touches[0]?.clientY ?? 0
    }
    const onTouchEnd = (event: TouchEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.closest("[data-scroll-guard]")) return
      const delta = touchStart - (event.changedTouches[0]?.clientY ?? touchStart)
      if (Math.abs(delta) > 62) travel(delta > 0 ? 1 : -1)
    }

    window.addEventListener("wheel", onWheel, { passive: true })
    window.addEventListener("keydown", onKey)
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchend", onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchend", onTouchEnd)
    }
  }, [goTo])

  const value = useMemo<SpatialContextValue>(
    () => ({
      index,
      world: WORLDS[index],
      goTo,
      next,
      prev,
      px,
      py,
      rawX,
      rawY,
      platform,
      setPlatform,
      amount,
      setAmount,
      vaultOpen,
      setVaultOpen,
    }),
    [index, goTo, next, prev, px, py, rawX, rawY, platform, amount, vaultOpen],
  )

  return <SpatialContext.Provider value={value}>{children}</SpatialContext.Provider>
}

export function useSpatial() {
  const ctx = useContext(SpatialContext)
  if (!ctx) throw new Error("useSpatial must be used inside SpatialProvider")
  return ctx
}
