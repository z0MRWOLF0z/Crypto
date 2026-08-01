"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Lock, ShieldCheck } from "lucide-react"
import { useLang, useNumberFormat } from "@/components/language-provider"
import { useSpatial } from "@/components/spatial-provider"
import { RollingNumber } from "@/components/rolling-number"
import { PLATFORMS, TIERS, resolveTier, WHATSAPP_DISPLAY } from "@/lib/dictionary"

const QUICK = [100, 500, 1000, 2500]

export function WorldVault({ active }: { active: boolean }) {
  const { t, isRtl } = useLang()
  const { amount, setAmount, platform, setVaultOpen } = useSpatial()
  const nf = useNumberFormat()

  const usd = useMemo(() => {
    const parsed = Number.parseFloat(amount.replace(/[^0-9.]/g, ""))
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  }, [amount])

  const tier = resolveTier(usd)
  const tnd = usd * tier.rate
  const activePlatform = PLATFORMS.find((p) => p.id === platform) ?? PLATFORMS[0]

  const nextTier = TIERS.find((entry) => entry.min > usd)
  const gap = nextTier ? nextTier.min - usd : 0

  return (
    <section aria-label={t.nav.vault} className="relative h-full w-full overflow-hidden">
      <div
        data-scroll-guard
        className="relative z-10 h-full w-full overflow-y-auto px-5 pb-16 pt-28 sm:px-10 sm:pt-32"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
          {/* heading */}
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: -16 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="micro-label">{t.calc.eyebrow}</span>
            <h2 className="text-balance text-4xl font-semibold tracking-[-0.03em] text-champagne sm:text-6xl">
              {t.calc.title}
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{t.calc.sub}</p>
          </motion.div>

          {/* control desk */}
          <motion.div
            className="grid gap-px border border-border bg-border lg:grid-cols-2"
            initial={{ opacity: 0, y: 30, rotateX: -8 }}
            animate={
              active ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 30, rotateX: -8 }
            }
            transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.28 }}
            style={{ transformPerspective: 1200 }}
          >
            {/* INPUT */}
            <div className="flex flex-col gap-5 bg-black/70 p-6 backdrop-blur-2xl sm:p-8">
              <label htmlFor="otc-amount" className="micro-label">
                {t.calc.youSend}
              </label>
              <div className="flex items-baseline gap-3 border-b border-border pb-4">
                <span className="font-mono text-2xl text-muted-foreground">$</span>
                <input
                  id="otc-amount"
                  inputMode="decimal"
                  autoComplete="off"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value.replace(/[^0-9.]/g, ""))}
                  placeholder="0"
                  dir="ltr"
                  className="w-full bg-transparent font-mono text-4xl tabular text-foreground outline-none placeholder:text-muted-foreground/40 sm:text-5xl"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  USD
                </span>
              </div>

              {/* quick volume */}
              <div className="flex flex-col gap-3">
                <span className="micro-label">{t.calc.quickFill}</span>
                <div className="flex flex-wrap gap-2">
                  {QUICK.map((q) => {
                    const on = usd === q
                    return (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setAmount(String(q))}
                        className="border px-3.5 py-2 font-mono text-[11px] tabular transition-colors duration-300"
                        style={{
                          borderColor: on ? "#D4AF37" : "#1A1A1A",
                          color: on ? "#D4AF37" : "#8a8580",
                          backgroundColor: on ? "rgba(212,175,55,0.08)" : "transparent",
                        }}
                        dir="ltr"
                      >
                        ${nf(q)}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* armed platform */}
              <div className="mt-auto flex items-center gap-3 border border-border bg-background/60 px-4 py-3">
                <img
                  src={activePlatform.logo || "/placeholder.svg"}
                  alt=""
                  aria-hidden
                  className="h-5 w-5 object-contain object-center"
                />
                <span className="flex flex-col leading-none">
                  <span className="micro-label !text-[8px]">{t.modal.platform}</span>
                  <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
                    {activePlatform.name}
                  </span>
                </span>
              </div>
            </div>

            {/* OUTPUT */}
            <div className="relative flex flex-col gap-5 overflow-hidden bg-black/70 p-6 backdrop-blur-2xl sm:p-8">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    "radial-gradient(ellipse at 80% 0%, rgba(212,175,55,0.12) 0%, rgba(2,2,2,0) 62%)",
                }}
              />

              <div className="relative flex items-center justify-between gap-3">
                <span className="micro-label">{t.calc.youReceive}</span>
                <TierBadge label={t.calc[tier.labelKey]} />
              </div>

              <div className="relative flex flex-wrap items-baseline gap-3 border-b border-border pb-4">
                <RollingNumber
                  value={nf(tnd, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  className="text-4xl text-champagne sm:text-5xl"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  TND
                </span>
              </div>

              <dl className="relative grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <dt className="micro-label">{t.calc.rate}</dt>
                  <dd className="font-mono text-sm tabular text-foreground">
                    <RollingNumber value={nf(tier.rate, { minimumFractionDigits: 2 })} />
                    <span className="ms-1.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {t.calc.perDollar}
                    </span>
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5">
                  <dt className="micro-label">{t.calc.tier}</dt>
                  <dd className="font-mono text-sm tabular text-foreground" dir="ltr">
                    {`$${nf(tier.min)}`}
                    {Number.isFinite(tier.max) ? ` — $${nf(tier.max as number)}` : "+"}
                  </dd>
                </div>
              </dl>

              <p className="relative text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {nextTier
                  ? t.calc.nextTier.replace("{amount}", nf(Math.ceil(gap)))
                  : t.calc.bestTier}
              </p>

              <button
                type="button"
                onClick={() => setVaultOpen(true)}
                disabled={usd <= 0}
                className="group relative mt-auto flex items-center justify-center gap-3 overflow-hidden border border-primary bg-primary px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:border-border disabled:bg-secondary disabled:text-muted-foreground disabled:hover:scale-100"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{t.calc.initialize}</span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                    isRtl ? "rotate-180 group-hover:-translate-x-1" : ""
                  }`}
                />
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>
            </div>
          </motion.div>

          {/* tier ladder */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 26 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <span className="micro-label border-t border-border pt-5">{t.calc.ladder}</span>
            <div className="grid gap-px bg-border sm:grid-cols-3">
              {TIERS.map((entry) => {
                const on = entry.id === tier.id
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setAmount(String(entry.min))}
                    className="relative flex flex-col items-start gap-3 bg-black/70 p-5 text-start backdrop-blur-2xl transition-colors duration-500"
                    style={{ backgroundColor: on ? "rgba(212,175,55,0.07)" : undefined }}
                  >
                    {on && (
                      <motion.span
                        layoutId="tier-marker"
                        className="absolute inset-x-0 top-0 h-px bg-primary"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      />
                    )}
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                      style={{ color: on ? "#D4AF37" : "#8a8580" }}
                    >
                      {t.calc[entry.labelKey]}
                    </span>
                    <span className="font-mono text-xl tabular text-foreground" dir="ltr">
                      {nf(entry.rate, { minimumFractionDigits: 2 })}{" "}
                      <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        TND
                      </span>
                    </span>
                    <span className="font-mono text-[10px] tabular text-muted-foreground" dir="ltr">
                      {`$${nf(entry.min)}`}
                      {Number.isFinite(entry.max) ? ` — $${nf(entry.max as number)}` : "+"}
                    </span>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* footer */}
          <motion.footer
            className="flex flex-col gap-4 border-t border-border pt-6"
            initial={{ opacity: 0 }}
            animate={active ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <p className="flex items-start gap-2.5 text-pretty text-[10px] leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
              {t.footer.disclaimer}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="micro-label">
                {t.brand} — {t.footer.desk}
              </span>
              <span className="flex items-center gap-4">
                <span className="font-mono text-[10px] tabular text-muted-foreground" dir="ltr">
                  {WHATSAPP_DISPLAY}
                </span>
                <span className="micro-label">{t.footer.rights}</span>
              </span>
            </div>
          </motion.footer>
        </div>
      </div>
    </section>
  )
}

/** Active tier badge — morphs and pulses with a liquid gold gradient. */
function TierBadge({ label }: { label: string }) {
  return (
    <motion.span
      key={label}
      className="relative overflow-hidden border border-primary/60 px-3 py-1.5"
      initial={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <motion.span
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(212,175,55,0) 0%, rgba(212,175,55,0.42) 45%, rgba(246,230,180,0.55) 55%, rgba(212,175,55,0) 100%)",
          backgroundSize: "260% 100%",
        }}
        animate={{ backgroundPosition: ["0% 0%", "260% 0%"] }}
        transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />
      <span className="relative text-[9px] font-semibold uppercase tracking-[0.24em] text-primary">
        {label}
      </span>
    </motion.span>
  )
}
