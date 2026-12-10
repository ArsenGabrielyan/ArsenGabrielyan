"use client"
import { DynamicFlag } from '@sankyu/react-circle-flags'
import { useMemo, useState, useTransition } from "react";
import { languages } from "@/i18n/config";
import { LangCodeType } from "@/i18n/types";
import {
     DropdownMenu,
     DropdownMenuContent,
     DropdownMenuItem,
     DropdownMenuTrigger
} from "./ui/dropdown-menu";
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocale } from '@/i18n/locale';

interface LangSwitcherSelectProps{
     children: React.ReactNode,
     defaultValue: LangCodeType,
     label: string,
     open: boolean,
     onOpenChange: (val: boolean) => void,
     disabled: boolean
}
function LangSwitcherSelect({children,defaultValue, open, onOpenChange, disabled, label}: LangSwitcherSelectProps){
     const lang = useMemo(()=>languages.find(val=>val.code===defaultValue),[defaultValue])
     return (
          <DropdownMenu open={open} onOpenChange={onOpenChange}>
               {lang && (
                    <DropdownMenuTrigger disabled={disabled} className={cn("font-sans! select-none",disabled && "pointer-events-none opacity-50")} asChild>
                         <Button variant="outline" className="bg-background/25 hover:bg-background/50" title={label}>
                              <DynamicFlag code={lang.countryCode} className="size-4" title={lang.label}/>
                              <ChevronDown className={cn(open && "rotate-180","transition-all")}/>
                         </Button>
                    </DropdownMenuTrigger>
               )}
               <DropdownMenuContent className="font-sans!">
                    {children}
               </DropdownMenuContent>
          </DropdownMenu>
     )
}

export default function LanguageSwitcher(){
     const {t, i18n} = useTranslation();
     const {locale} = useLocale();
     const [isOpen, setIsOpen] = useState(false);
     const [isPending] = useTransition();
     const handleChangeLang = (value: LangCodeType) => {
          setIsOpen(false);
          i18n.changeLanguage(value)
     }
     return (
          <LangSwitcherSelect open={isOpen} onOpenChange={setIsOpen} disabled={isPending} defaultValue={locale} label={t("lang-switcher-label")}>
               {languages.map(lang=>(
                    <DropdownMenuItem key={lang.code} onClick={()=>handleChangeLang(lang.code)}>
                         <DynamicFlag code={lang.countryCode} className="size-4"/>
                         {lang.label}
                    </DropdownMenuItem>
               ))}
          </LangSwitcherSelect>
     )
}