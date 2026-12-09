import { createItem, readItems } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { AlumniInviteRecord, DirectusSchema } from "@/lib/types";

export type InviteInput = Pick<AlumniInviteRecord, "email" | "invited_by">;

export async function getMyInvites(profileId: string): Promise<AlumniInviteRecord[]> {
  const query = {
    fields: ["id", "email", "status"] as const,
    filter: { invited_by: { _eq: profileId } },
  };
  return directus.request(
    readItems<DirectusSchema, "alumni_invites", typeof query>("alumni_invites", query),
  );
}

export async function createInvite(data: InviteInput): Promise<void> {
  const query = { fields: ["id"] as const };
  await directus.request(
    createItem<DirectusSchema, "alumni_invites", typeof query>("alumni_invites", data, query),
  );
}
