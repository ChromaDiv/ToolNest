// Minimal Supabase REST client (PostgREST). Only the public anon key is ever used.
// Used only by the contact form; a no-op when Supabase isn't configured.

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && anonKey);

const headers = () => ({
  apikey: anonKey!,
  Authorization: `Bearer ${anonKey}`,
  "Content-Type": "application/json",
});

export async function insertFeedback(row: Record<string, string | null>) {
  if (!supabaseConfigured) return { ok: false as const, reason: "not-configured" as const };
  const res = await fetch(`${url}/rest/v1/feedback`, {
    method: "POST",
    headers: { ...headers(), Prefer: "return=minimal" },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  return res.ok ? { ok: true as const } : { ok: false as const, reason: "error" as const };
}
