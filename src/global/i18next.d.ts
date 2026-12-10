import "i18next";
import website from "@i18n/hy/website.json";
import contact from "@i18n/hy/contact.json";
import translation from "@i18n/hy/translation.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: {
      website: typeof website;
      contact: typeof contact;
      translation: typeof translation;
    };
  }
}