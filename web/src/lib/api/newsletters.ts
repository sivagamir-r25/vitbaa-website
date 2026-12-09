import { readItems } from "@directus/sdk";
import { directus } from "../directus";
import { getFileUrl } from "../files";
import type { DirectusSchema } from "@/lib/types";

export interface Newsletter {
  id: string;
  title: string;
  issueDate: string | null;
  coverImageUrl: string | null;
  pdfUrl: string | null;
}

export async function getNewsletters(): Promise<Newsletter[]> {
  try {
    const query = {
      fields: ["id", "title", "issue_date", "cover_image", "pdf_file"] as const,
      filter: { status: { _eq: "published" as const } },
      sort: ["-issue_date"] as ["-issue_date"],
    };
    const records = await directus.request(
      readItems<DirectusSchema, "newsletters", typeof query>(
        "newsletters",
        query,
      ),
    );
    return records.map((item) => ({
      id: item.id,
      title: item.title,
      issueDate: item.issue_date,
      coverImageUrl: getFileUrl(item.cover_image),
      pdfUrl: getFileUrl(item.pdf_file),
    }));
  } catch {
    return [];
  }
}
