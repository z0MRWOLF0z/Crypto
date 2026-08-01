"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { dict, type Dictionary, type Lang } from "@/lib/dictionary"

type LanguageContextValue = {
  lang: Lang
  dir: "ltr" | "rtl"
  isRtl: boolean
  t: Dictionary
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en")

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    if (typeof document !== "undefined") {
      const nextDir = next === "ar" ? "rtl" : "ltr"
      document.documentElement.setAttribute("lang", next)
      document.documentElement.setAttribute("dir", nextDir)
    }
  }, [])

  const value = useMemo<LanguageContextValue>(() => {
    const isRtl = lang === "ar"
    return {
      lang,
      dir: isRtl ? "rtl" : "ltr",
      isRtl,
      t: dict[lang] as unknown as Dictionary,
      setLang,
    }
  }, [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider")
  return ctx
}

/** Localised numeral formatting so even the digits speak the active language. */
export function useNumberFormat() {
  const { lang } = useLang()
  return useCallback(
    (value: number, opts?: Intl.NumberFormatOptions) => {
      const locale = lang === "ar" ? "ar-TN" : lang === "fr" ? "fr-TN" : "en-US"
      return new Intl.NumberFormat(locale, opts).format(value)
    },
    [lang],
  )
}
