import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyEmailCard } from "@/components/auth/verify-email-card";

export const metadata: Metadata = {
  title: "Verify your email",
  description: "Confirm your email address to activate your account.",
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;
  const decodedEmail = email ? decodeURIComponent(email) : null;

  return (
    <AuthShell backHref="/login" backLabel="Return to login">
      <VerifyEmailCard email={decodedEmail} />
    </AuthShell>
  );
}
