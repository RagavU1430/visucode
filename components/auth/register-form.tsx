"use client";

import { useMemo, useState } from "react";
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
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils";

type Strength = { label: string; score: number; color: string };

function getStrength(password: string): Strength {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  const map: Strength[] = [
    { label: "Too short", score: 0, color: "bg-border-strong" },
    { label: "Weak", score: 1, color: "bg-error" },
    { label: "Fair", score: 2, color: "bg-warning" },
    { label: "Good", score: 3, color: "bg-primary" },
    { label: "Strong", score: 4, color: "bg-success" },
  ];
  return map[Math.min(score, 4)];
}

function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const password = watch("password");
  const terms = watch("terms");
  const strength = useMemo(() => getStrength(password), [password]);

  const onSubmit = async (values: RegisterValues) => {
    setServerError(null);
    if (!isSupabaseConfigured()) {
      toast.error(
        "Authentication is not configured yet. Add your Supabase keys to continue."
      );
      return;
    }
    try {
      const supabase = getSupabaseBrowser();
      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: { full_name: values.fullName },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });

      if (error) {
        if (error.message.includes("already registered")) {
          setServerError(
            "An account with this email already exists. Try signing in instead."
          );
          return;
        }
        setServerError(error.message);
        return;
      }

      if (!data.session) {
        router.push(
          `/verify-email?email=${encodeURIComponent(values.email)}`
        );
        return;
      }

      toast.success("Account created. Welcome!");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not create your account."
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

      <FormField id="full-name" label="Full name" error={errors.fullName?.message}>
        <Input
          id="full-name"
          type="text"
          autoComplete="name"
          placeholder="Ada Lovelace"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "full-name-error" : undefined}
          {...register("fullName")}
        />
      </FormField>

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

      <FormField id="password" label="Password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
        {password.length > 0 ? (
          <div className="pt-0.5" aria-hidden="true">
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((index) => (
                <span
                  key={index}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-300",
                    index < strength.score ? strength.color : "bg-border"
                  )}
                />
              ))}
            </div>
            <p className="mt-1.5 text-xs text-muted">
              Password strength: {strength.label}
            </p>
          </div>
        ) : null}
      </FormField>

      <FormField
        id="confirm-password"
        label="Confirm password"
        error={errors.confirmPassword?.message}
      >
        <PasswordInput
          id="confirm-password"
          autoComplete="new-password"
          placeholder="Repeat your password"
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={
            errors.confirmPassword ? "confirm-password-error" : undefined
          }
          {...register("confirmPassword")}
        />
      </FormField>

      <div className="flex items-start gap-2.5">
        <Checkbox
          id="terms"
          checked={terms}
          onCheckedChange={(checked) =>
            setValue("terms", checked === true, { shouldValidate: true })
          }
          aria-describedby={errors.terms ? "terms-error" : undefined}
        />
        <label htmlFor="terms" className="text-sm leading-relaxed text-muted select-none">
          I agree to the{" "}
          <Link href="/docs" className="font-medium text-primary hover:text-primary-hover">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/docs" className="font-medium text-primary hover:text-primary-hover">
            Privacy Policy
          </Link>
          .
        </label>
      </div>
      {errors.terms ? (
        <p id="terms-error" role="alert" className="-mt-3 text-[13px] text-error">
          {errors.terms.message}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        Create Account
      </Button>

      <div className="pt-1">
        <GuestButton />
      </div>

      <Separator className="!my-6" />
      <p className="mb-2.5 text-center text-[13px] text-muted">
        or sign up with
      </p>
      <OAuthButtons label="sign up" />

      <p className="pt-2 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary transition-colors hover:text-primary-hover"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}

export { RegisterForm };
