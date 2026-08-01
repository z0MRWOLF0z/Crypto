"use client"

import { motion, useTransform } from "framer-motion"
import { useLang } from "@/components/language-provider"
import { useSpatial, WORLDS } from "@/components/spatial-provider"

const R = 92
const NODE_RADIUS = 58

export function RadarNav() {
  const { t, isRtl } = useLang()
  const { index, goTo, px, py } = useSpatial()

  const tiltY = useTransform(px, [-0.5, 0.5], [16, -16])
  const tiltX = useTransform(py, [-0.5, 0.5], [-10, 14])

  const nodes = [
    { key: "origin", label: t.nav.origin, world: 0 },
    { key: "exchange", label: t.nav.exchange, world: 1 },
    { key: "about", label: t.nav.about, world: 2 },
    { key: "vault", label: t.nav.vault, world: 3 },
  ]

  return (
    <nav
      aria-label={t.nav.label}
      className={`fixed top-4 z-[90] flex flex-col items-center gap-2 sm:top-6 ${
        isRtl ? "left-4 sm:left-8" : "right-4 sm:right-8"
      }`}
      style={{ perspective: "700px" }}
    >
      <motion.div
        className="relative preserve-3d"
        style={{ width: R * 2, height: R * 2, rotateX: tiltX, rotateY: tiltY }}
      >
        {/* tilted radar plane */}
        <div
          className="absolute inset-0 preserve-3d"
          style={{ transform: "rotateX(54deg)" }}
          aria-hidden
        >
          <div className="absolute inset-0 rounded-full border border-border bg-black/60 backdrop-blur-2xl" />
          <div className="absolute inset-[14%] rounded-full border border-border/70" />
          <div className="absolute inset-[32%] rounded-full border border-border/50" />
          <div className="absolute inset-[48%] rounded-full border border-primary/25" />

          {/* crosshairs */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border/60" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-border/60" />

          {/* sweeping beam */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 5.5, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
            style={{
              background:
                "conic-gradient(from 0deg, rgba(212,175,55,0.42) 0deg, rgba(212,175,55,0.10) 26deg, rgba(212,175,55,0) 62deg, rgba(212,175,55,0) 360deg)",
              maskImage: "radial-gradient(circle, black 62%, transparent 71%)",
              WebkitMaskImage: "radial-gradient(circle, black 62%, transparent 71%)",
            }}
          />

          {/* quadrant blips */}
          {nodes.map((node, i) => {
            const angle = (i * 90 - 90) * (Math.PI / 180)
            const left = R + Math.cos(angle) * NODE_RADIUS
            const top = R + Math.sin(angle) * NODE_RADIUS
            const active = index === node.world
            return (
              <motion.span
                key={node.key}
                className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45"
                style={{
                  left,
                  top,
                  backgroundColor: active ? "#D4AF37" : "#3a352b",
                  boxShadow: active ? "0 0 16px rgba(212,175,55,0.95)" : "none",
                }}
                animate={{ scale: active ? [1, 1.5, 1] : 1 }}
                transition={{ duration: 1.9, repeat: active ? Number.POSITIVE_INFINITY : 0 }}
              />
            )
          })}

          <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_rgba(212,175,55,0.9)]" />
        </div>

        {/* readable label ring, floating above the plane */}
        <div className="absolute inset-0" style={{ transform: "translateZ(46px)" }}>
          {nodes.map((node, i) => {
            const angle = (i * 90 - 90) * (Math.PI / 180)
            // The east/west labels carry the longest words, so their radius is
            // compressed to keep the whole compass inside its own footprint
            // instead of bleeding off the viewport edge.
            const left = R + Math.cos(angle) * (NODE_RADIUS + 16) * 0.5
            const top = R + Math.sin(angle) * (NODE_RADIUS + 16) * 0.62
            const active = index === node.world
            return (
              <button
                key={node.key}
                type="button"
                onClick={() => goTo(node.world)}
                aria-current={active ? "true" : undefined}
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-2 py-1 text-[9px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
                style={{
                  left,
                  top,
                  color: active ? "#D4AF37" : "#8a8580",
                  textShadow: active ? "0 0 14px rgba(212,175,55,0.6)" : "none",
                }}
              >
                {node.label}
              </button>
            )
          })}
        </div>
      </motion.div>

      <div className="flex items-center gap-2">
        <span className="micro-label">
          {t.hud.world} {index + 1} {t.hud.of} {WORLDS.length}
        </span>
        <span className="flex gap-1" aria-hidden>
          {WORLDS.map((w, i) => (
            <span
              key={w}
              className="h-px w-4 transition-colors duration-500"
              style={{ backgroundColor: i === index ? "#D4AF37" : "#1A1A1A" }}
            />
          ))}
        </span>
      </div>
    </nav>
  )
}
