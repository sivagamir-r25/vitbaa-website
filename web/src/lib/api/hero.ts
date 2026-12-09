import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema } from "@/lib/types";

export interface HeroSlide {
  id: string;
  imageUrl: string;
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  try {
    const query = {
      fields: ["id", "image"] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["sort"] as ["sort"],
    };
    const records = await directus.request(
      readItems<DirectusSchema, "hero_slides", typeof query>(
        "hero_slides",
        query,
      ),
    );
    return records.flatMap((slide) => {
      const imageUrl = getFileUrl(slide.image);
      return imageUrl ? [{ id: slide.id, imageUrl }] : [];
    });
  } catch {
    return [];
  }
}
