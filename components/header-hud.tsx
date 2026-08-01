"use client"

import { motion, useTransform } from "framer-motion"
import { useLang } from "@/components/language-provider"
import { useSpatial } from "@/components/spatial-provider"
import { LANGS, WHATSAPP_DISPLAY, WHATSAPP_HREF } from "@/lib/dictionary"

export function HeaderHud() {
  const { t, lang, setLang, isRtl } = useLang()
  const { px, py, goTo } = useSpatial()

  const rotY = useTransform(px, [-0.5, 0.5], [-9, 9])
  const rotX = useTransform(py, [-0.5, 0.5], [7, -7])

  return (
    <header
      className={`fixed top-4 z-[90] flex flex-col gap-3 sm:top-6 ${
        isRtl ? "right-4 items-end sm:right-8" : "left-4 items-start sm:left-8"
      }`}
      style={{ perspective: "800px" }}
    >
      {/* brand */}
      <motion.button
        type="button"
        onClick={() => goTo(0)}
        className="group flex items-center gap-3 text-start"
        style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center border border-border bg-black/60 backdrop-blur-2xl">
          <span className="h-2.5 w-2.5 rotate-45 border border-primary bg-primary/25 shadow-[0_0_14px_rgba(212,175,55,0.7)]" />
          <span className="absolute inset-0 gold-scan bg-gradient-to-b from-transparent via-primary/25 to-transparent" />
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-foreground transition-colors group-hover:text-primary">
            {t.brand}
          </span>
          <span className="mt-1 micro-label">{t.brandTag}</span>
        </span>
      </motion.button>

      <div className={`flex flex-wrap items-center gap-2 ${isRtl ? "justify-end" : ""}`}>
        {/* 3D language pill */}
        <motion.div
          role="group"
          aria-label={t.hud.language}
          className="relative flex items-center gap-0.5 overflow-hidden rounded-full border border-border bg-black/60 p-0.5 backdrop-blur-2xl"
          style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
        >
          {LANGS.map((entry) => {
            const active = entry.code === lang
            return (
              <button
                key={entry.code}
                type="button"
                onClick={() => setLang(entry.code)}
                aria-pressed={active}
                aria-label={entry.label}
                className="relative rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300"
                style={{ color: active ? "#060502" : "#8a8580" }}
              >
                {active && (
                  <motion.span
                    layoutId="lang-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    style={{ boxShadow: "0 0 20px rgba(212,175,55,0.45)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{entry.short}</span>
              </button>
            )
          })}
        </motion.div>

        {/* whatsapp badge */}
        <motion.a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 rounded-full border border-border bg-black/60 px-3 py-1.5 backdrop-blur-2xl transition-colors hover:border-accent/60"
          style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="flex flex-col leading-none">
            <span className="micro-label !text-[8px]">{t.hud.whatsapp}</span>
            <span
              className="mt-1 font-mono text-[11px] tabular text-foreground transition-colors group-hover:text-accent"
              dir="ltr"
            >
              {WHATSAPP_DISPLAY}
            </span>
          </span>
        </motion.a>
      </div>
    </header>
  )
}
