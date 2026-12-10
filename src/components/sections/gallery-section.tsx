"use client"
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { ChevronDown, ChevronUp, ImageIcon, Menu, X, FolderOpen, FolderClosed } from "lucide-react";
import { useMemo, useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { cn, formatAlbumName } from "@/lib/utils";
import { CDN_BASE_URL } from "@/lib/utils";
import { PaginationWithLinks } from "../ui/pagination-with-links";
import Link from "next/link";
import { SiInstagram } from "react-icons/si";
import Lightbox from "../lightbox";
import PhotosList from "../lists/photos";
import { Trans, useTranslation } from "react-i18next";
import { useSearchParams } from "next/navigation";

const PHOTOS_PER_PAGE = 25;

interface GallerySectionProps{
     photoPaths: string[],
     albums: string[],
}
export default function GallerySection({photoPaths, albums}: GallerySectionProps){
     const searchParams = useSearchParams();
     const pageNum = Math.max(1, parseInt(searchParams.get("page") ?? "1") || 1);
     const pageSize = Math.max(1, parseInt(searchParams.get("pageSize") ?? "25") || PHOTOS_PER_PAGE);

     const isTablet = useIsMobile("tablet");
     const [isOpen, setIsOpen] = useState(false);
     const [isOpenAlbum, setIsOpenAlbum] = useState(false);
     const [currAlbum, setCurrAlbum] = useState("");
     const [lightboxState, setLightboxState] = useState({
          selectedImage: "",
          isOpen: false
     })
     const {t} = useTranslation("website",{
          keyPrefix: "gallery"
     })
     const changeLightboxState = (overrides: Partial<typeof lightboxState>) =>
          setLightboxState(prev=>({...prev,...overrides}))

     const start = useMemo(()=>(pageNum-1) * pageSize,[pageSize,pageNum]);
     const end = useMemo(()=>start + pageSize,[pageSize,start]);

     const paginatedPhotos = useMemo(()=>
          photoPaths
               .filter(path=>{
                    const category = path.split("/")[0];
                    return category.toLowerCase().includes(currAlbum.toLowerCase());
               })
               .slice(start, end)
     ,[start, end, photoPaths, currAlbum]);
     const changeAlbum = (album: string)=>{
          setIsOpen(false);
          setCurrAlbum(album)
     }
     const openImage = (img: string) => changeLightboxState({
          selectedImage: img,
          isOpen: true
     })
     return (
          <>
          <section id="home" className="text-white w-full min-h-screen md:min-h-[64vh] bg-[url('/bg.png')] bg-cover bg-center bg-fixed relative">
               <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center flex-col text-center bg-linear-to-t from-black/55 to-[#002a4f4d] space-y-0.5 xs:space-y-0.5 sm:space-y-1 md:space-y-2">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl">
                         <Trans
                              ns="website"
                              i18nKey="gallery.title.formatted"
                              components={{
                                   blue: <span className="text-[#25ccff]"/>
                              }}
                         />
                    </h1>
                    <p className="lg:text-lg">{t("desc")}</p>
               </div>
          </section>
          <section className="bg-background p-8 min-h-screen grid grid-cols-1 lg:grid-cols-(--gallery-grid) gap-5 relative" id="photos">
               <div className={cn(
                    "overflow-x-hidden overflow-y-auto w-full fixed z-20 lg:z-0 top-0 lg:top-20 h-full lg:h-[90vh] lg:sticky bg-card/98 lg:bg-transparent p-4 lg:p-0 flex flex-col items-start justify-start gap-3 transition-all",
                    isOpen ? "left-0" : "-left-full"
               )}>
                    {isTablet && (
                         <Button variant="outline" size="icon" onClick={()=>setIsOpen(false)}>
                              <X/>
                         </Button>
                    )}
                    <Button variant="ghost" onClick={()=>changeAlbum("")}>
                         <ImageIcon />
                         {t("gallery-btn")}
                    </Button>
                    <Collapsible open={isOpenAlbum} onOpenChange={setIsOpenAlbum} className="flex flex-col gap-2 w-full">
                         <div className="flex items-center justify-between gap-4 px-3 w-full">
                              <p className="flex items-center gap-2 text-sm">
                                   {isOpenAlbum ? <FolderOpen className="size-4"/> : <FolderClosed className="size-4"/>}
                                   {t("albums")}
                              </p>
                              <CollapsibleTrigger asChild>
                                   <Button variant="ghost" size="icon" className="size-8">
                                        {isOpenAlbum ? <ChevronUp/> : <ChevronDown/>}
                                        <span className="sr-only">{t("toggle")}</span>
                                   </Button>
                              </CollapsibleTrigger>
                         </div>
                         <CollapsibleContent className="flex flex-col gap-2 py-2 px-4">
                              {albums.map(album=>(
                                   <Button key={album} variant={album===currAlbum ? "outline" : "ghost"} className="justify-start w-full" onClick={()=>changeAlbum(album)}>
                                        <ImageIcon/> {formatAlbumName(album)}
                                   </Button>
                              ))}
                         </CollapsibleContent>
                    </Collapsible>
                    <Button variant="outline" asChild className="w-full">
                         <Link href="https://www.instagram.com/arsen_photo.6973/">
                              <SiInstagram/> @arsen_photo.6973
                         </Link>
                    </Button>
               </div>
               <div className="flex flex-col items-start justify-start gap-3">
                    {isTablet && (
                         <Button variant="outline" size="icon" onClick={()=>setIsOpen(true)}>
                              <Menu/>
                         </Button>
                    )}
                    <PhotosList
                         data={paginatedPhotos}
                         photoPaths={photoPaths}
                         onOpenImage={openImage}
                    />
                    <PaginationWithLinks
                         page={pageNum}
                         pageSize={pageSize}
                         totalCount={photoPaths.length}
                         pageSizeSelectOptions={{
                              pageSizeSearchParam: "pageSize",
                              pageSizeOptions: [10,20,50,100,200]
                         }}
                    />
               </div>
          </section>
          <Lightbox
               images={photoPaths.map(p=>`${CDN_BASE_URL}/photos/${p}.jpg`)}
               open={lightboxState.isOpen}
               startIndex={photoPaths.indexOf(lightboxState.selectedImage)}
               onClose={()=>changeLightboxState({isOpen: false})}
               totalImages={photoPaths.length}
          />
          </>
     )
}