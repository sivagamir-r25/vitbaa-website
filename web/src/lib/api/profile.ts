import { createItem, readItems, updateItem } from "@directus/sdk";
import { directus } from "@/lib/directus";
import { getCurrentUser } from "@/lib/auth";
import type { AlumniProfileRecord, DirectusSchema } from "@/lib/types";

export interface AlumniProfile {
  id: string;
  fullName: string;
  registrationNumber: string;
  degree: string;
  graduationYear: number;
  primaryMobile: string;
  alternateMobile: string | null;
  alternateEmail: string | null;
  currentCompany: string | null;
  designation: string | null;
  city: string | null;
  country: string | null;
  linkedinUrl: string | null;
  approvalStatus: AlumniProfileRecord["approval_status"];
}

export type ProfileData = Omit<AlumniProfile, "id" | "approvalStatus">;

const fields = [
  "id", "user", "full_name", "registration_number", "degree", "graduation_year",
  "primary_mobile", "alternate_mobile", "alternate_email", "current_company",
  "designation", "city", "country", "linkedin_url", "approval_status",
] as const;

function mapProfile(record: AlumniProfileRecord): AlumniProfile {
  return {
    id: record.id,
    fullName: record.full_name,
    registrationNumber: record.registration_number,
    degree: record.degree,
    graduationYear: record.graduation_year,
    primaryMobile: record.primary_mobile,
    alternateMobile: record.alternate_mobile,
    alternateEmail: record.alternate_email,
    currentCompany: record.current_company,
    designation: record.designation,
    city: record.city,
    country: record.country,
    linkedinUrl: record.linkedin_url,
    approvalStatus: record.approval_status,
  };
}

function toRecord(data: Partial<ProfileData>) {
  return {
    ...(data.fullName !== undefined && { full_name: data.fullName }),
    ...(data.registrationNumber !== undefined && { registration_number: data.registrationNumber }),
    ...(data.degree !== undefined && { degree: data.degree }),
    ...(data.graduationYear !== undefined && { graduation_year: data.graduationYear }),
    ...(data.primaryMobile !== undefined && { primary_mobile: data.primaryMobile }),
    ...(data.alternateMobile !== undefined && { alternate_mobile: data.alternateMobile }),
    ...(data.alternateEmail !== undefined && { alternate_email: data.alternateEmail }),
    ...(data.currentCompany !== undefined && { current_company: data.currentCompany }),
    ...(data.designation !== undefined && { designation: data.designation }),
    ...(data.city !== undefined && { city: data.city }),
    ...(data.country !== undefined && { country: data.country }),
    ...(data.linkedinUrl !== undefined && { linkedin_url: data.linkedinUrl }),
  };
}

export async function getMyProfile(userId?: string): Promise<AlumniProfile | null> {
  try {
    const id = userId ?? (await getCurrentUser())?.id;
    if (!id) return null;
    const query = {
      fields,
      filter: { user: { _eq: id } },
      limit: 1,
    } as const;
    const records = await directus.request(
      readItems<DirectusSchema, "alumni_profiles", typeof query>("alumni_profiles", query),
    );
    return records[0] ? mapProfile(records[0]) : null;
  } catch {
    return null;
  }
}

export async function createMyProfile(data: ProfileData): Promise<AlumniProfile> {
  const user = await getCurrentUser();
  if (!user) throw new Error("Please sign in before creating your profile.");
  const query = { fields } as const;
  const record = await directus.request(
    createItem<DirectusSchema, "alumni_profiles", typeof query>(
      "alumni_profiles",
      { ...toRecord(data), user: user.id },
      query,
    ),
  );
  return mapProfile(record);
}

export async function updateMyProfile(
  id: string,
  data: Partial<ProfileData>,
): Promise<AlumniProfile> {
  const query = { fields } as const;
  const record = await directus.request(
    updateItem<DirectusSchema, "alumni_profiles", typeof query>(
      "alumni_profiles",
      id,
      toRecord(data),
      query,
    ),
  );
  return mapProfile(record);
}
