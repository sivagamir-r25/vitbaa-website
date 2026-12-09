import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema } from "@/lib/types";

export interface AlumniSpotlight {
  id: string;
  alumniName: string;
  title: string;
  summary: string | null;
  story: string | null;
  photoUrl: string | null;
  company: string | null;
  featured: boolean;
}

export interface DistinguishedAlumnus {
  id: string;
  name: string;
  category: string | null;
  batch: string | null;
  photoUrl: string | null;
  description: string | null;
}

export async function getSpotlights(): Promise<AlumniSpotlight[]> {
  try {
    const query = {
      fields: [
        "id",
        "alumni_name",
        "title",
        "summary",
        "story",
        "photo",
        "company",
        "featured",
      ] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["-featured", "id"] as ["-featured", "id"],
    };
    const records = await directus.request(
      readItems<DirectusSchema, "alumni_spotlights", typeof query>(
        "alumni_spotlights",
        query,
      ),
    );
    return records.map((item) => ({
      id: item.id,
      alumniName: item.alumni_name,
      title: item.title,
      summary: item.summary,
      story: item.story,
      photoUrl: getFileUrl(item.photo),
      company: item.company,
      featured: item.featured,
    }));
  } catch {
    return [];
  }
}

export async function getDistinguished(): Promise<DistinguishedAlumnus[]> {
  try {
    const query = {
      fields: ["id", "name", "category", "batch", "photo", "description"] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["name"] as ["name"],
    };
    const records = await directus.request(
      readItems<DirectusSchema, "distinguished_alumni", typeof query>(
        "distinguished_alumni",
        query,
      ),
    );
    return records.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      batch: item.batch,
      photoUrl: getFileUrl(item.photo),
      description: item.description,
    }));
  } catch {
    return [];
  }
}
