import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type {
  ChapterMemberRecord,
  ChapterRecord,
  DirectusSchema,
} from "@/lib/types";

export interface ChapterMember {
  id: string;
  name: string;
  designation: string | null;
  company: string | null;
  chapterRole: string | null;
}

export interface Chapter {
  id: string;
  name: string;
  slug: string;
  city: string | null;
  country: string | null;
  description: string | null;
  imageUrl: string | null;
  contactEmail: string | null;
  members?: ChapterMember[];
}

function mapChapter(
  chapter: Pick<
    ChapterRecord,
    | "id"
    | "name"
    | "slug"
    | "city"
    | "country"
    | "description"
    | "image"
    | "contact_email"
  >,
): Chapter {
  return {
    id: chapter.id,
    name: chapter.name,
    slug: chapter.slug,
    city: chapter.city,
    country: chapter.country,
    description: chapter.description,
    imageUrl: getFileUrl(chapter.image),
    contactEmail: chapter.contact_email,
  };
}

function mapMember(
  member: Pick<
    ChapterMemberRecord,
    "id" | "name" | "designation" | "company" | "chapter_role"
  >,
): ChapterMember {
  return {
    id: member.id,
    name: member.name,
    designation: member.designation,
    company: member.company,
    chapterRole: member.chapter_role,
  };
}

export async function getChapters(limit?: number): Promise<Chapter[]> {
  try {
    const query = {
      fields: [
        "id",
        "name",
        "slug",
        "city",
        "country",
        "description",
        "image",
        "contact_email",
      ] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["name"] as ["name"],
      ...(limit !== undefined ? { limit } : {}),
    };
    const records = await directus.request(
      readItems<DirectusSchema, "chapters", typeof query>("chapters", query),
    );
    return records.map(mapChapter);
  } catch {
    return [];
  }
}

export async function getChapterBySlug(slug: string): Promise<Chapter | null> {
  try {
    const query = {
      fields: [
        "id",
        "name",
        "slug",
        "city",
        "country",
        "description",
        "image",
        "contact_email",
      ] as const,
      filter: { slug: { _eq: slug }, status: { _eq: "published" as const } },
      limit: 1,
    };
    const records = await directus.request(
      readItems<DirectusSchema, "chapters", typeof query>("chapters", query),
    );
    const chapter = records[0];
    if (!chapter) return null;

    const memberQuery = {
      fields: ["id", "name", "designation", "company", "chapter_role"] as const,
      filter: { chapter: { _eq: chapter.id } },
      sort: ["sort"] as ["sort"],
    };
    const members = await directus.request(
      readItems<
        DirectusSchema,
        "chapter_members",
        typeof memberQuery
      >("chapter_members", memberQuery),
    );
    return { ...mapChapter(chapter), members: members.map(mapMember) };
  } catch {
    return null;
  }
}
