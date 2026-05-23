import { PageHeader } from "@/components/layout/app-shell";
import { TicketDetailPanel } from "@/components/tickets/ticket-components";
import { demoTickets } from "@/lib/demo-data";

export default async function TicketDetailPage({ params }: { params: Promise<{ ticketId: string }> }) {
  const { ticketId } = await params;
  const ticket = demoTickets.find((item) => item.id === ticketId) ?? demoTickets[0];
  return (
    <>
      <PageHeader title={ticket.title} description="Detalhe do ticket com comentarios, cliente, prioridade e assistente de IA mockado." />
      <TicketDetailPanel ticket={ticket} />
    </>
  );
}
