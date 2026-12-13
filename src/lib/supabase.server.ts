// Server-only helpers for Supabase. The ".server" in the file name makes the build refuse to
// import this file into browser code. The keys come from environment variables set in Vercel
// (never from the code, and never with a VITE_ prefix, which would send them to the browser).
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

const options = {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
} as const;

let publicInstance: SupabaseClient | undefined;
let adminInstance: SupabaseClient | undefined;

/** The anon key: can only read what the Row Level Security policies make public. */
export function publicClient(): SupabaseClient {
  publicInstance ??= createClient(required("SUPABASE_URL"), required("SUPABASE_ANON_KEY"), options);
  return publicInstance;
}

/** The service_role key: can read the private answer keys. Use it only to check answers. */
export function adminClient(): SupabaseClient {
  adminInstance ??= createClient(
    required("SUPABASE_URL"),
    required("SUPABASE_SERVICE_ROLE_KEY"),
    options,
  );
  return adminInstance;
}

interface CacheEntry {
  value: unknown;
  expires: number;
}
const cache = new Map<string, CacheEntry>();

/**
 * Keeps public content for a short time in the memory of the server, so most page views do not
 * need a database round trip. If Supabase fails, the last good copy is served instead of an
 * error page. Never use this for answer keys.
 */
export async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const hit = cache.get(key);
  if (hit && hit.expires > now) return hit.value as T;
  try {
    const value = await load();
    if (value !== null) {
      cache.set(key, { value, expires: now + ttlMs });
      if (cache.size > 200) {
        const oldest = cache.keys().next().value;
        if (oldest !== undefined) cache.delete(oldest);
      }
    }
    return value;
  } catch (error) {
    if (hit) {
      console.error(`[supabase] serving stale "${key}" after an error`, error);
      return hit.value as T;
    }
    throw error;
  }
}

/** Logs the real error on the server only and gives the browser a generic message. */
export function unwrap<T>(
  result: { data: T | null; error: { message: string } | null },
  context: string,
): T | null {
  if (result.error) {
    console.error(`[supabase] ${context}: ${result.error.message}`);
    throw new Error("Content is temporarily unavailable");
  }
  return result.data;
}
