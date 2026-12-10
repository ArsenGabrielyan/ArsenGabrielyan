import { ILanguage, LangCodeType } from "./types";

export const languages = [
  { code: "hy", countryCode: "am", label: "Հայերեն" },
  { code: "en", countryCode: "us", label: "English" },
] as const satisfies readonly ILanguage[];

export const locales: LangCodeType[] = languages.map((lang) => lang.code);
export const defaultLocale: LangCodeType = "hy";