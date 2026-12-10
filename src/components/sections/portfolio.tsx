"use client"
import SiteSection from "../site-section"
import { IPortfolioItem } from "@/lib/types"
import ProjectsList from "../lists/projects"
import { useTranslation } from "react-i18next"

interface PortfolioSectionProps{
     projects: IPortfolioItem[]
}
export default function PortfolioSection({projects}: PortfolioSectionProps){
     const {t} = useTranslation("website",{
          keyPrefix: "portfolio"
     })
     return (
          <SiteSection sectionTitle={t("title")} maxWidth="full" id="portfolio">
               <p>{t("desc")}</p>
               <ProjectsList data={projects}/>
          </SiteSection>
     )
}