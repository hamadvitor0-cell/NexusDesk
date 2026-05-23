import { DashboardChart, DashboardStats, ActivityFeed, QuickActions, RecentTasks, RecentTickets, UpdatedDocuments, UsageSnapshot } from "@/components/dashboard/dashboard-widgets";
import { PageHeader, SectionHeader } from "@/components/layout/app-shell";

export default async function WorkspaceDashboardPage({ params }: { params: Promise<{ workspaceSlug: string }> }) {
  const { workspaceSlug } = await params;
  return (
    <div>
      <PageHeader title="Dashboard" description="Visão geral do workspace com projetos, tarefas, tickets, documentos, atividades e uso do plano." />
      <div className="grid gap-6">
        <DashboardStats />
        <section>
          <SectionHeader title="Atalhos rápidos" description="Crie ou acesse os principais módulos." />
          <QuickActions workspaceSlug={workspaceSlug} />
        </section>
        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <DashboardChart />
          <UsageSnapshot />
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          <RecentTasks />
          <RecentTickets />
          <UpdatedDocuments />
        </div>
        <ActivityFeed />
      </div>
    </div>
  );
}
