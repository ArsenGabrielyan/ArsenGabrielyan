import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { absoluteURL, createMetaAlternates } from "@/lib/utils";
import { getServerTranslation } from "@/i18n/server";
import { LangCodeType } from "@/i18n/types";
import I18nProvider from "@/i18n/provider";

const Kamar = localFont({
  src: "./fonts/kamar.ttf",
  fallback: ["Noto Sans Armenian", "sans-serif"],
  display: "swap",
  preload: true,
  variable: "--font-kamar",
})

const Montserrat = localFont({
  src: "./fonts/montserrat.otf",
  fallback: ["BlinkMacSystemFont", 'Segoe UI', "Roboto", 'Helvetica Neue', "Arial", 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji', "sans-serif"],
  display: "swap",
  preload: true,
  variable: "--font-montserrat",
})

export interface RootLayoutProps{
  children: React.ReactNode;
  params: Promise<{locale: string}>
}

// Todo: Add OpenGraph, and Twitter images
export async function generateMetadata({params}: RootLayoutProps): Promise<Metadata> {
  const {locale} = await params;
  const {t} = await getServerTranslation(undefined,undefined,locale as LangCodeType)
  return {
    metadataBase: new URL(absoluteURL()),
    title: {
      template: `%s | ${t("title")}`,
      "absolute": t("title")
    },
    description: t("description"),
    authors: {
      name: t("title"),
      url: "https://github.com/Arsen-2005"
    },
    alternates: createMetaAlternates(locale as LangCodeType),
    icons: {
      apple: "/app-icon.png",
      icon: [
        { url: "/favicon.ico", type: "image/x-icon" },
        { url: "/app-icon.png", sizes: "192x192", type: "image/png"}
      ]
    },
    verification: {
      google: "bVrBx7_N7HVVVrC3gk9CwfbykFwxjjIUSM_Je6SEfkE"
    }
  }
}

export const viewport: Viewport = {
  themeColor: "#00aaff"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hy" suppressHydrationWarning>
      <body
        className={`${Kamar.variable} ${Montserrat.variable} antialiased`}
      >
        <I18nProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster
              richColors
              closeButton
              duration={2500}
            />
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
