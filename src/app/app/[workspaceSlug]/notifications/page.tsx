import { PageHeader } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { DataTable, StatusBadge } from "@/components/ui/custom";
import { demoNotifications } from "@/lib/demo-data";

export default function NotificationsPage() {
  return (
    <>
      <PageHeader title="Notificacoes" description="Central de atribuicoes, mencoes, convites, prazos e resultados de IA." actions={<Button>Marcar todas como lidas</Button>} />
      <DataTable
        title="Notificacoes recentes"
        columns={["Titulo", "Mensagem", "Tipo", "Estado", "Data"]}
        rows={demoNotifications.map((notification) => [
          <span key="title" className="font-medium">{notification.title}</span>,
          notification.message,
          notification.type,
          <StatusBadge key="read" status={notification.read ? "DONE" : "OPEN"} label={notification.read ? "Lida" : "Nao lida"} />,
          notification.createdAt,
        ])}
      />
    </>
  );
}
