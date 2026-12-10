"use client"
import SiteSection from "@/components/site-section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function AboutSection(){
     const {t} = useTranslation("website",{
          keyPrefix: "about"
     })
     return (
          <SiteSection sectionTitle={t("title")} id="about">
               <p>{t("text")}</p>
               <p>{t("languages")}</p>
               <Button asChild>
                    <Link href="https://github.com/Arsen-2005">{t("learn-more")}</Link>
               </Button>
          </SiteSection>
     )
}