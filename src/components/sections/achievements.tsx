"use client"
import SiteSection from "@/components/site-section";
import AchievementsList from "../lists/achievements";
import { useTranslation } from "react-i18next";

export default function AchievementsSection(){
     const {t} = useTranslation("website",{
          keyPrefix: "achievements"
     })
     return (
          <SiteSection sectionTitle={t("title")} maxWidth="full" containerClass="bg-card text-card-foreground pt-64 -mt-64">
               <p>{t("desc")}</p>
               <AchievementsList/>
          </SiteSection>
     )
}