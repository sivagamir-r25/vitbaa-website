import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema } from "@/lib/types";

export interface GalleryAlbum {
  id: string;
  title: string;
  eventDate: string | null;
  description: string | null;
  coverImageUrl: string | null;
}

export interface GalleryImage {
  id: string;
  imageUrl: string | null;
  caption: string | null;
}

export async function getAlbums(): Promise<GalleryAlbum[]> {
  try {
    const query = {
      fields: ["id", "title", "event_date", "description", "cover_image"] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["-event_date"] as ["-event_date"],
    };
    const records = await directus.request(
      readItems<DirectusSchema, "gallery_albums", typeof query>(
        "gallery_albums",
        query,
      ),
    );
    return records.map((album) => ({
      id: album.id,
      title: album.title,
      eventDate: album.event_date,
      description: album.description,
      coverImageUrl: getFileUrl(album.cover_image),
    }));
  } catch {
    return [];
  }
}

export async function getAlbumImages(albumId: string): Promise<GalleryImage[]> {
  try {
    const query = {
      fields: ["id", "image", "caption"] as const,
      filter: { album: { _eq: albumId } },
      sort: ["sort"] as ["sort"],
    };
    const records = await directus.request(
      readItems<DirectusSchema, "gallery_images", typeof query>(
        "gallery_images",
        query,
      ),
    );
    return records.map((image) => ({
      id: image.id,
      imageUrl: getFileUrl(image.image),
      caption: image.caption,
    }));
  } catch {
    return [];
  }
}
