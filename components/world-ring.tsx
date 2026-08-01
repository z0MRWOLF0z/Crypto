"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { Check, MoveHorizontal } from "lucide-react"
import { useLang } from "@/components/language-provider"
import { useSpatial } from "@/components/spatial-provider"
import { PLATFORMS, type PlatformId } from "@/lib/dictionary"

const COUNT = PLATFORMS.length
const STEP = 360 / COUNT // 72deg
const RADIUS = 450
const IDLE_SPEED = 3.2 // deg / second

export function WorldRing({ active }: { active: boolean }) {
  const { t } = useLang()
  const { platform, setPlatform, goTo, px, py } = useSpatial()

  const rotation = useMotionValue(0)
  const smooth = useSpring(rotation, { stiffness: 80, damping: 25, mass: 1.1 })
  const dragging = useRef(false)
  const [frontIndex, setFrontIndex] = useState(0)

  const tiltX = useTransform(py, [-0.5, 0.5], [10, -6])
  const driftY = useTransform(px, [-0.5, 0.5], [-8, 8])

  /* idle auto rotation with authentic inertia handoff */
  useAnimationFrame((_, delta) => {
    if (!active || dragging.current) return
    rotation.set(rotation.get() - (IDLE_SPEED * delta) / 1000)
  })

  /* resolve which card owns the focal point */
  useMemoFrontIndex(smooth, setFrontIndex)

  const snapTo = useCallback(
    (target: number) => {
      const current = rotation.get()
      const desired = -target * STEP
      const turns = Math.round((current - desired) / 360)
      rotation.set(desired + turns * 360)
    },
    [rotation],
  )

  const handleSelect = useCallback(
    (id: PlatformId, i: number) => {
      setPlatform(id)
      snapTo(i)
    },
    [setPlatform, snapTo],
  )

  const frontPlatform = PLATFORMS[frontIndex]

  return (
    <section
      aria-label={t.nav.exchange}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
    >
      {/* header block */}
      <motion.div
        className="absolute top-24 z-20 flex flex-col items-center gap-3 px-6 text-center sm:top-28"
        initial={{ opacity: 0, y: -18 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <span className="micro-label">{t.ring.eyebrow}</span>
        <h2 className="text-balance text-4xl font-semibold tracking-[-0.03em] text-champagne sm:text-6xl">
          {t.ring.title}
        </h2>
        <p className="max-w-md text-pretty text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {t.ring.sub}
        </p>
      </motion.div>

      {/* the cylinder stage */}
      <motion.div
        className="relative h-full w-full"
        style={{ perspective: "1400px" }}
        animate={active ? { opacity: 1 } : { opacity: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          className="absolute left-1/2 top-1/2 h-[300px] w-[220px] preserve-3d sm:h-[380px] sm:w-[300px]"
          style={{
            x: "-50%",
            y: "-50%",
            rotateY: smooth,
            rotateX: tiltX,
            translateY: driftY,
          }}
        >
          {PLATFORMS.map((entry, i) => (
            <RingCard
              key={entry.id}
              entry={entry}
              index={i}
              smooth={smooth}
              armed={platform === entry.id}
              armedLabel={t.ring.selected}
              selectLabel={t.ring.select}
              onSelect={handleSelect}
            />
          ))}
        </motion.div>

        {/* focal reflection floor */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[62%] h-[220px] w-[760px] max-w-[92vw] -translate-x-1/2 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.16) 0%, rgba(212,175,55,0.03) 45%, rgba(2,2,2,0) 72%)",
          }}
        />

        {/* drag surface */}
        <motion.div
          className="absolute inset-0 z-10"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0}
          dragMomentum={false}
          onDragStart={() => {
            dragging.current = true
          }}
          onDrag={(_, info) => {
            rotation.set(rotation.get() + info.delta.x * 0.26)
          }}
          onDragEnd={(_, info) => {
            dragging.current = false
            rotation.set(rotation.get() + info.velocity.x * 0.06)
          }}
          style={{ cursor: "none", touchAction: "pan-y" }}
          data-cursor-hot
        />
      </motion.div>

      {/* focal readout */}
      <motion.div
        className="absolute bottom-20 z-20 flex flex-col items-center gap-4 px-6 sm:bottom-24"
        initial={{ opacity: 0, y: 18 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.7, delay: 0.35 }}
      >
        <div className="flex items-center gap-3 border border-border bg-black/60 px-5 py-3 backdrop-blur-2xl">
          <img
            src={frontPlatform.logo || "/placeholder.svg"}
            alt=""
            aria-hidden
            className="h-5 w-5 object-contain object-center"
          />
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground">
            {frontPlatform.name}
          </span>
          <span className="h-3 w-px bg-border" />
          <button
            type="button"
            onClick={() => {
              setPlatform(frontPlatform.id)
              goTo(3)
            }}
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary transition-opacity hover:opacity-70"
          >
            {platform === frontPlatform.id ? <Check className="h-3 w-3" /> : null}
            {platform === frontPlatform.id ? t.ring.selected : t.ring.select}
          </button>
        </div>

        <span className="flex items-center gap-2 micro-label">
          <MoveHorizontal className="h-3 w-3" />
          {t.ring.dragHint}
        </span>
      </motion.div>
    </section>
  )
}

/* ---------------- card ---------------- */

function RingCard({
  entry,
  index,
  smooth,
  armed,
  armedLabel,
  selectLabel,
  onSelect,
}: {
  entry: (typeof PLATFORMS)[number]
  index: number
  smooth: MotionValue<number>
  armed: boolean
  armedLabel: string
  selectLabel: string
  onSelect: (id: PlatformId, index: number) => void
}) {
  /* frontness: 1 at the focal point, 0 at the far side of the cylinder */
  const frontness = useTransform(smooth, (v) => {
    const angle = ((v + index * STEP) * Math.PI) / 180
    return (Math.cos(angle) + 1) / 2
  })

  const scale = useTransform(frontness, [0, 1], [0.75, 1])
  const opacity = useTransform(frontness, [0, 1], [0.25, 1])
  const blurPx = useTransform(frontness, [0, 0.55, 1], [10, 4, 0])
  const filter = useMotionTemplate`blur(${blurPx}px)`
  const borderOpacity = useTransform(frontness, [0.4, 1], [0, 1])

  return (
    /**
     * Placement and depth-of-field are deliberately split across two layers.
     * The outer shell owns the cylindrical matrix, the inner motion layer owns
     * the lens response — if both lived on one element, Framer Motion's
     * generated transform would overwrite the rotateY/translateZ placement.
     */
    <div
      className="absolute inset-0 preserve-3d"
      style={{ transform: `rotateY(${index * STEP}deg) translateZ(${RADIUS}px)` }}
    >
      <motion.button
        type="button"
        onClick={() => onSelect(entry.id, index)}
        aria-label={entry.name}
        className="relative block h-full w-full border border-border bg-black/60 p-4 text-start backface-hidden backdrop-blur-2xl"
        style={{ scale, opacity, filter }}
      >
        {/* focal gold frame */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-px border border-primary"
          style={{ opacity: borderOpacity, boxShadow: "0 0 40px -8px rgba(212,175,55,0.55)" }}
        />

        {/* asset frame — zero distortion, obsidian padding */}
        <div className="relative flex h-[72%] w-full items-center justify-center overflow-hidden bg-background">
          <img
            src={entry.card || "/placeholder.svg"}
            alt={entry.name}
            className="h-full w-full object-contain object-center"
            draggable={false}
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5">
            <img
              src={entry.logo || "/placeholder.svg"}
              alt=""
              aria-hidden
              className="h-4 w-4 object-contain object-center"
              draggable={false}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
              {entry.name}
            </span>
          </span>
          <span
            className="text-[8px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: armed ? "#D4AF37" : "#8a8580" }}
          >
            {armed ? armedLabel : selectLabel}
          </span>
        </div>

        {/* index tick */}
        <span className="absolute end-4 top-4 font-mono text-[9px] tabular text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
      </motion.button>
    </div>
  )
}

/** keeps a react state copy of whichever card currently owns the focal point */
function useMemoFrontIndex(smooth: MotionValue<number>, set: (i: number) => void) {
  const last = useRef(-1)

  const resolve = useCallback(
    (v: number) => {
      const raw = ((-v / STEP) % COUNT + COUNT) % COUNT
      const i = Math.round(raw) % COUNT
      if (i !== last.current) {
        last.current = i
        set(i)
      }
    },
    [set],
  )

  useMotionValueEvent(smooth, "change", resolve)
  useEffect(() => resolve(smooth.get()), [resolve, smooth])
}
