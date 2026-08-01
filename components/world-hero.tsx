"use client"

import { motion, useTransform } from "framer-motion"
import { ArrowRight, ChevronsDown } from "lucide-react"
import { useLang } from "@/components/language-provider"
import { useSpatial } from "@/components/spatial-provider"
import { resolveTier } from "@/lib/dictionary"

/* ---------- wireframe geometry helpers ---------- */

function polygon(sides: number, radius: number, rotation = 0, cx = 200, cy = 200) {
  return Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * Math.PI * 2 + rotation
    return [cx + Math.cos(a) * radius, cy + Math.sin(a) * radius] as const
  })
}

function polyPath(points: readonly (readonly [number, number])[]) {
  return `M ${points.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" L ")} Z`
}

/** chords between every vertex pair — the geodesic look */
function chordPaths(points: readonly (readonly [number, number])[], skip: number) {
  return points.map((p, i) => {
    const q = points[(i + skip) % points.length]
    return `M ${p[0].toFixed(2)} ${p[1].toFixed(2)} L ${q[0].toFixed(2)} ${q[1].toFixed(2)}`
  })
}

const OUTER = polygon(6, 168)
const MID = polygon(6, 116, Math.PI / 6)
const INNER = polygon(3, 72, -Math.PI / 2)

const draw = (delay: number, duration = 1.5) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: {
    pathLength: { delay, duration, ease: [0.16, 1, 0.3, 1] as const },
    opacity: { delay, duration: 0.5 },
  },
})

function WireLayer({
  depth,
  spin,
  children,
  exploded,
}: {
  depth: number
  spin: number
  exploded: boolean
  children: React.ReactNode
}) {
  return (
    <motion.div
      className="absolute inset-0 preserve-3d"
      animate={{
        rotateZ: spin,
        z: exploded ? depth * 6 : depth,
        opacity: exploded ? 0 : 1,
        scale: exploded ? 2.6 : 1,
      }}
      transition={{
        rotateZ: { duration: 46 + Math.abs(depth) / 4, ease: "linear", repeat: Number.POSITIVE_INFINITY },
        z: { type: "spring", stiffness: 55, damping: 16 },
        scale: { type: "spring", stiffness: 55, damping: 16 },
        opacity: { duration: 0.6 },
      }}
      style={{ transform: `translateZ(${depth}px)` }}
    >
      {children}
    </motion.div>
  )
}

export function WorldHero({ active }: { active: boolean }) {
  const { t, isRtl } = useLang()
  const { goTo, px, py, index } = useSpatial()
  const exploded = index > 0

  const rotY = useTransform(px, [-0.5, 0.5], [-30, 30])
  const rotX = useTransform(py, [-0.5, 0.5], [22, -22])
  const shiftX = useTransform(px, [-0.5, 0.5], [26, -26])

  const bestRate = resolveTier(1000).rate.toFixed(2)

  const stats = [
    { label: t.hero.statRate, value: `${bestRate} TND` },
    { label: t.hero.statSettle, value: t.hero.statSettleValue },
    { label: t.hero.statVolume, value: t.hero.statVolumeValue },
  ]

  return (
    <section
      aria-label={t.nav.origin}
      className="relative flex h-full w-full items-center justify-center px-5 sm:px-10"
    >
      {/* holographic wireframe centrepiece */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          className="relative preserve-3d"
          style={{ width: 400, height: 400, rotateX: rotX, rotateY: rotY, x: shiftX }}
        >
          <WireLayer depth={-150} spin={-360} exploded={exploded}>
            <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
              <motion.circle
                cx="200"
                cy="200"
                r="190"
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="1"
                {...draw(0.15, 1.8)}
              />
              <motion.path
                d={polyPath(polygon(12, 186))}
                fill="none"
                stroke="#26241d"
                strokeWidth="1"
                {...draw(0.3, 2)}
              />
            </svg>
          </WireLayer>

          <WireLayer depth={-40} spin={360} exploded={exploded}>
            <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
              <motion.path
                d={polyPath(OUTER)}
                fill="none"
                stroke="#D4AF37"
                strokeOpacity="0.5"
                strokeWidth="1"
                {...draw(0.45, 1.6)}
              />
              {chordPaths(OUTER, 2).map((d, i) => (
                <motion.path
                  key={`o-${i}`}
                  d={d}
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                  {...draw(0.6 + i * 0.07, 1.1)}
                />
              ))}
              {OUTER.map((p, i) => (
                <motion.rect
                  key={`ov-${i}`}
                  x={p[0] - 2.5}
                  y={p[1] - 2.5}
                  width="5"
                  height="5"
                  fill="#D4AF37"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0.4, 1, 0.4], scale: 1 }}
                  transition={{
                    opacity: { duration: 2.6, repeat: Number.POSITIVE_INFINITY, delay: i * 0.22 },
                    scale: { delay: 0.7 + i * 0.07, type: "spring", stiffness: 200, damping: 14 },
                  }}
                />
              ))}
            </svg>
          </WireLayer>

          <WireLayer depth={70} spin={-360} exploded={exploded}>
            <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
              <motion.path
                d={polyPath(MID)}
                fill="none"
                stroke="#D4AF37"
                strokeOpacity="0.75"
                strokeWidth="1"
                {...draw(0.55, 1.5)}
              />
              {chordPaths(MID, 3).map((d, i) => (
                <motion.path
                  key={`m-${i}`}
                  d={d}
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  {...draw(0.75 + i * 0.06, 1)}
                />
              ))}
            </svg>
          </WireLayer>

          <WireLayer depth={170} spin={360} exploded={exploded}>
            <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
              <motion.path
                d={polyPath(INNER)}
                fill="none"
                stroke="#f6e6b4"
                strokeWidth="1"
                {...draw(0.9, 1.2)}
              />
              <motion.path
                d={polyPath(polygon(3, 72, Math.PI / 2))}
                fill="none"
                stroke="#f6e6b4"
                strokeOpacity="0.6"
                strokeWidth="1"
                {...draw(1.05, 1.2)}
              />
              <motion.circle
                cx="200"
                cy="200"
                r="7"
                fill="#D4AF37"
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                style={{ filter: "drop-shadow(0 0 12px rgba(212,175,55,0.9))" }}
              />
            </svg>
          </WireLayer>
        </motion.div>
      </div>

      {/* editorial content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-8 text-center">
        <motion.span
          className="micro-label border border-border bg-black/60 px-4 py-2 backdrop-blur-2xl"
          initial={{ opacity: 0, y: 14 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {t.hero.eyebrow}
        </motion.span>

        <h1 className="flex flex-col text-balance font-sans text-[15vw] font-semibold leading-[0.86] tracking-[-0.045em] sm:text-[11vw] lg:text-[8.4rem]">
          {[t.hero.titleA, t.hero.titleB].map((line, i) => (
            <span key={i} className="block overflow-hidden pb-1">
              <motion.span
                className="block text-champagne"
                initial={{ y: "110%", rotateX: -55, opacity: 0 }}
                animate={active ? { y: "0%", rotateX: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{ type: "spring", stiffness: 62, damping: 17, delay: 0.25 + i * 0.13 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          className="flex flex-col items-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 22 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <button
            type="button"
            onClick={() => goTo(1)}
            className="group relative flex items-center gap-3 overflow-hidden border border-primary bg-primary px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
          >
            <span className="relative">{t.hero.ctaPrimary}</span>
            <ArrowRight
              className={`relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                isRtl ? "rotate-180 group-hover:-translate-x-1" : ""
              }`}
            />
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </button>

          <button
            type="button"
            onClick={() => goTo(2)}
            className="border border-border bg-black/60 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground backdrop-blur-2xl transition-colors duration-300 hover:border-primary/50 hover:text-foreground"
          >
            {t.hero.ctaSecondary}
          </button>
        </motion.div>

        {/* editorial stat rail */}
        <motion.dl
          className="mt-4 grid w-full max-w-3xl grid-cols-1 border border-border bg-black/60 backdrop-blur-2xl sm:grid-cols-3"
          initial={{ opacity: 0, y: 26 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.9, delay: 0.85 }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center gap-2 px-5 py-5 ${
                i > 0 ? "border-t border-border sm:border-s sm:border-t-0" : ""
              }`}
            >
              <dt className="micro-label">{stat.label}</dt>
              <dd className="font-mono text-lg tabular text-foreground">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* dive affordance — the wording lives on the global depth rail, so this
          is purely the chevron, parked above the rail to avoid a double prompt */}
      <motion.button
        type="button"
        onClick={() => goTo(1)}
        aria-label={t.hud.scrollHint}
        className="absolute bottom-28 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <motion.span
          className="block"
          animate={{ y: [0, 7, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          <ChevronsDown className="h-4 w-4 text-primary" />
        </motion.span>
      </motion.button>

      <span className="sr-only">{t.hero.wireframe}</span>
    </section>
  )
}
