"use client";

import { createBrowserClient } from "@supabase/ssr";
import { requireSupabaseConfig } from "./config";

let cachedClient: ReturnType<typeof createBrowserClient> | null = null;

export function createSupabaseBrowser(remember = true) {
  const { url, anonKey } = requireSupabaseConfig();
  return createBrowserClient(url, anonKey, {
    auth: {
      persistSession: remember,
      autoRefreshToken: remember,
    },
  });
}

export function getSupabaseBrowser() {
  if (!cachedClient) {
    cachedClient = createSupabaseBrowser(true);
  }
  return cachedClient;
}
