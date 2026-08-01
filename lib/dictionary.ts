export type Lang = "en" | "fr" | "ar"

export const LANGS: { code: Lang; short: string; label: string }[] = [
  { code: "en", short: "EN", label: "English" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "ar", short: "AR", label: "العربية" },
]

/**
 * Centralised copy source. LITERALLY every pixel of text in the platform is
 * resolved from here, so the whole installation re-languages on the fly.
 *
 * Arabic rule: standard Arabic script, and never any hyphen characters inside
 * words. All entries below are hyphen free.
 */
export const dict = {
  en: {
    dir: "ltr",
    brand: "RECHARGETN",
    brandTag: "OTC Desk",

    nav: {
      label: "Spatial Index",
      about: "About",
      exchange: "Exchange",
      vault: "Vault",
      origin: "Origin",
      hint: "Select a quadrant to dive",
    },

    hud: {
      language: "Language",
      whatsapp: "WhatsApp Desk",
      live: "Desk Live",
      world: "World",
      of: "of",
      scrollHint: "Scroll, drag or use arrow keys to travel",
      enter: "Enter",
    },

    hero: {
      eyebrow: "Tunisia OTC Liquidity Layer",
      titleA: "Liquid Crypto,",
      titleB: "Local Freedom.",
      sub: "An architectural over the counter desk moving digital assets into Tunisian dinar with settlement you can stand on. No custody games. No hidden spread.",
      ctaPrimary: "Enter the Exchange",
      ctaSecondary: "Read the Doctrine",
      statRate: "Best Desk Rate",
      statSettle: "Median Settlement",
      statSettleValue: "9 min",
      statVolume: "Cleared Volume",
      statVolumeValue: "$4.2M",
      wireframe: "Holographic Liquidity Core",
    },

    ring: {
      eyebrow: "World Two",
      title: "The Platform Ring",
      sub: "Drag the cylinder. Every rail we settle against orbits the focal point. Select one to arm the vault.",
      selected: "Armed Rail",
      select: "Select Rail",
      dragHint: "Drag horizontally to rotate the ring",
      supported: "Supported Rails",
    },

    floor: {
      eyebrow: "World Three",
      title: "The Digital Floor",
      manifestoA: "We who stand tall on the floor",
      manifestoB: "do not trade in promises.",
      manifestoC: "We move value like architecture:",
      manifestoD: "load bearing, measured, permanent.",
      infraTitle: "Local Payout Infrastructure",
      infraSub: "Four settlement channels across the republic, each one audited by hand before release.",
      channels: {
        biat: { name: "BIAT Transfer", desc: "Direct bank wire into any BIAT held account, cleared same banking day." },
        edinar: { name: "E Dinar", desc: "Instant postal e dinar credit for accounts across every governorate." },
        wafacash: { name: "Wafacash", desc: "Cash collection at any Wafacash counter with reference code only." },
        hand: { name: "Hand to Hand", desc: "Physical settlement in Sousse, arranged with the desk operator directly." },
      },
      pillars: {
        a: { k: "Custody", v: "Never held. Funds route desk to rail without resting." },
        b: { k: "Spread", v: "Published tiers only. What you read is what you clear." },
        c: { k: "Proof", v: "Every leg receipted, hashed and mirrored to you." },
      },
    },

    calc: {
      eyebrow: "World Four",
      title: "OTC Control Desk",
      sub: "Enter volume. The tier resolves itself.",
      youSend: "You Send",
      youReceive: "You Receive",
      rate: "Applied Rate",
      tier: "Volume Tier",
      tierOne: "Tier I",
      tierTwo: "Tier II",
      tierThree: "Tier III",
      tierRange: "Range",
      perDollar: "per USD",
      initialize: "Initialize Transfer",
      quickFill: "Quick Volume",
      nextTier: "Add {amount} USD to unlock",
      bestTier: "Deepest tier unlocked",
      ladder: "Tier Ladder",
    },

    modal: {
      title: "Secure Vault",
      sub: "Sealed channel. Complete the manifest and the desk operator confirms on WhatsApp within minutes.",
      platform: "Source Platform",
      platformHint: "Where the asset leaves from",
      uid: "Wallet UID",
      uidPlaceholder: "Paste your exchange UID",
      whatsapp: "Your WhatsApp",
      payout: "Local Payout",
      payoutHint: "Where the dinar lands",
      amount: "Volume",
      receive: "Settlement",
      dropTitle: "Cryptographic Receipt Vault",
      dropSub: "Drop the transfer receipt, or tap to browse",
      dropActive: "Release to seal",
      dropDone: "Receipt sealed",
      remove: "Remove",
      submit: "Seal and Transmit",
      close: "Close vault",
      sealed: "Manifest Sealed",
      sealedSub: "The desk has your manifest. Operator contact incoming on WhatsApp.",
      done: "Return to Desk",
      required: "Required",
    },

    footer: {
      rights: "All rights reserved",
      desk: "Sousse, Tunisia",
      disclaimer: "RechargeTN is an over the counter settlement desk. Rates are indicative until a manifest is sealed.",
    },
  },

  fr: {
    dir: "ltr",
    brand: "RECHARGETN",
    brandTag: "Bureau OTC",

    nav: {
      label: "Index Spatial",
      about: "À propos",
      exchange: "Échange",
      vault: "Coffre",
      origin: "Origine",
      hint: "Choisissez un quadrant pour plonger",
    },

    hud: {
      language: "Langue",
      whatsapp: "Bureau WhatsApp",
      live: "Bureau actif",
      world: "Monde",
      of: "sur",
      scrollHint: "Défilez, glissez ou utilisez les flèches pour voyager",
      enter: "Entrer",
    },

    hero: {
      eyebrow: "Couche de liquidité OTC Tunisie",
      titleA: "Crypto liquide,",
      titleB: "Liberté locale.",
      sub: "Un bureau de gré à gré architectural qui convertit les actifs numériques en dinar tunisien avec un règlement solide. Aucune garde. Aucun écart caché.",
      ctaPrimary: "Entrer dans l’échange",
      ctaSecondary: "Lire la doctrine",
      statRate: "Meilleur taux",
      statSettle: "Règlement médian",
      statSettleValue: "9 min",
      statVolume: "Volume réglé",
      statVolumeValue: "4,2 M$",
      wireframe: "Noyau de liquidité holographique",
    },

    ring: {
      eyebrow: "Monde Deux",
      title: "L’anneau des plateformes",
      sub: "Faites tourner le cylindre. Chaque rail de règlement orbite autour du point focal. Sélectionnez pour armer le coffre.",
      selected: "Rail armé",
      select: "Choisir le rail",
      dragHint: "Glissez horizontalement pour faire tourner l’anneau",
      supported: "Rails pris en charge",
    },

    floor: {
      eyebrow: "Monde Trois",
      title: "Le sol numérique",
      manifestoA: "Nous qui tenons debout sur ce sol",
      manifestoB: "ne négocions pas des promesses.",
      manifestoC: "Nous déplaçons la valeur comme une architecture :",
      manifestoD: "porteuse, mesurée, permanente.",
      infraTitle: "Infrastructure de paiement locale",
      infraSub: "Quatre canaux de règlement dans la république, chacun vérifié à la main avant libération.",
      channels: {
        biat: { name: "Virement BIAT", desc: "Virement bancaire direct vers tout compte BIAT, réglé le jour ouvré." },
        edinar: { name: "E Dinar", desc: "Crédit e dinar postal instantané dans tous les gouvernorats." },
        wafacash: { name: "Wafacash", desc: "Retrait en espèces à tout guichet Wafacash avec un code de référence." },
        hand: { name: "Main à main", desc: "Règlement physique à Sousse, organisé avec l’opérateur du bureau." },
      },
      pillars: {
        a: { k: "Garde", v: "Jamais détenue. Les fonds passent du bureau au rail sans repos." },
        b: { k: "Écart", v: "Uniquement des paliers publiés. Ce que vous lisez est ce que vous obtenez." },
        c: { k: "Preuve", v: "Chaque étape est justifiée, hachée et transmise." },
      },
    },

    calc: {
      eyebrow: "Monde Quatre",
      title: "Pupitre de contrôle OTC",
      sub: "Entrez le volume. Le palier se résout seul.",
      youSend: "Vous envoyez",
      youReceive: "Vous recevez",
      rate: "Taux appliqué",
      tier: "Palier de volume",
      tierOne: "Palier I",
      tierTwo: "Palier II",
      tierThree: "Palier III",
      tierRange: "Plage",
      perDollar: "par USD",
      initialize: "Lancer le transfert",
      quickFill: "Volume rapide",
      nextTier: "Ajoutez {amount} USD pour débloquer",
      bestTier: "Palier le plus profond débloqué",
      ladder: "Échelle des paliers",
    },

    modal: {
      title: "Coffre sécurisé",
      sub: "Canal scellé. Complétez le manifeste et l’opérateur confirme sur WhatsApp en quelques minutes.",
      platform: "Plateforme source",
      platformHint: "D’où part l’actif",
      uid: "UID du portefeuille",
      uidPlaceholder: "Collez votre UID d’échange",
      whatsapp: "Votre WhatsApp",
      payout: "Paiement local",
      payoutHint: "Où atterrit le dinar",
      amount: "Volume",
      receive: "Règlement",
      dropTitle: "Coffre de reçus cryptographiques",
      dropSub: "Déposez le reçu de transfert, ou touchez pour parcourir",
      dropActive: "Relâchez pour sceller",
      dropDone: "Reçu scellé",
      remove: "Retirer",
      submit: "Sceller et transmettre",
      close: "Fermer le coffre",
      sealed: "Manifeste scellé",
      sealedSub: "Le bureau a votre manifeste. Contact de l’opérateur à venir sur WhatsApp.",
      done: "Retour au bureau",
      required: "Requis",
    },

    footer: {
      rights: "Tous droits réservés",
      desk: "Sousse, Tunisie",
      disclaimer:
        "RechargeTN est un bureau de règlement de gré à gré. Les taux sont indicatifs jusqu’au scellement d’un manifeste.",
    },
  },

  ar: {
    dir: "rtl",
    brand: "ريشارج تونس",
    brandTag: "مكتب الصرف",

    nav: {
      label: "الفهرس الفضائي",
      about: "علينا",
      exchange: "التبديل",
      vault: "الخزنة",
      origin: "البداية",
      hint: "اختار ربع باش تغوص فيه",
    },

    hud: {
      language: "اللغة",
      whatsapp: "مكتب واتساب",
      live: "المكتب خدّام",
      world: "عالم",
      of: "من",
      scrollHint: "دوّر، جرجر ولا استعمل الأسهم باش تتنقل",
      enter: "أدخل",
    },

    hero: {
      eyebrow: "طبقة السيولة للصرف في تونس",
      titleA: "كريبتو سائل،",
      titleB: "حرية محلية.",
      sub: "مكتب صرف مباشر مبني بإتقان، ينقّل الأصول الرقمية للدينار التونسي بتسوية تنجم تتّكل عليها. حتى حجز للفلوس. حتى فارق مخفي.",
      ctaPrimary: "أدخل للتبديل",
      ctaSecondary: "أقرا المبادئ",
      statRate: "أحسن سعر",
      statSettle: "معدل وقت التسوية",
      statSettleValue: "٩ دقائق",
      statVolume: "الحجم المسوّى",
      statVolumeValue: "٤٫٢ مليون دولار",
      wireframe: "نواة السيولة المجسّمة",
    },

    ring: {
      eyebrow: "العالم الثاني",
      title: "حلقة المنصّات",
      sub: "جرجر الأسطوانة. كل منصّة نخدمو معاها تدور حول نقطة التركيز. اختار واحدة باش تحضّر الخزنة.",
      selected: "المنصّة المختارة",
      select: "اختار المنصّة",
      dragHint: "جرجر أفقيا باش تدوّر الحلقة",
      supported: "المنصّات المدعومة",
    },

    floor: {
      eyebrow: "العالم الثالث",
      title: "الأرضية الرقمية",
      manifestoA: "أحنا اللي واقفين شامخين فوق هاذي الأرضية",
      manifestoB: "ما نبيعوش وعود.",
      manifestoC: "نحرّكو القيمة كيما العمارة:",
      manifestoD: "حاملة، مقيسة، ثابتة.",
      infraTitle: "بنية الدفع المحلية",
      infraSub: "أربع قنوات تسوية في الجمهورية، كل واحدة تتفقّد باليد قبل الإفراج.",
      channels: {
        biat: { name: "تحويل بياة", desc: "تحويل بنكي مباشر لأي حساب في بياة، يتسوّى في نفس اليوم البنكي." },
        edinar: { name: "الدينار الإلكتروني", desc: "تعبئة فورية للدينار الإلكتروني البريدي في كل الولايات." },
        wafacash: { name: "وفاكاش", desc: "استلام نقدي في أي شبّاك وفاكاش برمز مرجعي وحده." },
        hand: { name: "يد بيد", desc: "تسوية حضورية في سوسة، تتنظّم مباشرة مع مسؤول المكتب." },
      },
      pillars: {
        a: { k: "الحفظ", v: "عمرنا ما نحجزو. الفلوس تعدّي من المكتب للمنصّة بلا وقفة." },
        b: { k: "الفارق", v: "أسعار معلنة برك. اللي تقراه هو اللي تاخذه." },
        c: { k: "الإثبات", v: "كل خطوة عندها وصل، مشفّر ويتبعثلك." },
      },
    },

    calc: {
      eyebrow: "العالم الرابع",
      title: "مكتب التحكّم في الصرف",
      sub: "أدخل المبلغ. الدرجة تتحدّد وحدها.",
      youSend: "تبعث",
      youReceive: "تستلم",
      rate: "السعر المطبّق",
      tier: "درجة الحجم",
      tierOne: "الدرجة الأولى",
      tierTwo: "الدرجة الثانية",
      tierThree: "الدرجة الثالثة",
      tierRange: "المجال",
      perDollar: "للدولار",
      initialize: "ابدا التحويل",
      quickFill: "مبالغ سريعة",
      nextTier: "زيد {amount} دولار باش تفتح",
      bestTier: "أعمق درجة مفتوحة",
      ladder: "سلّم الدرجات",
    },

    modal: {
      title: "الخزنة الآمنة",
      sub: "قناة مقفولة. كمّل البيانات ومسؤول المكتب يأكّد معاك على واتساب في دقائق.",
      platform: "منصّة الإرسال",
      platformHint: "من وين يخرج الأصل",
      uid: "معرّف المحفظة",
      uidPlaceholder: "لصّق المعرّف متاع المنصّة",
      whatsapp: "الواتساب متاعك",
      payout: "طريقة الاستلام",
      payoutHint: "وين ينزل الدينار",
      amount: "المبلغ",
      receive: "التسوية",
      dropTitle: "خزنة الوصولات المشفّرة",
      dropSub: "حطّ وصل التحويل، ولا أنقز باش تختار ملف",
      dropActive: "أرخي باش تختم",
      dropDone: "الوصل مختوم",
      remove: "أمسح",
      submit: "أختم وأبعث",
      close: "سدّ الخزنة",
      sealed: "الملف مختوم",
      sealedSub: "المكتب عندو الملف متاعك. مسؤول المكتب باش يكلّمك على واتساب.",
      done: "أرجع للمكتب",
      required: "ضروري",
    },

    footer: {
      rights: "كل الحقوق محفوظة",
      desk: "سوسة، تونس",
      disclaimer: "ريشارج تونس مكتب تسوية مباشر. الأسعار تقديرية حتى يتختم الملف.",
    },
  },
} as const

export type Dictionary = (typeof dict)["en"]

export const WHATSAPP_DISPLAY = "+1 347 205 3742"
export const WHATSAPP_HREF = "https://wa.me/13472053742"

export const PLATFORMS = [
  { id: "binance", name: "Binance", card: "/card-binance.png", logo: "/logo-binance.svg" },
  { id: "bybit", name: "Bybit", card: "/card-bybit.png", logo: "/logo-bybit.svg" },
  { id: "coinbase", name: "Coinbase", card: "/card-coinbase.png", logo: "/logo-coinbase.svg" },
  { id: "kast", name: "KAST", card: "/card-kast.png", logo: "/logo-kast.svg" },
  { id: "redotpay", name: "RedotPay", card: "/card-redotpay.png", logo: "/logo-redotpay.svg" },
] as const

export type PlatformId = (typeof PLATFORMS)[number]["id"]

export const PAYOUTS = [
  { id: "biat", logo: "/logo-biat.svg", key: "biat" },
  { id: "edinar", logo: "/logo-edinar.svg", key: "edinar" },
  { id: "wafacash", logo: "/logo-wafacash.svg", key: "wafacash" },
  { id: "hand", logo: null, key: "hand" },
] as const

export type PayoutId = (typeof PAYOUTS)[number]["id"]

export const TIERS = [
  { id: 1, min: 1, max: 499, rate: 3.35, labelKey: "tierOne" as const },
  { id: 2, min: 500, max: 999, rate: 3.3, labelKey: "tierTwo" as const },
  { id: 3, min: 1000, max: Number.POSITIVE_INFINITY, rate: 3.25, labelKey: "tierThree" as const },
] as const

export function resolveTier(amount: number) {
  if (amount >= 1000) return TIERS[2]
  if (amount >= 500) return TIERS[1]
  return TIERS[0]
}
