"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { SuccessfulCheck } from "@/components/motion/animated-check";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/lib/validations/auth";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function ForgotPasswordForm() {
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ForgotPasswordValues) => {
    if (!isSupabaseConfigured()) {
      toast.error(
        "Authentication is not configured yet. Add your Supabase keys to continue."
      );
      return;
    }
    try {
      const supabase = getSupabaseBrowser();
      const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/update-password`,
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      setSentEmail(values.email);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not send the reset link."
      );
    }
  };

  if (sentEmail) {
    return (
      <div className="flex flex-col items-center py-6 text-center">
        <SuccessfulCheck className="size-20" />
        <h2 className="mt-6 text-xl font-semibold tracking-tight">
          Check your inbox
        </h2>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">
          We sent a password reset link to{" "}
          <span className="font-medium text-foreground">{sentEmail}</span>. The
          link expires in 1 hour.
        </p>
        <p className="mt-4 text-sm text-muted">
          Didn&apos;t get it?{" "}
          <button
            type="button"
            className="font-medium text-primary transition-colors hover:text-primary-hover"
            onClick={() => setSentEmail(null)}
          >
            Try a different email
          </button>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormField
        id="email"
        label="Email"
        error={errors.email?.message}
        hint="We'll email you a secure reset link"
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
      </FormField>

      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        Send Reset Link
      </Button>
    </form>
  );
}

export { ForgotPasswordForm };
