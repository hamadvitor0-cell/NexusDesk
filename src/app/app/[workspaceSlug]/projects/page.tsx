import { PageHeader } from "@/components/layout/app-shell";
import { ProjectsPageContent } from "@/components/projects/project-components";

export default async function ProjectsPage({ params }: { params: Promise<{ workspaceSlug: string }> }) {
  const { workspaceSlug } = await params;
  return (
    <>
      <PageHeader title="Projetos" description="Grid de projetos com status, progresso, filtros e busca." />
      <ProjectsPageContent workspaceSlug={workspaceSlug} />
    </>
  );
}
