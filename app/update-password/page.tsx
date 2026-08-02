import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { UpdatePasswordForm } from "@/components/auth/update-password-form";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Set a new password",
  description: "Choose a new password for your account.",
};

export default async function UpdatePasswordPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/auth/error");
  }

  return (
    <AuthShell
      title="Set a new password"
      subtitle={`Choose a strong password for ${user.email}.`}
      backHref="/login"
      backLabel="Back to sign in"
    >
      <UpdatePasswordForm />
    </AuthShell>
  );
}
