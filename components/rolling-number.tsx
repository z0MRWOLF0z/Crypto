"use client"

import { AnimatePresence, motion } from "framer-motion"

/**
 * Vertical digit roller — each glyph column rolls like the complication on a
 * mechanical watch. Non digit glyphs (separators) settle without rolling.
 */
export function RollingNumber({
  value,
  className = "",
  direction = 1,
}: {
  value: string
  className?: string
  direction?: 1 | -1
}) {
  const glyphs = Array.from(value)

  return (
    <span
      className={`inline-flex overflow-hidden font-mono tabular leading-none ${className}`}
      style={{ lineHeight: 1.06 }}
      aria-label={value}
    >
      {glyphs.map((glyph, i) => {
        const isDigit = /\p{Nd}/u.test(glyph)
        return (
          <span key={`${i}-${glyphs.length}`} className="relative inline-block overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={glyph}
                className="inline-block"
                initial={isDigit ? { y: `${direction * 105}%`, opacity: 0 } : { opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={isDigit ? { y: `${direction * -105}%`, opacity: 0 } : { opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 26, mass: 0.6 }}
              >
                {glyph === " " ? "\u00A0" : glyph}
              </motion.span>
            </AnimatePresence>
          </span>
        )
      })}
    </span>
  )
}
