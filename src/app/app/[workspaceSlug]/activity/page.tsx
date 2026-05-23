import { ActivityFeed, DashboardChart } from "@/components/dashboard/dashboard-widgets";
import { PageHeader } from "@/components/layout/app-shell";
import { FilterBar } from "@/components/ui/custom";

export default function ActivityPage() {
  return (
    <>
      <PageHeader title="Historico de atividades" description="Timeline auditavel das acoes importantes no workspace." />
      <div className="grid gap-6">
        <FilterBar />
        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <DashboardChart type="bar" />
          <ActivityFeed />
        </div>
      </div>
    </>
  );
}
