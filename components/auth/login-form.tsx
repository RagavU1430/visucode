"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/auth/password-input";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { Separator } from "@/components/ui/separator";
import { GuestButton } from "@/components/auth/guest-button";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  const rememberMe = watch("rememberMe");

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    if (!isSupabaseConfigured()) {
      toast.error(
        "Authentication is not configured yet. Add your Supabase keys to continue."
      );
      return;
    }
    try {
      const supabase = createSupabaseBrowser(values.rememberMe);
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) {
        if (error.message.includes("Email not confirmed")) {
          router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
          return;
        }
        setServerError("Incorrect email or password. Please try again.");
        return;
      }

      toast.success("Welcome back!");
      const safeNext = next?.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
      router.push(safeNext);
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not sign in right now."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {serverError ? (
        <div
          role="alert"
          className="rounded-xl border border-error/30 bg-error-soft px-3.5 py-2.5 text-sm text-error-foreground"
        >
          {serverError}
        </div>
      ) : null}

      <FormField id="email" label="Email" error={errors.email?.message}>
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

      <FormField
        id="password"
        label="Password"
        error={errors.password?.message}
        hint={
          <Link
            href="/forgot-password"
            className="font-medium text-primary transition-colors hover:text-primary-hover"
          >
            Forgot password?
          </Link>
        }
      >
        <PasswordInput
          id="password"
          autoComplete="current-password"
          placeholder="••••••••"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
      </FormField>

      <div className="flex items-center gap-2.5">
        <Checkbox
          id="remember-me"
          checked={rememberMe}
          onCheckedChange={(checked) =>
            setValue("rememberMe", checked === true, { shouldValidate: true })
          }
        />
        <label
          htmlFor="remember-me"
          className="text-sm text-muted select-none"
        >
          Remember me on this device
        </label>
      </div>

      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        Continue
      </Button>

      <div className="pt-1">
        <GuestButton />
      </div>

      <Separator className="!my-6" />
      <p className="mb-2.5 text-center text-[13px] text-muted">
        or continue with
      </p>
      <OAuthButtons label="sign in" />

      <p className="pt-2 text-center text-sm text-muted">
        New to Code Visualizer?{" "}
        <Link
          href="/register"
          className="font-medium text-primary transition-colors hover:text-primary-hover"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}

export { LoginForm };
