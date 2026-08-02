import type { Metadata } from "next";
import Link from "next/link";
import { AuthIllustration } from "@/components/auth/auth-illustration";
import { LoginForm } from "@/components/auth/login-form";
import { SiteLogo } from "@/components/layout/site-logo";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Code Visualizer account.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthIllustration />

      <div className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center lg:justify-start">
            <Link
              href="/"
              className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              aria-label="Code Visualizer home"
            >
              <SiteLogo />
            </Link>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-1.5 text-[15px] text-muted">
            Sign in to pick up where you left off.
          </p>

          <div className="mt-7">
            <LoginForm next={next} />
          </div>
        </div>
      </div>
    </div>
  );
}
