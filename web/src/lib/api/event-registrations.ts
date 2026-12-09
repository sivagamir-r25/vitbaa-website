import { createItem, readItems } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { DirectusSchema } from "@/lib/types";

export class DuplicateEventRegistrationError extends Error {
  constructor() {
    super("You have already registered.");
    this.name = "DuplicateEventRegistrationError";
  }
}

export class RegistrationCheckError extends Error {
  constructor() {
    super("Could not check event registration.");
    this.name = "RegistrationCheckError";
  }
}

export async function registerForEvent(eventId: string, profileId: string): Promise<void> {
  const check = {
    fields: ["id"] as const,
    filter: {
      event: { _eq: eventId },
      alumni_profile: { _eq: profileId },
    },
    limit: 1,
  };
  let existing;
  try {
    existing = await directus.request(
      readItems<DirectusSchema, "event_registrations", typeof check>("event_registrations", check),
    );
  } catch {
    throw new RegistrationCheckError();
  }
  if (existing.length) throw new DuplicateEventRegistrationError();

  const query = { fields: ["id"] as const };
  try {
    await directus.request(
      createItem<DirectusSchema, "event_registrations", typeof query>(
        "event_registrations",
        { event: eventId, alumni_profile: profileId },
        query,
      ),
    );
  } catch (error) {
    if (isDuplicateError(error)) throw new DuplicateEventRegistrationError();
    throw error;
  }
}

function isDuplicateError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const value = error as {
    errors?: { message?: string; extensions?: { code?: string } }[];
    message?: string;
  };
  const message = `${value.errors?.[0]?.message ?? ""} ${value.message ?? ""}`.toLowerCase();
  const code = value.errors?.[0]?.extensions?.code;
  return code === "RECORD_NOT_UNIQUE" || message.includes("duplicate") ||
    message.includes("already exists") || message.includes("unique");
}
