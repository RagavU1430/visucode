import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Link error",
};

export default async function AuthErrorPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <AuthShell
      title="That link didn't work"
      subtitle="The sign-in link is invalid or has expired. Try signing in again or request a fresh link."
      backHref="/login"
      backLabel="Back to sign in"
    >
      <div className="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning-soft p-4">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" />
        <p className="text-sm leading-relaxed text-foreground/85">
          Links expire after an hour for your security. If you keep seeing this
          message,{" "}
          <Link
            href="/forgot-password"
            className="font-medium text-primary hover:text-primary-hover"
          >
            request a new one
          </Link>
          .
        </p>
      </div>
    </AuthShell>
  );
}
