import { createInstance, type Resource } from "i18next";
import { initReactI18next } from "react-i18next";
import { normalizeLanguage, type LanguageCode } from "./lib/localization";

type LocaleModule = { translations: Record<string, string> };

const localeLoaders: Record<LanguageCode, () => Promise<LocaleModule>> = {
  en: () => import("./locales/runtime/en"),
  es: () => import("./locales/runtime/es"),
  ja: () => import("./locales/runtime/ja"),
  pt: () => import("./locales/runtime/pt"),
  zh: () => import("./locales/runtime/zh"),
  ru: () => import("./locales/runtime/ru"),
  fr: () => import("./locales/runtime/fr"),
  ko: () => import("./locales/runtime/ko"),
  de: () => import("./locales/runtime/de"),
};

const localePromises = new Map<LanguageCode, Promise<Record<string, string>>>();

function loadLocale(language: LanguageCode): Promise<Record<string, string>> {
  let dictionary = localePromises.get(language);
  if (!dictionary) {
    dictionary = localeLoaders[language]().then((module) => module.translations);
    localePromises.set(language, dictionary);
  }
  return dictionary;
}

const options = {
  fallbackLng: "en",
  supportedLngs: ["en", "es", "ja", "pt", "zh", "ru", "fr", "ko", "de"],
  load: "languageOnly" as const,
  keySeparator: false as const,
  nsSeparator: false as const,
  initImmediate: false,
  initAsync: false,
  returnNull: false,
  returnEmptyString: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
};

export async function initializeClientI18n(language: string) {
  const code = normalizeLanguage(language);
  const english = await loadLocale("en");
  const resources: Resource = { en: { translation: english } };
  if (code !== "en") {
    resources[code] = { translation: await loadLocale(code) };
  }

  const instance = createInstance();
  await instance
    .use(initReactI18next)
    .init({ ...options, resources, lng: code });
  return instance;
}
