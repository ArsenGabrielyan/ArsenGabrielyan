import PageLayout from "@/components/layout";
import { Metadata } from "next";
import GallerySection from "@/components/sections/gallery-section";
import { getPhotoPaths, getAlbums } from "@/actions/gallery"
import { cache } from "react";
import { absoluteURL } from "@/lib/utils";
import { getServerTranslation } from "@/i18n/server";

const getPhotos = cache(getPhotoPaths)
const fetchAlbums = cache(getAlbums)

export const generateMetadata = async({searchParams}: {searchParams: Promise<{pageSize?: string,page?:string}>}): Promise<Metadata> => {
     const [{page}, photoPaths] = await Promise.all([
          searchParams,
          getPhotos()
     ])
     const pageNum = page ? parseInt(page) : 1;
     const {t} = await getServerTranslation("website","gallery")
     return {
          title: t("title.original"),
          description: t("desc"),
          pagination: {
               previous: pageNum > 1 ? absoluteURL(`/gallery?page=${pageNum-1}`) : undefined,
               next: pageNum < photoPaths.length ? absoluteURL(`/gallery?page=${pageNum+1}`) : undefined
          },
          alternates: {
               canonical: absoluteURL("/gallery")
          }
     }
}
const PHOTOS_PER_PAGE = 25;

export default async function Gallery({searchParams}: {searchParams: Promise<{pageSize?: string,page?:string}>}){
     const [params,albums,photoPaths] = await Promise.all([
          searchParams,
          fetchAlbums(),
          getPhotos()
     ])

     const pageSize = params?.pageSize ? parseInt(params.pageSize) : PHOTOS_PER_PAGE;
     const pageNum = params?.page ? parseInt(params.page) : 1;
     return (
          <PageLayout>
               <GallerySection
                    photoPaths={photoPaths}
                    albums={albums}
                    pageNum={pageNum}
                    pageSize={pageSize}
               />
          </PageLayout>
     )
}