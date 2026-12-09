import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema } from "@/lib/types";

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string | null;
  videoUrl: string | null;
  category: string | null;
  publishDate: string | null;
}

export async function getVideos(): Promise<Video[]> {
  try {
    const query = {
      fields: [
        "id",
        "title",
        "thumbnail",
        "video_url",
        "category",
        "publish_date",
      ] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["-publish_date"] as ["-publish_date"],
    };
    const records = await directus.request(
      readItems<DirectusSchema, "videos", typeof query>("videos", query),
    );
    return records.map((video) => ({
      id: video.id,
      title: video.title,
      thumbnailUrl: getFileUrl(video.thumbnail),
      videoUrl: video.video_url,
      category: video.category,
      publishDate: video.publish_date,
    }));
  } catch {
    return [];
  }
}
