import { CDN_BASE_URL } from "@/lib/utils";
import { cache } from "react";

export const getPhotoPaths = cache(async()=>{
     try {
          const res = await fetch(`${CDN_BASE_URL}/gallery.json`)
          if(!res.ok) return [];
          const data = await res.json() as Record<string,number[]>
          const result = Object.entries(data).map(([album, photos])=>photos.map(photo=>`${album}/${photo}`))
          return result.flat()
     } catch {
          return []
     }
})
export const getAlbums = cache(async()=>{
     try {
          const res = await fetch(`${CDN_BASE_URL}/gallery.json`)
          if(!res.ok) return [];
          const data = await res.json() as Record<string,number[]>
          return Object.keys(data)
     } catch {
          return []
     }
})