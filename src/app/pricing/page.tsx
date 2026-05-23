import Link from "next/link";
import { PlanComparison } from "@/components/billing/billing-components";
import { Button } from "@/components/ui/button";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-16 text-foreground">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm text-cyan-200">NexusDesk pricing</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">Planos para organizar seu time sem trocar de ferramenta.</h1>
          <p className="mt-5 text-muted-foreground">Free, Pro e Business com limites claros e arquitetura preparada para billing real.</p>
        </div>
        <PlanComparison />
        <div className="mt-10 flex gap-3">
          <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Link href="/register">Comecar gratis</Link></Button>
          <Button variant="outline"><Link href="/api/demo">Ver demo</Link></Button>
        </div>
      </div>
    </main>
  );
}
