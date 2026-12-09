import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema, EventItem as EventRecord } from "@/lib/types";

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  bannerUrl: string | null;
  startDatetime: string | null;
  endDatetime: string | null;
  venue: string | null;
  registrationOpen: boolean;
  feedbackOpen: boolean;
}

type EventOutput = Omit<EventRecord, "start_datetime" | "end_datetime"> & {
  start_datetime: string;
  end_datetime: string | null;
};

function mapEvent(event: EventOutput): Event {
  return {
    id: event.id,
    title: event.title,
    slug: event.slug,
    description: event.description,
    bannerUrl: getFileUrl(event.banner),
    startDatetime: event.start_datetime,
    endDatetime: event.end_datetime,
    venue: event.venue,
    registrationOpen: event.registration_open,
    feedbackOpen: event.feedback_open,
  };
}

export async function getUpcomingEvents(limit?: number): Promise<Event[]> {
  try {
    const query = {
      fields: [
        "id",
        "title",
        "slug",
        "description",
        "banner",
        "start_datetime",
        "end_datetime",
        "venue",
        "registration_open",
        "feedback_open",
      ] as const,
      filter: {
        status: { _eq: "published" as const },
        start_datetime: { _gte: "$NOW" as const },
      },
      sort: ["start_datetime"] as ["start_datetime"],
      ...(limit !== undefined ? { limit } : {}),
    };
    const records = await directus.request(
      readItems<DirectusSchema, "events", typeof query>("events", query),
    );
    return records.map(mapEvent);
  } catch {
    return [];
  }
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  try {
    const query = {
      fields: [
        "id",
        "title",
        "slug",
        "description",
        "banner",
        "start_datetime",
        "end_datetime",
        "venue",
        "registration_open",
        "feedback_open",
      ] as const,
      filter: { slug: { _eq: slug }, status: { _eq: "published" as const } },
      limit: 1,
    };
    const records = await directus.request(
      readItems<DirectusSchema, "events", typeof query>("events", query),
    );
    return records[0] ? mapEvent(records[0]) : null;
  } catch {
    return null;
  }
}
