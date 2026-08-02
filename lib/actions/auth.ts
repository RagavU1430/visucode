"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSupabaseServer } from "@/lib/supabase/server";

export async function signOutAction() {
  const supabase = await getSupabaseServer();
  await supabase.auth.signOut();
  const cookieStore = await cookies();
  cookieStore.delete("dev_guest");
  redirect("/login");
}

export async function continueAsGuestAction() {
  const cookieStore = await cookies();
  cookieStore.set("dev_guest", "true", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  redirect("/dashboard");
}
