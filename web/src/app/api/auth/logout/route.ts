import { NextRequest, NextResponse } from "next/server";

const refreshCookie = process.env.DIRECTUS_REFRESH_TOKEN_COOKIE_NAME || "directus_refresh_token";

export async function POST(request: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;
  const cookies: string[] = [];

  if (baseUrl) {
    try {
      const response = await fetch(`${baseUrl.replace(/\/+$/, "")}/auth/logout`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          cookie: request.headers.get("cookie") ?? "",
        },
        body: JSON.stringify({ mode: "cookie" }),
        cache: "no-store",
      });
      cookies.push(...response.headers.getSetCookie());
      if (!response.ok) console.error(`Directus logout returned HTTP ${response.status}.`);
    } catch (error) {
      console.error("Could not revoke the Directus session during logout.", error);
    }
  } else {
    console.error("NEXT_PUBLIC_DIRECTUS_URL is required to revoke the Directus session.");
  }

  const response = new NextResponse(null, {
    status: 204,
    headers: { "Cache-Control": "no-store" },
  });
  for (const cookie of cookies) response.headers.append("set-cookie", cookie);
  if (!cookies.length) {
    response.cookies.set(refreshCookie, "", {
      httpOnly: true,
      maxAge: 0,
      path: "/",
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }
  return response;
}
