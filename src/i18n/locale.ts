"use client";
import { useTranslation } from "react-i18next";
import { defaultLocale } from "./config";
import { LangCodeType } from "./types";

export function useLocale() {
     const { i18n } = useTranslation();
     const locale = (i18n.resolvedLanguage || i18n.language || defaultLocale) as LangCodeType;
     return { locale,};
}