import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { getSupabaseServer } from "./supabase/server";
import type { AppUser } from "@/types";

export const getCurrentUser = cache(async (): Promise<AppUser | null> => {
  try {
    const supabase = await getSupabaseServer();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (!error && user) {
      return {
        id: user.id,
        email: user.email ?? null,
        fullName: user.user_metadata?.["full_name"] ?? null,
        avatarUrl: user.user_metadata?.["avatar_url"] ?? null,
      };
    }

    const cookieStore = await cookies();
    const isGuest = cookieStore.get("dev_guest")?.value === "true";
    if (isGuest) {
      return {
        id: "guest-dev-id",
        email: "guest@dev.local",
        fullName: "Guest User (Dev)",
        avatarUrl: null,
      };
    }

    return null;
  } catch {
    const cookieStore = await cookies();
    const isGuest = cookieStore.get("dev_guest")?.value === "true";
    if (isGuest) {
      return {
        id: "guest-dev-id",
        email: "guest@dev.local",
        fullName: "Guest User (Dev)",
        avatarUrl: null,
      };
    }
    return null;
  }
});
