import { PageHeader } from "@/components/layout/app-shell";
import { ProjectDetail } from "@/components/projects/project-components";
import { demoProjects } from "@/lib/demo-data";

export default async function ProjectDetailPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = demoProjects.find((item) => item.id === projectId) ?? demoProjects[0];
  return (
    <>
      <PageHeader title={project.name} description="Detalhe do projeto com progresso, ações seguras e formulário reutilizável." />
      <ProjectDetail project={project} />
    </>
  );
}
