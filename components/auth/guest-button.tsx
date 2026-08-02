"use client";

import { useTransition } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { continueAsGuestAction } from "@/lib/actions/auth";

export function GuestButton() {
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(async () => {
      await continueAsGuestAction();
    });
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleClick}
      loading={isPending}
      className="w-full justify-center gap-2 border-dashed border-primary/40 bg-primary-soft/40 text-primary transition-all hover:bg-primary-soft hover:text-primary-hover hover:border-primary/60"
    >
      <Sparkles className="size-4 text-primary" />
      Continue without login (Dev / Test)
      <ArrowRight className="size-4" />
    </Button>
  );
}
