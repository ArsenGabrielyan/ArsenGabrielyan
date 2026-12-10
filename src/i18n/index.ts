"use client";

import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { defaultLocale, locales } from "./config";

if (!i18next.isInitialized) {
     i18next.use(LanguageDetector).use(initReactI18next).use(resourcesToBackend((language: string, namespace: string) =>import(`@i18n/${language}/${namespace}.json`))).init({
          returnObjects: true,
          fallbackLng: defaultLocale,
          supportedLngs: locales,
          defaultNS: "translation",
          interpolation: {
               escapeValue: false,
          },
     });
}

export default i18next;