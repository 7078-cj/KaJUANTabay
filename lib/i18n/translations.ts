export type Language = "en" | "tl";

export type TranslationTree = {
  [key: string]: string | TranslationTree;
};

export const translations: Record<Language, TranslationTree> = {
  en: {
    common: {
      go: "Go",
      logout: "Log Out",
      guest: "Guest",
      account: "account",
      loading: "Loading…",
    },
    splash: {
      analyticsTitle: "Live Network Pulse",
      cta: "Start Your Journey",
      footer: "Powered by KaJUANTabay",
      tagline: "Sumakay nang may Kaantabay",
      statActiveJuans: "Active Juans",
      statRoutesToday: "Routes Today",
      statSafetyScore: "Safety Score",
    },
    dashboard: {
      greeting: "Welcome, KaJuander!",
      description: "Choose your dashboard to begin your journey across Metro Manila and Central Luzon.",
      sectionTitle: "Select Your Role",
      supportPrefix: "Need help?",
      supportLink: "Contact Support",
      roles: {
        commuter: { title: "Commuter", description: "Track PUVs, plan routes, and manage your JuanWallet." },
        superjuan: { title: "SuperJuan", description: "Driver hub for earnings, fuel credit, and your digital ID." },
        operator: { title: "Partner Operator", description: "Monitor fleet, roster, treasury, and compliance." },
      },
    },
    tabs: {
      radar: "RADAR",
      planner: "PLANNER",
      wallet: "WALLET",
      account: "ACCOUNT",
      gotoJuan: "GO-TO-JUAN",
      gasolina: "GASOLINAJUAN",
      idCard: "ID CARD",
      monitor: "MONITOR",
      roster: "ROSTER",
      compliance: "COMPLIANCE",
    },
    profile: {
      changeProfile: "Change Profile",
      changeProfileHint: "View and update your account details",
      logout: "Log Out",
      logoutHint: "Return to login choices",
      language: "Language",
      languageHint: "Switch app language",
      english: "English",
      tagalog: "Tagalog",
    },
    notifications: {
      title: "Notifications",
      unread: "{{count}} unread",
      allCaughtUp: "All caught up",
      markAllRead: "Mark all read",
      empty: "No notifications yet",
    },
    account: {
      premiumMember: "Premium Member",
      greeting: "Mabuhay, KaJuander!",
      greetingNamed: "Mabuhay, {{name}}!",
      emergencyReady: "Emergency Ready",
      visionStatement: "Vision Statement",
      languageTitle: "App Language",
      languageDescription: "Choose English or Tagalog for the whole app.",
      gpsLabel: "GPS",
      locationLabel: "Location",
    },
    radar: {
      searchPlaceholder: "Where to, Kabalen?",
      liveGps: "Live GPS",
      gettingLocation: "Getting your location…",
      enableLocation: "Enable location to show your position on the map.",
      locationUnavailable: "Location unavailable",
      tapRetry: "Tap to retry",
      assistanceMode: "Assistance Mode",
      assistanceHint: "Notify PUVs you need a lift",
      arrival: "Arrival",
      puvsNear: "PUVs Near",
      fareEst: "Fare Est.",
      active: "Active",
      enableGpsMap: "Enable GPS to show the radar map",
      yourLocation: "You",
      locating: "Locating…",
    },
  },
  tl: {
    common: {
      go: "Go",
      logout: "Mag-log Out",
      guest: "Bisita",
      account: "account",
      loading: "Naglo-load…",
    },
    splash: {
      analyticsTitle: "Live na Pulso ng Network",
      cta: "Simulan ang Biyahe",
      footer: "Pinapagana ng KaJUANTabay",
      tagline: "Sumakay nang may Kaantabay",
      statActiveJuans: "Aktibong Juans",
      statRoutesToday: "Ruta Ngayon",
      statSafetyScore: "Safety Score",
    },
    dashboard: {
      greeting: "Maligayang pagdating, KaJuander!",
      description: "Piliin ang iyong dashboard para simulan ang biyahe sa Metro Manila at Central Luzon.",
      sectionTitle: "Piliin ang Iyong Role",
      supportPrefix: "Kailangan ng tulong?",
      supportLink: "Makipag-ugnayan sa Support",
      roles: {
        commuter: { title: "Commuter", description: "Subaybayan ang PUV, magplano ng ruta, at pamahalaan ang JuanWallet." },
        superjuan: { title: "SuperJuan", description: "Driver hub para sa kita, fuel credit, at digital ID." },
        operator: { title: "Partner Operator", description: "Subaybayan ang fleet, roster, treasury, at compliance." },
      },
    },
    tabs: {
      radar: "RADAR",
      planner: "PLANNER",
      wallet: "WALLET",
      account: "ACCOUNT",
      gotoJuan: "GO-TO-JUAN",
      gasolina: "GASOLINAJUAN",
      idCard: "ID CARD",
      monitor: "MONITOR",
      roster: "ROSTER",
      compliance: "COMPLIANCE",
    },
    profile: {
      changeProfile: "Baguhin ang Profile",
      changeProfileHint: "Tingnan at i-update ang detalye ng account",
      logout: "Mag-log Out",
      logoutHint: "Bumalik sa pagpili ng login",
      language: "Wika",
      languageHint: "Palitan ang wika ng app",
      english: "English",
      tagalog: "Tagalog",
    },
    notifications: {
      title: "Mga Abiso",
      unread: "{{count}} hindi pa nababasa",
      allCaughtUp: "Nabasa na lahat",
      markAllRead: "Markahan lahat bilang nabasa",
      empty: "Wala pang abiso",
    },
    account: {
      premiumMember: "Premium Member",
      greeting: "Mabuhay, KaJuander!",
      greetingNamed: "Mabuhay, {{name}}!",
      emergencyReady: "Handa sa Emergency",
      visionStatement: "Pahayag ng Bisyon",
      languageTitle: "Wika ng App",
      languageDescription: "Pumili ng English o Tagalog para sa buong app.",
      gpsLabel: "GPS",
      locationLabel: "Lokasyon",
    },
    radar: {
      searchPlaceholder: "Saan patungo, Kabalen?",
      liveGps: "Live GPS",
      gettingLocation: "Kinukuha ang lokasyon…",
      enableLocation: "I-enable ang lokasyon para makita ang posisyon mo sa mapa.",
      locationUnavailable: "Hindi available ang lokasyon",
      tapRetry: "I-tap para subukang muli",
      assistanceMode: "Assistance Mode",
      assistanceHint: "Ipaalam sa mga PUV na kailangan mo ng sakay",
      arrival: "Darating",
      puvsNear: "PUV Malapit",
      fareEst: "Tantiyang Pamasahe",
      active: "Aktibo",
      enableGpsMap: "I-enable ang GPS para makita ang radar map",
      yourLocation: "Ikaw",
      locating: "Tinitingnan ang lokasyon…",
    },
  },
};

function getNested(tree: TranslationTree, path: string): string | undefined {
  const value = path.split(".").reduce<string | TranslationTree | undefined>((acc, key) => {
    if (acc && typeof acc === "object" && key in acc) {
      return acc[key];
    }
    return undefined;
  }, tree);
  return typeof value === "string" ? value : undefined;
}

export function translate(language: Language, key: string, params?: Record<string, string | number>) {
  const value = getNested(translations[language], key) ?? getNested(translations.en, key) ?? key;
  if (!params) return value;
  return Object.entries(params).reduce(
    (text, [param, paramValue]) => text.replaceAll(`{{${param}}}`, String(paramValue)),
    value,
  );
}
