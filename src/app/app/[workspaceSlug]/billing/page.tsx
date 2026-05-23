import { BillingOverview, PlanComparison } from "@/components/billing/billing-components";
import { PageHeader } from "@/components/layout/app-shell";

export default function BillingPage() {
  return (
    <>
      <PageHeader title="Billing" description="Plano atual, uso, limites, historico de cobranca mockado e comparacao de planos." />
      <div className="grid gap-6">
        <BillingOverview />
        <PlanComparison />
      </div>
    </>
  );
}
