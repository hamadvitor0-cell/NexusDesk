import { PageHeader } from "@/components/layout/app-shell";
import { DocumentEditor } from "@/components/documents/document-components";
import { demoDocuments } from "@/lib/demo-data";

export default async function DocumentDetailPage({ params }: { params: Promise<{ documentId: string }> }) {
  const { documentId } = await params;
  const document = demoDocuments.find((item) => item.id === documentId) ?? demoDocuments[0];
  return (
    <>
      <PageHeader title="Editor de documento" description="Editor limpo, foco em escrita e indicador de salvamento." />
      <DocumentEditor document={document} />
    </>
  );
}
