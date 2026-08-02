"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SuccessfulCheck } from "@/components/motion/animated-check";
import { useCountdown } from "@/hooks/use-countdown";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const RESEND_COOLDOWN = 30;

function VerifyEmailCard({ email }: { email: string | null }) {
  const router = useRouter();
  const { secondsLeft: cooldown, start: startCooldown } =
    useCountdown(RESEND_COOLDOWN);
  const [resending, setResending] = useState(false);

  const resend = async () => {
    if (!email || resending) return;
    if (!isSupabaseConfigured()) {
      toast.error(
        "Authentication is not configured yet. Add your Supabase keys to continue."
      );
      return;
    }
    setResending(true);
    try {
      const supabase = getSupabaseBrowser();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("A fresh link is on its way.");
      startCooldown();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not resend the email."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex flex-col items-center py-2 text-center">
      <SuccessfulCheck className="size-20" />
      <h1 className="mt-6 text-xl font-semibold tracking-tight">
        Verify your email
      </h1>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">
        {email ? (
          <>
            We sent a confirmation link to{" "}
            <span className="font-medium text-foreground">{email}</span>.
          </>
        ) : (
          <>We sent you a confirmation link.</>
        )}{" "}
        Click it to activate your account and start visualizing.
      </p>
      <p className="mt-3 text-sm text-muted">
        Link not arriving? Check spam, or request a new one.
      </p>

      <div className="mt-7 flex w-full flex-col gap-2.5">
        <Button
          type="button"
          size="lg"
          className="w-full"
          onClick={resend}
          disabled={cooldown > 0 || resending}
          loading={resending}
        >
          {cooldown > 0 ? `Resend link in ${cooldown}s` : "Resend email"}
        </Button>
        <Button type="button" variant="outline" size="lg" className="w-full" asChild>
          <Link href="/login">Return to login</Link>
        </Button>
      </div>

      <p className="mt-5 text-[13px] text-muted">
        Just confirmed?{" "}
        <button
          type="button"
          className="font-medium text-primary transition-colors hover:text-primary-hover"
          onClick={() => {
            router.push("/login");
            router.refresh();
          }}
        >
          Sign in
        </button>
      </p>
    </div>
  );
}

export { VerifyEmailCard };
