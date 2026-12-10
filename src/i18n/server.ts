import {
  createInstance,
  FlatNamespace,
  KeyPrefix,
  TFunction,
} from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { defaultLocale, locales } from "./config";
import { LangCodeType } from "./types";

export async function getServerTranslation<
  Ns extends FlatNamespace = "translation",
  KPrefix extends KeyPrefix<Ns> = undefined
>(
  ns?: Ns,
  keyPrefix?: KPrefix,
  lng: LangCodeType = defaultLocale
): Promise<{
  t: TFunction<Ns, KPrefix>;
  i18n: ReturnType<typeof createInstance>;
}> {
  const targetNs = (ns ?? "translation") as Ns;
  const instance = createInstance();

  await instance
    .use(
      resourcesToBackend(
        (language: string, namespace: string) =>
          import(`@i18n/${language}/${namespace}.json`)
      )
    )
    .init({
      lng,
      fallbackLng: defaultLocale,
      supportedLngs: locales,
      ns: [targetNs],
      defaultNS: "translation",
      interpolation: { escapeValue: false },
    });

  return {
    t: instance.getFixedT(lng, targetNs, keyPrefix as never) as TFunction<
      Ns,
      KPrefix
    >,
    i18n: instance,
  };
}