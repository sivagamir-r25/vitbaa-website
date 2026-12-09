import { NextRequest, NextResponse } from "next/server";

const refreshCookie = process.env.DIRECTUS_REFRESH_TOKEN_COOKIE_NAME || "directus_refresh_token";

type SessionCheck = {
  authenticated: boolean;
  unavailable: boolean;
  setCookies: string[];
};

function isPortalPath(pathname: string): boolean {
  return pathname === "/portal" || pathname.startsWith("/portal/");
}

function isPublicBrowsePath(pathname: string): boolean {
  return ["/news", "/gallery", "/videos", "/contact"].some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

function addSessionCookies(response: NextResponse, cookies: string[]): NextResponse {
  for (const cookie of cookies) response.headers.append("set-cookie", cookie);
  return response;
}

function loginRedirect(request: NextRequest): NextResponse {
  const login = new URL("/login", request.url);
  const destination = request.nextUrl.pathname === "/portal/dashboard"
    ? `/portal${request.nextUrl.search}`
    : `${request.nextUrl.pathname}${request.nextUrl.search}`;
  login.searchParams.set("next", destination);
  return NextResponse.redirect(login, { headers: { "Cache-Control": "private, no-store" } });
}

async function checkSession(request: NextRequest): Promise<SessionCheck> {
  const baseUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;
  if (!baseUrl) throw new Error("NEXT_PUBLIC_DIRECTUS_URL is required for server-side session checks.");
  const cookie = request.headers.get("cookie") ?? "";
  const refresh = await fetch(`${baseUrl.replace(/\/+$/, "")}/auth/refresh`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie },
    body: JSON.stringify({ mode: "cookie" }),
    cache: "no-store",
  });
  const setCookies = refresh.headers.getSetCookie();
  if (!refresh.ok) {
    return { authenticated: false, unavailable: refresh.status >= 500, setCookies };
  }
  const payload = await refresh.json() as { data?: { access_token?: string | null } };
  if (!payload.data?.access_token) return { authenticated: false, unavailable: false, setCookies };
  const user = await fetch(`${baseUrl.replace(/\/+$/, "")}/users/me?fields=id`, {
    headers: { authorization: `Bearer ${payload.data.access_token}` },
    cache: "no-store",
  });
  return {
    authenticated: user.ok,
    unavailable: user.status >= 500,
    setCookies,
  };
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const portalPath = isPortalPath(pathname);
  if (pathname === "/login" || pathname.startsWith("/login/") ||
      pathname === "/register" || pathname.startsWith("/register/")) {
    return NextResponse.next();
  }

  if (!request.cookies.has(refreshCookie)) {
    return portalPath ? loginRedirect(request) : NextResponse.next();
  }

  let session: SessionCheck;
  try {
    session = await checkSession(request);
  } catch (error) {
    console.error("Could not verify the Directus session.", error);
    if (portalPath) {
      return new NextResponse("Authentication service is unavailable.", {
        status: 503,
        headers: { "Cache-Control": "private, no-store" },
      });
    }
    return NextResponse.next();
  }

  if (session.unavailable && portalPath) {
    return addSessionCookies(new NextResponse("Authentication service is unavailable.", {
      status: 503,
      headers: { "Cache-Control": "private, no-store" },
    }), session.setCookies);
  }
  if (portalPath && !session.authenticated) {
    return addSessionCookies(loginRedirect(request), session.setCookies);
  }
  if (pathname === "/portal/dashboard") {
    const dashboard = new URL(request.url);
    dashboard.pathname = "/portal";
    return addSessionCookies(NextResponse.redirect(dashboard, {
      headers: { "Cache-Control": "private, no-store" },
    }), session.setCookies);
  }
  if (!portalPath && !isPublicBrowsePath(pathname) && session.authenticated) {
    return addSessionCookies(NextResponse.redirect(new URL("/portal", request.url), {
      headers: { "Cache-Control": "private, no-store" },
    }), session.setCookies);
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", portalPath ? "private, no-store, max-age=0" : "no-store");
  if (portalPath) response.headers.set("Pragma", "no-cache");
  return addSessionCookies(response, session.setCookies);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
