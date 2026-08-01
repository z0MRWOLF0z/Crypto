"use client"

import { motion } from "framer-motion"
import { useLang, useNumberFormat } from "@/components/language-provider"
import { useSpatial, WORLDS } from "@/components/spatial-provider"

/**
 * Depth gauge pinned to the bottom edge. Reads as instrumentation rather than
 * navigation chrome, and doubles as a direct jump control.
 */
export function TravelRail() {
  const { t, isRtl } = useLang()
  const { index, goTo } = useSpatial()
  const fmt = useNumberFormat()

  const labels = [t.nav.origin, t.nav.exchange, t.nav.about, t.nav.vault]

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-center gap-3 pb-6"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-border bg-black/60 px-3 py-2 backdrop-blur-2xl">
        {WORLDS.map((world, i) => {
          const isActive = i === index
          return (
            <button
              key={world}
              type="button"
              onClick={() => goTo(i)}
              aria-current={isActive ? "true" : undefined}
              aria-label={`${t.hud.world} ${fmt(i + 1)} ${t.hud.of} ${fmt(WORLDS.length)} — ${labels[i]}`}
              className="group relative flex h-8 items-center gap-2 rounded-full px-2 outline-none transition-colors focus-visible:ring-1 focus-visible:ring-primary/70"
            >
              <span
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  isActive ? "w-9 bg-primary" : "w-4 bg-border group-hover:bg-muted-foreground"
                }`}
              />
              {isActive ? (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  className="whitespace-nowrap text-[10px] uppercase tracking-widest text-primary"
                >
                  {labels[i]}
                </motion.span>
              ) : null}
            </button>
          )
        })}
      </div>

      <p className="micro-label">{t.hud.scrollHint}</p>
    </div>
  )
}
