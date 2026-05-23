import { PageHeader } from "@/components/layout/app-shell";
import { ClientsPageContent } from "@/components/clients/client-components";

export default async function ClientsPage({ params }: { params: Promise<{ workspaceSlug: string }> }) {
  const { workspaceSlug } = await params;
  return (
    <>
      <PageHeader title="Clientes" description="Mini CRM com contatos, saúde da conta, tickets vinculados e timeline." />
      <ClientsPageContent workspaceSlug={workspaceSlug} />
    </>
  );
}
