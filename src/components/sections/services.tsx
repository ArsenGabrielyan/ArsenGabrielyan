"use client"
import SiteSection from "@/components/site-section";
import ServicesList from "../lists/services";
import { useTranslation } from "react-i18next";

export default function ServicesSection(){
     const {t} = useTranslation("website",{
          keyPrefix: "services"
     })
     return (
          <SiteSection sectionTitle={t("title")} id="services" maxWidth="full">
               <p>{t("desc")}</p>
               <ServicesList/>
          </SiteSection>
     )
}