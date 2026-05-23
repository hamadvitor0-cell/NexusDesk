"use server";

import { redirect } from "next/navigation";
import { workspaceSchema } from "@/lib/validations";

export async function createWorkspaceAction(formData: FormData) {
  const parsed = workspaceSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    redirect("/app/workspaces/new?error=invalid");
  }

  redirect(`/app/${parsed.data.slug}`);
}
