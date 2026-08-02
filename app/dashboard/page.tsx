import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/features/dashboard/components/dashboard-shell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your personalized Code Visualizer learning workspace.",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <DashboardShell
      user={{
        name: user.fullName ?? "Learner",
        email: user.email ?? "",
        avatarUrl: user.avatarUrl,
      }}
    />
  );
}
