import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema } from "@/lib/types";

export interface Leader {
  id: string;
  name: string;
  role: string;
  photoUrl: string | null;
  bio: string | null;
  email: string | null;
  phone: string | null;
}

export async function getLeadership(): Promise<Leader[]> {
  try {
    const query = {
      fields: ["id", "name", "role", "photo", "bio", "email", "phone"] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["sort"] as ["sort"],
    };
    const records = await directus.request(
      readItems<
        DirectusSchema,
        "leadership_members",
        typeof query
      >("leadership_members", query),
    );
    return records.map((leader) => ({
      id: leader.id,
      name: leader.name,
      role: leader.role,
      photoUrl: getFileUrl(leader.photo),
      bio: leader.bio,
      email: leader.email,
      phone: leader.phone,
    }));
  } catch {
    return [];
  }
}
