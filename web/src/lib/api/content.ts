import { readItems, readSingleton } from "@directus/sdk";
import { directus } from "@/lib/directus";
import { getFileUrl } from "@/lib/files";
import type { DirectusSchema } from "@/lib/types";

export interface PublicNewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string | null;
  imageUrl: string | null;
  publishDate: string | null;
}

export interface PublicAlbum {
  id: string;
  title: string;
  eventDate: string | null;
  description: string | null;
  coverImageUrl: string | null;
}

export interface PublicGalleryImage {
  id: string;
  imageUrl: string | null;
  caption: string | null;
}

export interface PublicVideo {
  id: string;
  title: string;
  thumbnailUrl: string | null;
  videoUrl: string | null;
  category: string | null;
}

export interface PublicContactDetails {
  address: string | null;
  officeRoom: string | null;
  email: string | null;
}

function assetUrl(id: string | null): string | null {
  return getFileUrl(id, { width: 800 });
}

export async function getPublishedNews(): Promise<PublicNewsItem[]> {
  const query = {
    fields: ["id", "title", "slug", "excerpt", "body", "cover_image", "publish_date"] as const,
    filter: { status: { _eq: "published" as const } },
    sort: ["-publish_date"] as ["-publish_date"],
  };
  const records = await directus.request(
    readItems<DirectusSchema, "news", typeof query>("news", query),
  );
  return records.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    body: item.body,
    imageUrl: assetUrl(item.cover_image),
    publishDate: item.publish_date,
  }));
}

export async function getPublishedNewsBySlug(slug: string): Promise<PublicNewsItem | null> {
  const query = {
    fields: ["id", "title", "slug", "excerpt", "body", "cover_image", "publish_date"] as const,
    filter: { slug: { _eq: slug }, status: { _eq: "published" as const } },
    limit: 1,
  };
  const [item] = await directus.request(
    readItems<DirectusSchema, "news", typeof query>("news", query),
  );
  return item ? {
    id: item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    body: item.body,
    imageUrl: assetUrl(item.cover_image),
    publishDate: item.publish_date,
  } : null;
}

export async function getPublishedAlbums(): Promise<PublicAlbum[]> {
  const query = {
    fields: ["id", "title", "event_date", "description", "cover_image"] as const,
    filter: { status: { _eq: "published" as const } },
    sort: ["-event_date"] as ["-event_date"],
  };
  const records = await directus.request(
    readItems<DirectusSchema, "gallery_albums", typeof query>("gallery_albums", query),
  );
  return records.map((album) => ({
    id: album.id,
    title: album.title,
    eventDate: album.event_date,
    description: album.description,
    coverImageUrl: assetUrl(album.cover_image),
  }));
}

export async function getPublishedAlbum(id: string): Promise<PublicAlbum | null> {
  const query = {
    fields: ["id", "title", "event_date", "description", "cover_image"] as const,
    filter: { id: { _eq: id }, status: { _eq: "published" as const } },
    limit: 1,
  };
  const [album] = await directus.request(
    readItems<DirectusSchema, "gallery_albums", typeof query>("gallery_albums", query),
  );
  return album ? {
    id: album.id,
    title: album.title,
    eventDate: album.event_date,
    description: album.description,
    coverImageUrl: assetUrl(album.cover_image),
  } : null;
}

export async function getPublishedAlbumImages(albumId: string): Promise<PublicGalleryImage[]> {
  const query = {
    fields: ["id", "image", "caption"] as const,
    filter: { album: { _eq: albumId } },
    sort: ["sort"] as ["sort"],
  };
  const records = await directus.request(
    readItems<DirectusSchema, "gallery_images", typeof query>("gallery_images", query),
  );
  return records.map((image) => ({
    id: image.id,
    imageUrl: assetUrl(image.image),
    caption: image.caption,
  }));
}

export async function getPublishedVideos(): Promise<PublicVideo[]> {
  const query = {
    fields: ["id", "title", "thumbnail", "video_url", "category"] as const,
    filter: { status: { _eq: "published" as const } },
    sort: ["-publish_date"] as ["-publish_date"],
  };
  const records = await directus.request(
    readItems<DirectusSchema, "videos", typeof query>("videos", query),
  );
  return records.map((video) => ({
    id: video.id,
    title: video.title,
    thumbnailUrl: assetUrl(video.thumbnail),
    videoUrl: video.video_url,
    category: video.category,
  }));
}

export async function getPublicContactDetails(): Promise<PublicContactDetails> {
  const query = { fields: ["address", "office_room", "contact_email"] as const };
  const settings = await directus.request(
    readSingleton<DirectusSchema, "site_settings", typeof query>("site_settings", query),
  );
  return {
    address: settings.address,
    officeRoom: settings.office_room,
    email: settings.contact_email,
  };
}

export function sanitizeNewsText(value: string | null): string {
  return (value ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}
