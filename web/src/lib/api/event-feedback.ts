import { createItem } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { DirectusSchema } from "@/lib/types";

export async function createEventFeedback(data: {
  event: string;
  alumni_profile: string;
  rating: number;
  feedback: string;
}): Promise<void> {
  const query = { fields: ["id"] as const };
  await directus.request(
    createItem<DirectusSchema, "event_feedback", typeof query>("event_feedback", data, query),
  );
}
