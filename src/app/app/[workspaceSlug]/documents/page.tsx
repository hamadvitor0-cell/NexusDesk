import { PageHeader } from "@/components/layout/app-shell";
import { DocumentsPageContent } from "@/components/documents/document-components";

export default async function DocumentsPage({ params }: { params: Promise<{ workspaceSlug: string }> }) {
  const { workspaceSlug } = await params;
  return (
    <>
      <PageHeader title="Documentos" description="Area tipo Notion simplificado para processos, decisoes e conhecimento interno." />
      <DocumentsPageContent workspaceSlug={workspaceSlug} />
    </>
  );
}
