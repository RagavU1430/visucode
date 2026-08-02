import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { WorkspaceShell } from "@/features/workspace/components/workspace-shell";

export const metadata: Metadata = {
  title: "Python Workspace",
  description: "Write Python. Understand every line. Interactive educational Python workspace.",
};

export default async function WorkspacePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return <WorkspaceShell user={user} />;
}
