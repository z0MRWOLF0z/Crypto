import type { Metadata, Viewport } from "next"
import { Archivo, JetBrains_Mono, Noto_Sans_Arabic } from "next/font/google"
import { LanguageProvider } from "@/components/language-provider"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-jb",
  display: "swap",
})

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
})

export const metadata: Metadata = {
  title: "RechargeTN — Liquid Crypto, Local Freedom",
  description:
    "RechargeTN is an architectural over the counter desk converting crypto into Tunisian dinar. Tiered OTC rates from 3.25 TND, settlement via BIAT, E Dinar, Wafacash or hand to hand in Sousse.",
  keywords: [
    "RechargeTN",
    "OTC crypto Tunisia",
    "crypto to TND",
    "Tunisian dinar exchange",
    "Binance Tunisia",
    "Wafacash payout",
  ],
  openGraph: {
    title: "RechargeTN — Liquid Crypto, Local Freedom",
    description:
      "Over the counter crypto to Tunisian dinar settlement. Published tiers, no custody, receipted every leg.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#020202",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${archivo.variable} ${jetbrains.variable} ${notoArabic.variable} bg-background`}
    >
      <body className="bg-background text-foreground font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
