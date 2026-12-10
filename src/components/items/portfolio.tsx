import { Item, ItemActions, ItemContent, ItemDescription, ItemHeader, ItemMedia, ItemTitle } from "@/components/ui/item"
import { IPortfolioItem } from "@/lib/types"
import Link from "next/link";
import Image from "next/image"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import { SiGithub } from "react-icons/si"
import { ExternalLink } from "lucide-react"
import { useMemo } from "react"
import { cn } from "@/lib/utils"
import { useLocale } from "@/i18n/locale";
import { useTranslation } from "react-i18next";

interface PortfolioItemProps{
     data: IPortfolioItem,
     isMobile: boolean,
     className?: string
}
export default function PortfolioItem({data, isMobile, className}: PortfolioItemProps){
     const textAlign = useMemo(()=>isMobile ? "text-center" : "text-left",[isMobile])
     const {locale} = useLocale()
     const {t: btnTxt} = useTranslation("website",{
          keyPrefix: "portfolio.buttons"
     })
     return (
          <Item className={cn(textAlign,className)} variant="muted">
               {!!data.image && (
                    isMobile ? (
                         <ItemHeader>
                              <Image
                                   src={data.image}
                                   alt="item-image"
                                   width={200}
                                   height={200}
                                   className="aspect-square w-full rounded-sm object-cover"
                              />
                         </ItemHeader>
                    ) : (
                         <ItemMedia variant="image" className="size-21">
                              <Image
                                   src={data.image}
                                   alt="item-image"
                                   width={200}
                                   height={200}
                                   className="aspect-square w-full rounded-sm object-cover"
                              />
                         </ItemMedia>
                    )
               )}
               <ItemContent>
                    <ItemTitle className={textAlign}>{data.title[locale]}</ItemTitle>
                    <ItemDescription>{data.description[locale]}</ItemDescription>
                    {isMobile && (
                         <div className="w-full mt-2">
                              {(!!data.githubUrl && data.type==="project") ? (
                                   <ButtonGroup className="w-full">
                                        <Button className="flex-1" title={btnTxt("view-github")} asChild>
                                             <Link href={data.githubUrl}>
                                                  <SiGithub/>
                                             </Link>
                                        </Button>
                                        <ButtonGroupSeparator/>
                                        <Button className="flex-1" title={btnTxt("visit")} asChild variant="primary">
                                             <Link href={data.url}>
                                                  <ExternalLink/>
                                             </Link>
                                        </Button>
                                   </ButtonGroup>
                              ) : (
                                   <Button asChild className="w-full" variant="primary">
                                        <Link href={data.url}>
                                             <ExternalLink/> {btnTxt("visit")}
                                        </Link>
                                   </Button>
                              )}
                         </div>
                    )}
               </ItemContent>
               {!isMobile && (
                    <ItemActions>
                         {(!!data.githubUrl && data.type==="project") ? (
                              <ButtonGroup>
                                   <Button size="icon" title={btnTxt("view-github")} asChild>
                                        <Link href={data.githubUrl}>
                                             <SiGithub/>
                                        </Link>
                                   </Button>
                                   <ButtonGroupSeparator/>
                                   <Button size="icon" title={btnTxt("visit")} asChild variant="primary">
                                        <Link href={data.url}>
                                             <ExternalLink/>
                                        </Link>
                                   </Button>
                              </ButtonGroup>
                         ) : (
                              <Button asChild variant="primary">
                                   <Link href={data.url}>
                                        <ExternalLink/> {btnTxt("visit")}
                                   </Link>
                              </Button>
                         )}
                    </ItemActions>
               )}
          </Item>
     )
}