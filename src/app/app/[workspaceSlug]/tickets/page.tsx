import { PageHeader } from "@/components/layout/app-shell";
import { TicketsPageContent } from "@/components/tickets/ticket-components";

export default function TicketsPage() {
  return (
    <>
      <PageHeader title="Tickets" description="Ferramenta de suporte com fila, status, prioridade, responsavel e IA preparada." />
      <TicketsPageContent />
    </>
  );
}
