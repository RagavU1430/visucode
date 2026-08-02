import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create your free Code Visualizer account.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Free forever for students. Start visualizing in minutes."
      backHref="/login"
      backLabel="Already have an account? Sign in"
    >
      <RegisterForm />
    </AuthShell>
  );
}
