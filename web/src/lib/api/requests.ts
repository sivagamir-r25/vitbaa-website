import { createItem, readItems } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { AlumniRequestRecord, DirectusSchema, RequestType } from "@/lib/types";

const fields = ["id", "request_type", "subject", "message", "attachment", "status", "date_created"] as const;

export type RequestInput = Pick<AlumniRequestRecord, "subject" | "message" | "attachment"> & {
  alumni_profile: string;
  request_type: RequestType;
};

export async function getMyRequests(profileId: string): Promise<AlumniRequestRecord[]> {
  const query = {
    fields,
    filter: { alumni_profile: { _eq: profileId } },
    sort: ["-date_created"] as ["-date_created"],
  };
  return directus.request(
    readItems<DirectusSchema, "alumni_requests", typeof query>("alumni_requests", query),
  );
}

export async function getOpenRequestCount(profileId: string): Promise<number> {
  const query = {
    fields: ["id", "status"] as const,
    filter: {
      alumni_profile: { _eq: profileId },
      status: { _in: ["new", "in_review"] },
    },
  };
  const items = await directus.request(
    readItems<DirectusSchema, "alumni_requests", typeof query>("alumni_requests", query),
  );
  return items.length;
}

export async function createRequest(data: RequestInput): Promise<void> {
  const query = { fields: ["id"] as const };
  await directus.request(
    createItem<DirectusSchema, "alumni_requests", typeof query>("alumni_requests", data, query),
  );
}
