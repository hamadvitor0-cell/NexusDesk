import type React from "react";
import { cookies } from "next/headers";
import { AppShell } from "@/components/layout/app-shell";
import { auth } from "@/lib/auth";
import { demoUser, getWorkspaceBySlug } from "@/lib/demo-data";

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ workspaceSlug: string }>;
}) {
  const { workspaceSlug } = await params;
  const workspace = getWorkspaceBySlug(workspaceSlug);
  const cookieStore = await cookies();
  const demoMode = cookieStore.has("nexusdesk-demo") || workspaceSlug === "demo-workspace";
  const session = await auth();
  const user = session?.user
    ? {
        id: session.user.id,
        name: session.user.name ?? "Usuário NexusDesk",
        email: session.user.email ?? "usuario@nexusdesk.app",
        image: session.user.image ?? undefined,
        role: "OWNER" as const,
      }
    : demoUser;

  return <AppShell workspace={workspace} user={user} demoMode={demoMode}>{children}</AppShell>;
}
