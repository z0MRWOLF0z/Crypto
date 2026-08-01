"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, FileCheck2, HandCoins, ShieldCheck, Upload, X } from "lucide-react"
import { useLang, useNumberFormat } from "@/components/language-provider"
import { useSpatial } from "@/components/spatial-provider"
import {
  PAYOUTS,
  PLATFORMS,
  WHATSAPP_DISPLAY,
  resolveTier,
  type PayoutId,
} from "@/lib/dictionary"

export function VaultModal() {
  const { t, isRtl } = useLang()
  const { vaultOpen, setVaultOpen, platform, setPlatform, amount } = useSpatial()
  const nf = useNumberFormat()

  const [payout, setPayout] = useState<PayoutId>("biat")
  const [uid, setUid] = useState("")
  const [phone, setPhone] = useState(WHATSAPP_DISPLAY)
  const [file, setFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [sealed, setSealed] = useState(false)
  const [touched, setTouched] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const usd = useMemo(() => {
    const parsed = Number.parseFloat(amount.replace(/[^0-9.]/g, ""))
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  }, [amount])

  const tier = resolveTier(usd)
  const tnd = usd * tier.rate
  const valid = uid.trim().length > 3 && phone.trim().length > 5

  useEffect(() => {
    if (!vaultOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVaultOpen(false)
    }
    window.addEventListener("keydown", onKey)
    closeRef.current?.focus()
    return () => window.removeEventListener("keydown", onKey)
  }, [vaultOpen, setVaultOpen])

  useEffect(() => {
    if (!vaultOpen) {
      const timer = setTimeout(() => setSealed(false), 400)
      return () => clearTimeout(timer)
    }
  }, [vaultOpen])

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault()
    setDragOver(false)
    const dropped = event.dataTransfer.files?.[0]
    if (dropped) setFile(dropped)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setTouched(true)
    if (!valid) return
    setSealed(true)
  }

  return (
    <AnimatePresence>
      {vaultOpen && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ perspective: "1400px" }}
        >
          {/* depth warping backdrop */}
          <motion.button
            type="button"
            aria-label={t.modal.close}
            onClick={() => setVaultOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.modal.title}
            className="relative flex max-h-full w-full max-w-2xl flex-col border border-border bg-black/80 backdrop-blur-2xl"
            initial={{ scale: 0, rotateX: -28, opacity: 0 }}
            animate={{ scale: 1, rotateX: 0, opacity: 1 }}
            exit={{ scale: 0.2, rotateX: 22, opacity: 0 }}
            transition={{ type: "spring", stiffness: 130, damping: 15, mass: 0.9 }}
            style={{ boxShadow: "0 0 120px -30px rgba(212,175,55,0.4)" }}
          >
            {/* holographic scanline */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 overflow-hidden opacity-60"
            >
              <span className="gold-scan absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-primary/12 to-transparent" />
            </span>

            {/* header */}
            <div className="relative flex items-start justify-between gap-4 border-b border-border p-6">
              <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
                  <span className="text-sm font-semibold uppercase tracking-[0.26em] text-foreground">
                    {t.modal.title}
                  </span>
                </span>
                <p className="max-w-md text-pretty text-[11px] leading-relaxed text-muted-foreground">
                  {t.modal.sub}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setVaultOpen(false)}
                aria-label={t.modal.close}
                className="border border-border p-2 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {sealed ? (
                <motion.div
                  key="sealed"
                  className="flex flex-col items-center gap-5 p-10 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                  <motion.span
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-accent"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14 }}
                    style={{ boxShadow: "0 0 44px -8px rgba(16,185,129,0.6)" }}
                  >
                    <Check className="h-7 w-7 text-accent" />
                  </motion.span>
                  <span className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                    {t.modal.sealed}
                  </span>
                  <p className="max-w-sm text-pretty text-xs leading-relaxed text-muted-foreground">
                    {t.modal.sealedSub}
                  </p>
                  <span className="font-mono text-2xl tabular text-champagne" dir="ltr">
                    {nf(tnd, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TND
                  </span>
                  <button
                    type="button"
                    onClick={() => setVaultOpen(false)}
                    className="border border-primary bg-primary px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
                  >
                    {t.modal.done}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  data-scroll-guard
                  className="relative flex flex-col gap-6 overflow-y-auto p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* manifest summary */}
                  <div className="grid grid-cols-2 gap-px border border-border bg-border">
                    <div className="flex flex-col gap-1.5 bg-background/70 p-4">
                      <span className="micro-label">{t.modal.amount}</span>
                      <span className="font-mono text-lg tabular text-foreground" dir="ltr">
                        ${nf(usd, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5 bg-background/70 p-4">
                      <span className="micro-label">{t.modal.receive}</span>
                      <span className="font-mono text-lg tabular text-champagne" dir="ltr">
                        {nf(tnd, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TND
                      </span>
                    </div>
                  </div>

                  {/* platform selector */}
                  <fieldset className="flex flex-col gap-3">
                    <legend className="flex items-baseline gap-2">
                      <span className="micro-label">{t.modal.platform}</span>
                      <span className="text-[9px] text-muted-foreground/60">
                        {t.modal.platformHint}
                      </span>
                    </legend>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {PLATFORMS.map((entry) => {
                        const on = entry.id === platform
                        return (
                          <button
                            key={entry.id}
                            type="button"
                            onClick={() => setPlatform(entry.id)}
                            aria-pressed={on}
                            className="flex flex-col items-center gap-2 border p-3 transition-colors duration-300"
                            style={{
                              borderColor: on ? "#D4AF37" : "#1A1A1A",
                              backgroundColor: on ? "rgba(212,175,55,0.08)" : "transparent",
                            }}
                          >
                            <img
                              src={entry.logo || "/placeholder.svg"}
                              alt=""
                              aria-hidden
                              className="h-5 w-5 object-contain object-center"
                            />
                            <span
                              className="text-center font-mono text-[8px] uppercase tracking-[0.14em]"
                              style={{ color: on ? "#D4AF37" : "#8a8580" }}
                            >
                              {entry.name}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* uid + whatsapp */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-2">
                      <span className="micro-label">{t.modal.uid}</span>
                      <input
                        value={uid}
                        onChange={(event) => setUid(event.target.value)}
                        placeholder={t.modal.uidPlaceholder}
                        dir="ltr"
                        autoComplete="off"
                        className="border border-border bg-background/70 px-4 py-3 font-mono text-xs tabular text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary"
                      />
                      {touched && uid.trim().length <= 3 && (
                        <span className="text-[9px] uppercase tracking-[0.18em] text-destructive">
                          {t.modal.required}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="micro-label">{t.modal.whatsapp}</span>
                      <input
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        dir="ltr"
                        inputMode="tel"
                        autoComplete="tel"
                        className="border border-border bg-background/70 px-4 py-3 font-mono text-xs tabular text-foreground outline-none transition-colors focus:border-accent"
                      />
                    </label>
                  </div>

                  {/* payout selector */}
                  <fieldset className="flex flex-col gap-3">
                    <legend className="flex items-baseline gap-2">
                      <span className="micro-label">{t.modal.payout}</span>
                      <span className="text-[9px] text-muted-foreground/60">
                        {t.modal.payoutHint}
                      </span>
                    </legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PAYOUTS.map((entry) => {
                        const on = entry.id === payout
                        const channel = t.floor.channels[entry.key as keyof typeof t.floor.channels]
                        return (
                          <button
                            key={entry.id}
                            type="button"
                            onClick={() => setPayout(entry.id)}
                            aria-pressed={on}
                            className="flex flex-col items-center gap-2 border p-3 transition-colors duration-300"
                            style={{
                              borderColor: on ? "#D4AF37" : "#1A1A1A",
                              backgroundColor: on ? "rgba(212,175,55,0.08)" : "transparent",
                            }}
                          >
                            <span className="flex h-6 items-center">
                              {entry.logo ? (
                                <img
                                  src={entry.logo || "/placeholder.svg"}
                                  alt=""
                                  aria-hidden
                                  className="h-full max-w-[64px] object-contain object-center"
                                />
                              ) : (
                                <HandCoins className="h-5 w-5 text-primary" aria-hidden />
                              )}
                            </span>
                            <span
                              className="text-center font-mono text-[8px] uppercase tracking-[0.14em]"
                              style={{ color: on ? "#D4AF37" : "#8a8580" }}
                            >
                              {channel.name}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* cryptographic vault dropzone */}
                  <div
                    onDragOver={(event) => {
                      event.preventDefault()
                      setDragOver(true)
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={onDrop}
                    className="relative"
                  >
                    <input
                      ref={inputRef}
                      type="file"
                      accept="image/*,application/pdf"
                      className="sr-only"
                      onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                    />
                    <motion.button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      className={`flex w-full flex-col items-center gap-3 border-2 border-dashed px-6 py-8 transition-colors duration-300 ${
                        file ? "vault-glow" : ""
                      }`}
                      style={{
                        borderColor: dragOver || file ? "#10b981" : "#1A1A1A",
                        backgroundColor:
                          dragOver || file ? "rgba(16,185,129,0.07)" : "rgba(2,2,2,0.5)",
                      }}
                      animate={dragOver ? { scale: 1.015 } : file ? { scale: [1.04, 1] } : { scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    >
                      <motion.span
                        animate={dragOver || file ? { y: -3, rotate: file ? 0 : -8 } : { y: 0, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      >
                        {file ? (
                          <FileCheck2 className="h-7 w-7 text-accent" aria-hidden />
                        ) : (
                          <Upload
                            className="h-7 w-7"
                            style={{ color: dragOver ? "#10b981" : "#8a8580" }}
                            aria-hidden
                          />
                        )}
                      </motion.span>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                        style={{ color: dragOver || file ? "#10b981" : "#f5f3ef" }}
                      >
                        {file ? t.modal.dropDone : dragOver ? t.modal.dropActive : t.modal.dropTitle}
                      </span>
                      <span className="max-w-xs text-pretty text-center text-[10px] leading-relaxed text-muted-foreground">
                        {file ? file.name : t.modal.dropSub}
                      </span>
                    </motion.button>

                    {file && (
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null)
                          if (inputRef.current) inputRef.current.value = ""
                        }}
                        className={`absolute top-3 text-[9px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-destructive ${
                          isRtl ? "left-3" : "right-3"
                        }`}
                      >
                        {t.modal.remove}
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group relative flex items-center justify-center gap-3 overflow-hidden border border-primary bg-primary px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    {t.modal.submit}
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
