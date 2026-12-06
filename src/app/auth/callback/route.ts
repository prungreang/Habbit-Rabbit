import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase";

/**
 * One route, two jobs — that is why the sign-in button lands here.
 *
 * 1. No `code` in the URL: this is the start of a sign-in. Ask Supabase to begin the OAuth
 *    flow; it redirects to Google, and Google sends the browser back here with a `code`.
 * 2. `code` present: finish the sign-in by trading it for a session cookie.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next");
  const safeNext = next && next.startsWith("/") ? next : "/today";

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.redirect(new URL("/sign-in?error=not_configured", url.origin));
  }

  // Step 1: no code yet, so start the flow with Supabase, which hands off to Google.
  if (!code) {
    // Supabase refuses providers that are switched off, so a failure is caught here rather
    // than showing the visitor a dead Google page.
    const provider = "google";
    const settingsRes = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: { apikey: supabaseKey },
      cache: "no-store",
    }).catch(() => null);
    if (settingsRes?.ok) {
      const settings = (await settingsRes.json().catch(() => null)) as
        | { external?: Record<string, boolean> }
        | null;
      if (settings?.external && settings.external[provider] !== true) {
        return NextResponse.redirect(new URL("/sign-in?error=provider_off", url.origin));
      }
    }

    // Ask the library for the URL instead of building it by hand: signInWithOAuth adds the
    // PKCE `code_challenge` and stores the matching verifier in a cookie. A hand-built URL
    // silently falls back to the implicit flow, which returns tokens in a `#` fragment that
    // this server route cannot read — that is what sent visitors back to Google's picker.
    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.redirect(new URL("/sign-in?error=not_configured", url.origin));
    }

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${url.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
        skipBrowserRedirect: true,
      },
    });

    if (error || !data?.url) {
      return NextResponse.redirect(new URL("/sign-in?error=oauth_start", url.origin));
    }

    return NextResponse.redirect(data.url);
  }

  // Step 2: we are back from Google with a code. Trade it for a session.
  const supabase = await createServerSupabase();
  if (!supabase) {
    return NextResponse.redirect(new URL("/sign-in?error=not_configured", url.origin));
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(new URL(`/sign-in?error=${encodeURIComponent(error.message)}`, url.origin));
  }

  return NextResponse.redirect(new URL(safeNext, url.origin));
}
