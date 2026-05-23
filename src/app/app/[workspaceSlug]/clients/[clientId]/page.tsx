import { PageHeader } from "@/components/layout/app-shell";
import { ClientProfile } from "@/components/clients/client-components";
import { demoClients } from "@/lib/demo-data";

export default async function ClientDetailPage({ params }: { params: Promise<{ clientId: string }> }) {
  const { clientId } = await params;
  const client = demoClients.find((item) => item.id === clientId) ?? demoClients[0];
  return (
    <>
      <PageHeader title={client.companyName} description="Perfil do cliente com contatos, observações e timeline de interações." />
      <ClientProfile client={client} />
    </>
  );
}
