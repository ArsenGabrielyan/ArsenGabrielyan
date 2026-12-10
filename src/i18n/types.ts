import { KeyPrefix, Namespace, TFunction } from "i18next";

export type LangCodeType = "en" | "hy";
type CountryCodeType = "us" | "am";

export interface ILanguage {
  code: LangCodeType;
  countryCode: CountryCodeType;
  label: string;
}

export type TypedTFunction<Ns extends Namespace = "translation", KPrefix extends KeyPrefix<Ns> = undefined> = TFunction<Ns, KPrefix>;