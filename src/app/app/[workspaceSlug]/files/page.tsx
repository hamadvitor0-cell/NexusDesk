import { PageHeader } from "@/components/layout/app-shell";
import { FilesPageContent } from "@/components/files/file-components";

export default function FilesPage() {
  return (
    <>
      <PageHeader title="Arquivos" description="Biblioteca de anexos ligados a tarefas, tickets, documentos e clientes." />
      <FilesPageContent />
    </>
  );
}
