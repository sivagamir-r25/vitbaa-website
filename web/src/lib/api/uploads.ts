import { uploadFiles } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { DirectusSchema } from "@/lib/types";

const maxSize = 5 * 1024 * 1024;
const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];
const uploadFolders = {
  certificate: "d0ba89d2-8c8f-4721-9b1d-7e9524d37915",
  attachment: "d0ba89d2-8c8f-4721-9b1d-7e9524d37916",
  profilePhoto: "d0ba89d2-8c8f-4721-9b1d-7e9524d37917",
  achievementImage: "d0ba89d2-8c8f-4721-9b1d-7e9524d37918",
} as const;

export type PortalUploadKind = keyof typeof uploadFolders;

export async function uploadPortalFile(file: File, kind: PortalUploadKind): Promise<string> {
  if (file.size > maxSize || !allowedTypes.includes(file.type)) {
    throw new Error("Choose an image or PDF no larger than 5 MB.");
  }
  const form = new FormData();
  form.append("file", file);
  form.append("folder", uploadFolders[kind]);
  const result = await directus.request(
    uploadFiles<DirectusSchema, { fields: ["id"] }>(form, { fields: ["id"] }),
  );
  if (Array.isArray(result)) {
    if (!result[0]?.id) throw new Error("File upload failed.");
    return result[0].id;
  }
  if (!result.id) throw new Error("File upload failed.");
  return result.id;
}
