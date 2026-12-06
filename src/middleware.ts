import { NextResponse, type NextRequest } from "next/server";

const PROTECTED = ["/today", "/week", "/insights", "/profile", "/admin"];
const AUTH_PAGES = ["/sign-in"];

/**
 * Demo mode: the app mints its own cookie on first visit, so there is no redirect loop.
 * Supabase mode: @supabase/ssr refreshes the session cookie here. Route protection is also
 * enforced server-side in each page's getSession() check, so this is a fast path, not the wall.
 */
/**
 * Response headers every route should carry. Vercel also sets some of these (see vercel.json),
 * but applying them here means `npm start` locally, and any other host, get them too.
 */
function withSecurityHeaders(response: NextResponse, request: NextRequest): NextResponse {
  const isHttps = request.nextUrl.protocol === "https:";
  const headers = response.headers;

  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  // `interest-cohort` was removed from the spec when Google dropped FLoC; browsers log it as an
  // unrecognised feature, so it is deliberately not listed here.
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  // Only meaningful over HTTPS — on plain http it would be ignored, and locally it just adds noise.
  if (isHttps) {
    headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const hasSupabase = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && supabaseKey);

  let response = NextResponse.next({ request });

  if (hasSupabase) {
    const { createServerClient } = await import("@supabase/ssr");
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      supabaseKey!,
      {
        cookies: {
          getAll: () => request.cookies.getAll(),
          setAll: (cookiesToSet) => {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      },
    );
    const { data } = await supabase.auth.getUser();
    const signedIn = Boolean(data.user);

    if (!signedIn && PROTECTED.some((p) => pathname.startsWith(p))) {
      const url = request.nextUrl.clone();
      url.pathname = "/sign-in";
      url.searchParams.set("next", pathname);
      return withSecurityHeaders(NextResponse.redirect(url), request);
    }
    if (signedIn && AUTH_PAGES.some((p) => pathname.startsWith(p))) {
      const url = request.nextUrl.clone();
      url.pathname = "/today";
      return withSecurityHeaders(NextResponse.redirect(url), request);
    }
    return withSecurityHeaders(response, request);
  }

  return withSecurityHeaders(response, request);
}

export const config = {
  matcher: [
    // Everything except Next's static assets and image optimisation (those are cached and public).
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)",
  ],
};
