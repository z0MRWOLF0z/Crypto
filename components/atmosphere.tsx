"use client"

import { motion, useTransform } from "framer-motion"
import { useSpatial } from "@/components/spatial-provider"

/**
 * Global atmospheric engine. A breathing obsidian mesh (8s ease-in-out loop,
 * opacity 15% -> 30%) plus a parallaxed amber bloom bound to the pointer field.
 */
export function Atmosphere() {
  const { px, py, index } = useSpatial()

  const meshX = useTransform(px, [-0.5, 0.5], ["3%", "-3%"])
  const meshY = useTransform(py, [-0.5, 0.5], ["2.5%", "-2.5%"])
  const bloomX = useTransform(px, [-0.5, 0.5], ["-14%", "14%"])
  const bloomY = useTransform(py, [-0.5, 0.5], ["-12%", "12%"])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background">
      {/* breathing structural mesh */}
      <motion.div className="absolute -inset-[12%]" style={{ x: meshX, y: meshY }}>
        <div
          className="atmos-breathe absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/bg-obsidian-mesh.jpg)" }}
        />
        <div
          className="atmos-drift absolute inset-0 bg-cover bg-center opacity-[0.10] mix-blend-screen"
          style={{ backgroundImage: "url(/bg-obsidian-mesh.jpg)" }}
        />
      </motion.div>

      {/* amber / gold ambient bloom that tracks the cursor */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2"
        style={{ x: bloomX, y: bloomY }}
      >
        <div
          className="atmos-breathe h-full w-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.16) 0%, rgba(212,175,55,0.05) 32%, rgba(2,2,2,0) 62%)",
          }}
        />
      </motion.div>

      {/* world tinted floor haze */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[45vh]"
        animate={{ opacity: index >= 2 ? 0.9 : 0.45 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background:
            "linear-gradient(to top, rgba(2,2,2,0.96) 0%, rgba(2,2,2,0.55) 45%, rgba(2,2,2,0) 100%)",
        }}
      />

      {/* structural grid — the architectural substrate */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse at 50% 45%, black 25%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, black 25%, transparent 78%)",
        }}
      />

      {/* film grain + vignette */}
      <div
        className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(2,2,2,0) 42%, rgba(2,2,2,0.72) 78%, #020202 100%)",
        }}
      />
    </div>
  )
}
