import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema, NewsRecord } from "@/lib/types";

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string | null;
  imageUrl: string | null;
  publishDate: string | null;
}

function mapNews(
  item: Pick<
    NewsRecord,
    "id" | "title" | "slug" | "excerpt" | "body" | "cover_image" | "publish_date"
  >,
): NewsItem {
  return {
    id: item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    body: item.body,
    imageUrl: getFileUrl(item.cover_image),
    publishDate: item.publish_date,
  };
}

export async function getNews(limit?: number): Promise<NewsItem[]> {
  try {
    const query = {
      fields: [
        "id",
        "title",
        "slug",
        "excerpt",
        "body",
        "cover_image",
        "publish_date",
      ] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["-publish_date"] as ["-publish_date"],
      ...(limit !== undefined ? { limit } : {}),
    };
    const records = await directus.request(
      readItems<DirectusSchema, "news", typeof query>("news", query),
    );
    return records.map(mapNews);
  } catch {
    return [];
  }
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  try {
    const query = {
      fields: [
        "id",
        "title",
        "slug",
        "excerpt",
        "body",
        "cover_image",
        "publish_date",
      ] as const,
      filter: { slug: { _eq: slug }, status: { _eq: "published" as const } },
      limit: 1,
    };
    const records = await directus.request(
      readItems<DirectusSchema, "news", typeof query>("news", query),
    );
    return records[0] ? mapNews(records[0]) : null;
  } catch {
    return null;
  }
}
