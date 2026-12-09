import { login as directusLogin, logout as directusLogout, readMe, registerUser } from "@directus/sdk";
import { directus } from "@/lib/directus";
import type { DirectusSchema } from "@/lib/types";

export interface AuthUser {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
}

export class LoginVerificationError extends Error {
  constructor() {
    super("Could not verify the signed-in user.");
    this.name = "LoginVerificationError";
  }
}

export async function login(email: string, password: string): Promise<AuthUser> {
  const auth = await directus.request(
    directusLogin<DirectusSchema>({ email, password }, { mode: "cookie" }),
  );
  const baseUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;

  try {
    if (!auth.access_token || !baseUrl) throw new LoginVerificationError();
    const response = await fetch(
      `${baseUrl.replace(/\/+$/, "")}/users/me?fields=id,first_name,last_name,email`,
      {
        headers: { Authorization: `Bearer ${auth.access_token}` },
        cache: "no-store",
      },
    );
    if (!response.ok) throw new LoginVerificationError();
    const result = await response.json() as { data?: AuthUser };
    if (!result.data?.id || !result.data.email) throw new LoginVerificationError();
    return result.data;
  } catch (error) {
    await clearFailedLogin();
    if (error instanceof LoginVerificationError) throw error;
    throw new LoginVerificationError();
  }
}

async function clearFailedLogin(): Promise<void> {
  try {
    await directus.request(directusLogout<DirectusSchema>({ mode: "cookie" }));
  } catch (error) {
    console.error("Could not clear unverified Directus login", error);
  } finally {
    await directus.setToken(null);
  }
}

export async function logout(): Promise<void> {
  try {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!response.ok) throw new Error(`Logout failed with HTTP ${response.status}.`);
  } finally {
    await directus.setToken(null);
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const query = { fields: ["id", "first_name", "last_name", "email"] as const };
  try {
    try {
      return await directus.request(readMe<DirectusSchema, typeof query>(query));
    } catch {
      await directus.refresh({ mode: "cookie" });
      return await directus.request(readMe<DirectusSchema, typeof query>(query));
    }
  } catch {
    return null;
  }
}

export async function registerAccount({
  email,
  password,
  first_name,
  last_name,
}: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}): Promise<void> {
  await directus.request(
    registerUser<DirectusSchema>(email, password, { first_name, last_name }),
  );
}
