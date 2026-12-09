import { createItem, readItems } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { AchievementRecord, DirectusSchema } from "@/lib/types";

const fields = ["id", "title", "details", "image", "certificate", "status", "date_created"] as const;

export type AchievementInput = Pick<AchievementRecord, "title" | "details" | "image" | "certificate"> & {
  alumni_profile: string;
};

export async function getMyAchievements(profileId: string): Promise<AchievementRecord[]> {
  const query = {
    fields,
    filter: { alumni_profile: { _eq: profileId } },
    sort: ["-date_created"] as ["-date_created"],
  };
  return directus.request(
    readItems<DirectusSchema, "achievements", typeof query>("achievements", query),
  );
}

export async function createAchievement(data: AchievementInput): Promise<void> {
  const query = { fields: ["id"] as const };
  await directus.request(
    createItem<DirectusSchema, "achievements", typeof query>("achievements", data, query),
  );
}
