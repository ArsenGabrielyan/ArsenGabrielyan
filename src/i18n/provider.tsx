"use client";
import { Suspense } from "react";
import { I18nextProvider } from "react-i18next";
import i18next from "@/i18n";

export default function I18nProvider({ children }: { children: React.ReactNode }) {
     return (
          <I18nextProvider i18n={i18next}>
               <Suspense fallback={null}>{children}</Suspense>
          </I18nextProvider>
     );
}