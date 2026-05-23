import { PageHeader } from "@/components/layout/app-shell";
import { DocumentsPageContent } from "@/components/documents/document-components";

export default async function DocumentsPage({ params }: { params: Promise<{ workspaceSlug: string }> }) {
  const { workspaceSlug } = await params;
  return (
    <>
      <PageHeader title="Documentos" description="Área tipo Notion simplificado para processos, decisões e conhecimento interno." />
      <DocumentsPageContent workspaceSlug={workspaceSlug} />
    </>
  );
}
