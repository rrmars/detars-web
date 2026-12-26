import { SUPPORT_EMAIL } from "@/lib/legal";
import { locales, withLocale, type AnyLocale, type Locale } from "@/lib/site";

export const homeLabel: Record<AnyLocale, string> = {
  en: "DeTars home", zh: "DeTars 首页", "zh-Hant": "DeTars 首頁", ja: "DeTars ホーム", fr: "Accueil de DeTars",
  es: "Inicio de DeTars", ko: "DeTars 홈", "pt-BR": "Início do DeTars", de: "DeTars-Startseite",
  it: "Pagina iniziale di DeTars", ar: "الصفحة الرئيسية لـ DeTars", hi: "DeTars का होम पेज", "es-419": "Inicio de DeTars",
  id: "Beranda DeTars", vi: "Trang chủ DeTars", th: "หน้าแรกของ DeTars"
};

export const languageLabel: Record<AnyLocale, string> = {
  en: "Language", zh: "语言", "zh-Hant": "語言", ja: "言語", fr: "Langue", es: "Idioma", ko: "언어", "pt-BR": "Idioma",
  de: "Sprache", it: "Lingua", ar: "اللغة", hi: "भाषा", "es-419": "Idioma", id: "Bahasa", vi: "Ngôn ngữ", th: "ภาษา"
};

export const mobileMenuLabel: Record<AnyLocale, string> = {
  en: "Menu", zh: "菜单", "zh-Hant": "選單", ja: "メニュー", fr: "Menu", es: "Menú",
  id: "Menu", "pt-BR": "Menu", vi: "Menu", th: "เมนู", ko: "메뉴"
, "de": "Menü", it: "Menu", ar: "القائمة", hi: "मेन्यू", "es-419": "Menú" };

/** `locales` limits an item to the languages its page exists in (default: every locale). */
export type NavItem = { route: string; label: Record<Locale, string>; locales?: readonly Locale[] };

/** Footer links: a site route (localized) or an absolute href such as mailto:. */
export type FooterItem = NavItem | { href: string; label: Record<Locale, string>; locales?: readonly Locale[] };

/** Whether a header or footer link has a page in this locale. */
export const visibleIn = (locale: Locale, item: { locales?: readonly Locale[] }): boolean =>
  !item.locales || item.locales.includes(locale);

const sameEverywhere = (label: string): Record<Locale, string> =>
  Object.fromEntries(locales.map(locale => [locale, label])) as Record<Locale, string>;

export const navItems: NavItem[] = [
  { route: "/switch", label: { en: "Should I switch?", zh: "要不要换", "zh-Hant": "要不要換", ja: "乗り換えるべき?", fr: "Faut-il changer ?", es: "¿Me cambio?", "ko": "바꿔야 할까?", "pt-BR": "Devo trocar?", "de": "Lohnt sich der Wechsel?", it: "Conviene cambiare?", ar: "هل أغيّر أداتي؟", hi: "क्या मैं बदलूँ?", "es-419": "¿Me conviene cambiar?" } },
  { route: "/ai-team", label: { en: "AI team", zh: "AI 团队", "zh-Hant": "AI 團隊", ja: "AIチーム", fr: "Équipe IA", es: "Equipo de IA", "ko": "AI 팀", "pt-BR": "Equipe de IA", "de": "KI-Team", it: "Team di IA", ar: "فريق الذكاء الاصطناعي", hi: "AI टीम", "es-419": "Equipo de IA" } },
  { route: "/packs", label: { en: "Packs", zh: "应用", "zh-Hant": "應用", ja: "Pack", fr: "Packs", es: "Packs" , "ko": "팩", "pt-BR": "Packs", "de": "Packs", it: "Pacchetti", ar: "الحِزم", hi: "पैक", "es-419": "Packs" } },
  { route: "/scenarios", label: { en: "Scenarios", zh: "场景", "zh-Hant": "場景", ja: "活用シーン", fr: "Cas d’usage", es: "Escenarios" , "ko": "활용 사례", "pt-BR": "Cenários", "de": "Anwendungsfälle", it: "Casi d’uso", ar: "حالات الاستخدام", hi: "इस्तेमाल के उदाहरण", "es-419": "Casos de uso" } },
  { route: "/research", label: { en: "Research", zh: "研究", "zh-Hant": "研究", ja: "リサーチ", fr: "Recherche", es: "Investigación" , "ko": "리서치", "pt-BR": "Pesquisa", "de": "Recherche", it: "Ricerche", ar: "الأبحاث", hi: "शोध", "es-419": "Investigación" } },
  { route: "/download", label: { en: "Download", zh: "下载", "zh-Hant": "下載", ja: "ダウンロード", fr: "Télécharger", es: "Descargar" , "ko": "다운로드", "pt-BR": "Download", "de": "Download", it: "Scarica", ar: "تنزيل", hi: "डाउनलोड", "es-419": "Descargar" } }
];

export const ctaLabel: Record<Locale, string> = {
  en: "Get started",
  zh: "免费开始",
  "zh-Hant": "免費開始",
  ja: "無料で始める",
  fr: "Commencer",
  es: "Empezar"
, "ko": "시작하기", "pt-BR": "Começar", "de": "Loslegen", it: "Inizia", ar: "ابدأ الآن", hi: "शुरू करें", "es-419": "Empezar" };

export const footerGroups: { title: Record<Locale, string>; items: FooterItem[] }[] = [
  {
    title: { en: "Product", zh: "产品", "zh-Hant": "產品", ja: "プロダクト", fr: "Produit", es: "Producto" , "ko": "제품", "pt-BR": "Produto", "de": "Produkt", it: "Prodotto", ar: "المنتج", hi: "प्रोडक्ट", "es-419": "Producto" },
    items: [
      { route: "/how-it-works", label: { en: "How it works", zh: "怎么用", "zh-Hant": "怎麼用", ja: "使い方", fr: "Fonctionnement", es: "Cómo funciona" , "ko": "사용 방법", "pt-BR": "Como funciona", "de": "So funktioniert’s", it: "Come funziona", ar: "كيف يعمل", hi: "यह कैसे काम करता है", "es-419": "Cómo funciona" } },
      { route: "/packs", label: { en: "Packs", zh: "应用", "zh-Hant": "應用", ja: "Pack", fr: "Packs", es: "Packs" , "ko": "팩", "pt-BR": "Packs", "de": "Packs", it: "Pacchetti", ar: "الحِزم", hi: "पैक", "es-419": "Packs" } },
      { route: "/download", label: { en: "Download", zh: "下载", "zh-Hant": "下載", ja: "ダウンロード", fr: "Télécharger", es: "Descargar" , "ko": "다운로드", "pt-BR": "Download", "de": "Download", it: "Scarica", ar: "تنزيل", hi: "डाउनलोड", "es-419": "Descargar" } }
    ]
  },
  {
    title: { en: "Why DeTars", zh: "为什么", "zh-Hant": "為什麼", ja: "DeTars とは", fr: "Pourquoi DeTars", es: "Por qué DeTars" , "ko": "왜 DeTars인가", "pt-BR": "Por que DeTars", "de": "Warum DeTars", it: "Perché DeTars", ar: "لماذا DeTars؟", hi: "DeTars क्यों चुनें", "es-419": "Por qué elegir DeTars" },
    items: [
      navItems.find((item) => item.route === "/ai-team")!,
      navItems.find((item) => item.route === "/switch")!,
      { route: "/auto-privacy", label: { en: "Auto Privacy", zh: "自动隐私", "zh-Hant": "自動隱私", ja: "自動プライバシー", fr: "Confidentialité auto", es: "Privacidad automática", "ko": "자동 개인정보 보호", "pt-BR": "Privacidade automática", "de": "Auto-Datenschutz", it: "Privacy automatica", ar: "حماية الخصوصية تلقائيًا", hi: "निजता की स्वचालित सुरक्षा", "es-419": "Privacidad automática" } },
      { route: "/stories", label: { en: "Stories", zh: "故事", "zh-Hant": "故事", ja: "ストーリー", fr: "Histoires", es: "Historias", "ko": "이야기", "pt-BR": "Histórias", "de": "Geschichten", it: "Storie", ar: "قصص", hi: "कहानियाँ", "es-419": "Historias" } },
      { route: "/reliable", label: { en: "Why it's reliable", zh: "靠得住", "zh-Hant": "靠得住", ja: "信頼性", fr: "Fiabilité", es: "Fiabilidad" , "ko": "믿을 수 있는 이유", "pt-BR": "Por que é confiável", "de": "Warum es zuverlässig ist", it: "Perché è affidabile", ar: "لماذا يمكنك الاعتماد عليه", hi: "यह भरोसेमंद क्यों है", "es-419": "Por qué es confiable" } },
      { route: "/about", label: { en: "About", zh: "关于", "zh-Hant": "關於", ja: "DeTars について", fr: "À propos", es: "Acerca de" , "ko": "소개", "pt-BR": "Sobre", "de": "Über uns", it: "Chi siamo", ar: "من نحن", hi: "हमारे बारे में", "es-419": "Quiénes somos" } }
    ]
  },
  {
    title: { en: "Resources", zh: "资源", "zh-Hant": "資源", ja: "リソース", fr: "Ressources", es: "Recursos" , "ko": "자료", "pt-BR": "Recursos", "de": "Ressourcen", it: "Risorse", ar: "الموارد", hi: "संसाधन", "es-419": "Recursos" },
    items: [
      navItems.find((item) => item.route === "/scenarios")!,
      { route: "/research", label: { en: "Research", zh: "研究", "zh-Hant": "研究", ja: "リサーチ", fr: "Recherche", es: "Investigación" , "ko": "리서치", "pt-BR": "Pesquisa", "de": "Recherche", it: "Ricerche", ar: "الأبحاث", hi: "शोध", "es-419": "Investigación" } },
      { route: "/faq", label: { en: "FAQ", zh: "常见问题", "zh-Hant": "常見問題", ja: "FAQ", fr: "FAQ", es: "Preguntas" , "ko": "자주 묻는 질문", "pt-BR": "Perguntas frequentes", "de": "Häufige Fragen", it: "Domande frequenti", ar: "الأسئلة الشائعة", hi: "अक्सर पूछे जाने वाले सवाल", "es-419": "Preguntas frecuentes" } },
      { route: "/updates", label: { en: "Updates", zh: "更新", "zh-Hant": "更新", ja: "アップデート", fr: "Nouveautés", es: "Novedades" , "ko": "업데이트", "pt-BR": "Atualizações", "de": "Updates", it: "Novità", ar: "التحديثات", hi: "अपडेट", "es-419": "Novedades" } }
    ]
  },
  {
    title: { en: "Legal", zh: "法律", "zh-Hant": "法律", ja: "法的情報", fr: "Mentions légales", es: "Legal" , "ko": "법적 고지", "pt-BR": "Informações legais", "de": "Rechtliches", it: "Note legali", ar: "معلومات قانونية", hi: "कानूनी जानकारी", "es-419": "Información legal" },
    items: [
      { route: "/pricing", label: { en: "Pricing", zh: "价格", "zh-Hant": "價格", ja: "料金", fr: "Tarifs", es: "Precios" , "ko": "요금", "pt-BR": "Preços", "de": "Preise", it: "Prezzi", ar: "الأسعار", hi: "कीमतें", "es-419": "Precios" } },
      { route: "/terms", label: { en: "Terms", zh: "服务条款", "zh-Hant": "服務條款", ja: "利用規約", fr: "Conditions", es: "Términos" , "ko": "이용약관", "pt-BR": "Termos", "de": "Nutzungsbedingungen", it: "Termini di servizio", ar: "شروط الخدمة", hi: "सेवा की शर्तें", "es-419": "Términos del servicio" } },
      { route: "/privacy", label: { en: "Privacy", zh: "隐私政策", "zh-Hant": "隱私政策", ja: "プライバシー", fr: "Confidentialité", es: "Privacidad" , "ko": "개인정보 처리방침", "pt-BR": "Privacidade", "de": "Datenschutz", it: "Informativa sulla privacy", ar: "سياسة الخصوصية", hi: "निजता नीति", "es-419": "Política de privacidad" } },
      { route: "/refund", label: { en: "Refunds", zh: "退款政策", "zh-Hant": "退款政策", ja: "返金ポリシー", fr: "Remboursements", es: "Reembolsos" , "ko": "환불", "pt-BR": "Reembolsos", "de": "Erstattungen", it: "Rimborsi", ar: "سياسة استرداد الأموال", hi: "रिफ़ंड नीति", "es-419": "Reembolsos" } },
      { href: `mailto:${SUPPORT_EMAIL}`, label: sameEverywhere(SUPPORT_EMAIL) }
    ]
  }
];

export const footerHref = (locale: Locale, item: FooterItem): string =>
  "href" in item ? item.href : withLocale(locale, item.route);
