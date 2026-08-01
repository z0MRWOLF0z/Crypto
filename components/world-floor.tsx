"use client"

import { motion, useTransform } from "framer-motion"
import { HandCoins } from "lucide-react"
import { useLang } from "@/components/language-provider"
import { useSpatial } from "@/components/spatial-provider"
import { PAYOUTS } from "@/lib/dictionary"

export function WorldFloor({ active }: { active: boolean }) {
  const { t } = useLang()
  const { px, py } = useSpatial()

  const floorX = useTransform(px, [-0.5, 0.5], ["2%", "-2%"])
  const archY = useTransform(py, [-0.5, 0.5], ["-3%", "3%"])

  const manifesto = [t.floor.manifestoA, t.floor.manifestoB, t.floor.manifestoC, t.floor.manifestoD]

  const channels = PAYOUTS.map((p) => ({
    ...p,
    ...t.floor.channels[p.key as keyof typeof t.floor.channels],
  }))

  const pillars = [t.floor.pillars.a, t.floor.pillars.b, t.floor.pillars.c]

  return (
    <section aria-label={t.nav.about} className="relative h-full w-full overflow-hidden">
      {/* architectural plates */}
      <motion.div aria-hidden className="absolute inset-0" style={{ y: archY }}>
        <img
          src="/bg-architecture.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-40"
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[58%]"
        style={{ x: floorX }}
      >
        <img
          src="/bg-digital-floor.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-black/85 backdrop-blur-3xl" />

      {/* content */}
      <div
        data-scroll-guard
        className="relative z-10 h-full w-full overflow-y-auto px-5 pb-16 pt-28 sm:px-10 sm:pt-32"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            {/* kinetic manifesto */}
            <div className="flex flex-col gap-5">
              <motion.span
                className="micro-label"
                initial={{ opacity: 0, x: -12 }}
                animate={active ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                {t.floor.eyebrow} — {t.floor.title}
              </motion.span>

              <h2 className="flex flex-col text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.85rem]">
                {manifesto.map((line, i) => (
                  <span key={i} className="block overflow-hidden pb-1">
                    <motion.span
                      className={`block ${i > 1 ? "text-champagne" : "text-foreground"}`}
                      initial={{ y: "115%", opacity: 0 }}
                      animate={active ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 58,
                        damping: 18,
                        delay: 0.28 + i * 0.11,
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h2>
            </div>

            {/* doctrine pillars */}
            <div className="flex flex-col border border-border bg-black/60 backdrop-blur-2xl">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.k}
                  className={`flex flex-col gap-2 px-6 py-5 ${i > 0 ? "border-t border-border" : ""}`}
                  initial={{ opacity: 0, y: 22 }}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.12 }}
                >
                  <span className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-primary">
                      {pillar.k}
                    </span>
                  </span>
                  <p className="text-pretty text-xs leading-relaxed text-muted-foreground">
                    {pillar.v}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* infrastructure columns */}
          <div className="flex flex-col gap-6">
            <motion.div
              className="flex flex-col gap-2 border-t border-border pt-6"
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
            >
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
                {t.floor.infraTitle}
              </h3>
              <p className="max-w-xl text-pretty text-xs leading-relaxed text-muted-foreground">
                {t.floor.infraSub}
              </p>
            </motion.div>

            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {channels.map((channel, i) => (
                <motion.article
                  key={channel.id}
                  className="group relative flex flex-col gap-4 bg-black/70 p-6 backdrop-blur-2xl transition-colors duration-500 hover:bg-black/40"
                  initial={{ opacity: 0, y: 30 }}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ type: "spring", stiffness: 62, damping: 18, delay: 0.85 + i * 0.1 }}
                >
                  <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

                  <span className="flex h-12 items-center">
                    {channel.logo ? (
                      <img
                        src={channel.logo || "/placeholder.svg"}
                        alt={channel.name}
                        className="h-full max-w-[120px] object-contain object-center"
                      />
                    ) : (
                      <HandCoins className="h-8 w-8 text-primary" aria-hidden />
                    )}
                  </span>

                  <span className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
                      {channel.name}
                    </span>
                    <span className="text-pretty text-xs leading-relaxed text-muted-foreground">
                      {channel.desc}
                    </span>
                  </span>

                  <span className="mt-auto font-mono text-[9px] tabular text-muted-foreground/60">
                    {String(i + 1).padStart(2, "0")} / {String(channels.length).padStart(2, "0")}
                  </span>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
