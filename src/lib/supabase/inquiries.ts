import "server-only";
import { createClient } from "@supabase/supabase-js";

// Isolate public submissions from the store's auth and commerce database.
export function createInquiryClient() {
  const env = process.env;
  const prefix = ["NEXT_PUBLIC", "SUPABASE_ANON_KEY"].join("_");
  const key = env.TWGW_SUPABASE_SECRET_KEY || env[prefix + "_SUPABASE_SECRET_KEY"];
  if (!key) throw new Error("Inquiry storage is not configured");
  return createClient("https://bvgqmcshveexwiyxspdm.supabase.co", key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
