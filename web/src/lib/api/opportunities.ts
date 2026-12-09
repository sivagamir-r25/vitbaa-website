import { createItem, readItems } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { DirectusSchema, OpportunityRecord } from "@/lib/types";

const fields = ["id", "type", "title", "organization", "description", "external_url", "status", "expiry_date"] as const;

export type OpportunityInput = Pick<
  OpportunityRecord,
  "type" | "title" | "organization" | "description" | "external_url" | "expiry_date"
> & { submitted_by: string };

export async function getOpportunities(profileId: string): Promise<OpportunityRecord[]> {
  const query = {
    fields,
    filter: {
      _or: [
        { status: { _eq: "approved" as const } },
        { submitted_by: { _eq: profileId } },
      ],
    },
    sort: ["-expiry_date"] as ["-expiry_date"],
  };
  return directus.request(
    readItems<DirectusSchema, "opportunities", typeof query>("opportunities", query),
  );
}

export async function createOpportunity(data: OpportunityInput): Promise<void> {
  const query = { fields: ["id"] as const };
  await directus.request(
    createItem<DirectusSchema, "opportunities", typeof query>("opportunities", data, query),
  );
}
