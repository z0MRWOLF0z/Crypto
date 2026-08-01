"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const TRAIL = [
  { size: 46, stiffness: 190, damping: 20, opacity: 0.55 },
  { size: 74, stiffness: 110, damping: 20, opacity: 0.28 },
  { size: 116, stiffness: 62, damping: 22, opacity: 0.14 },
]

/** Geometric reticle cursor with a glowing inertial trail. */
export function GeometricCursor() {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const [visible, setVisible] = useState(false)
  const [hot, setHot] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [enabled, setEnabled] = useState(false)

  const coreX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.32 })
  const coreY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.32 })

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setEnabled(fine && !reduced)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      if (!visible) setVisible(true)
      const target = event.target as HTMLElement | null
      setHot(
        Boolean(
          target?.closest("a, button, input, select, textarea, [role='button'], [data-cursor-hot]"),
        ),
      )
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", onUp)
    document.addEventListener("pointerleave", onLeave)
    document.documentElement.style.cursor = "none"

    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.removeEventListener("pointerleave", onLeave)
      document.documentElement.style.cursor = ""
    }
  }, [enabled, visible, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[120]">
      {TRAIL.map((layer, i) => (
        <TrailRing key={i} x={x} y={y} layer={layer} visible={visible} hot={hot} />
      ))}

      {/* core reticle */}
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: coreX, y: coreY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2"
          animate={{
            rotate: hot ? 45 : 0,
            scale: pressed ? 0.68 : hot ? 1.5 : 1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
        >
          <div
            className="h-3 w-3 border border-primary"
            style={{ boxShadow: "0 0 14px rgba(212,175,55,0.85), inset 0 0 6px rgba(212,175,55,0.5)" }}
          />
          <div className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 bg-primary" />
        </motion.div>
      </motion.div>
    </div>
  )
}

function TrailRing({
  x,
  y,
  layer,
  visible,
  hot,
}: {
  x: ReturnType<typeof useMotionValue<number>>
  y: ReturnType<typeof useMotionValue<number>>
  layer: (typeof TRAIL)[number]
  visible: boolean
  hot: boolean
}) {
  const sx = useSpring(x, { stiffness: layer.stiffness, damping: layer.damping, mass: 0.55 })
  const sy = useSpring(y, { stiffness: layer.stiffness, damping: layer.damping, mass: 0.55 })

  return (
    <motion.div
      className="absolute left-0 top-0"
      style={{ x: sx, y: sy }}
      animate={{ opacity: visible ? (hot ? layer.opacity * 1.7 : layer.opacity) : 0 }}
      transition={{ duration: 0.35 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: layer.size,
          height: layer.size,
          background:
            "radial-gradient(circle, rgba(212,175,55,0.42) 0%, rgba(212,175,55,0.08) 55%, rgba(212,175,55,0) 72%)",
        }}
        animate={{ scale: hot ? 1.25 : 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 20 }}
      />
    </motion.div>
  )
}
