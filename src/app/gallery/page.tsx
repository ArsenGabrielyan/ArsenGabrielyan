import PageLayout from "@/components/layout";
import { Metadata } from "next";
import GallerySection from "@/components/sections/gallery-section";
import { getPhotoPaths, getAlbums } from "@/lib/gallery"
import { absoluteURL } from "@/lib/utils";
import { getServerTranslation } from "@/i18n/server";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("website","gallery")
     return {
          title: t("title.original"),
          description: t("desc"),
          alternates: {
               canonical: absoluteURL("/gallery")
          }
     }
}

export default async function Gallery(){
     const [albums,photoPaths] = await Promise.all([
          getAlbums(),
          getPhotoPaths()
     ])
     return (
          <PageLayout>
               <GallerySection
                    photoPaths={photoPaths}
                    albums={albums}
               />
          </PageLayout>
     )
}