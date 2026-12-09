import { readSingleton } from "@directus/sdk";
import { directus } from "../directus";
import type { DirectusSchema, SiteSettings } from "@/lib/types";

const fields = [
  "hero_title",
  "hero_text",
  "about_text",
  "vision",
  "mission",
  "chancellor_name",
  "chancellor_title",
  "chancellor_quote",
  "chancellor_message",
  "chancellor_photo",
  "address",
  "office_room",
  "contact_email",
] as const;

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const query = { fields };
    return await directus.request(
      readSingleton<DirectusSchema, "site_settings", typeof query>(
        "site_settings",
        query,
      ),
    );
  } catch (error) {
    console.error("site_settings fetch failed", error);
    return null;
  }
}
