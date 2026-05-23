import { Check, CreditCard, Crown, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { pricingPlans } from "@/lib/constants";

export function PricingCard({ plan }: { plan: (typeof pricingPlans)[number] }) {
  return (
    <Card className={plan.highlighted ? "border-cyan-300/35 bg-cyan-300/[0.07]" : "border-white/10 bg-card/80"}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{plan.name}</CardTitle>
          {plan.highlighted ? <Badge className="bg-cyan-300 text-slate-950">Mais popular</Badge> : null}
        </div>
        <div className="mt-4 flex items-end gap-1">
          <span className="text-4xl font-semibold">{plan.price}</span>
          <span className="mb-1 text-sm text-muted-foreground">/mes</span>
        </div>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          {plan.features.map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm">
              <Check className="size-4 text-cyan-200" />
              {feature}
            </div>
          ))}
        </div>
        <Button className={plan.highlighted ? "bg-cyan-300 text-slate-950 hover:bg-cyan-200" : ""} variant={plan.highlighted ? "default" : "outline"}>
          Escolher {plan.name}
        </Button>
      </CardContent>
    </Card>
  );
}

export function UsageMeter({ label, value, total }: { label: string; value: number; total: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-muted-foreground">{value}/{total}</span>
      </div>
      <Progress value={(value / total) * 100} />
    </div>
  );
}

export function BillingOverview() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <Card className="border-white/10 bg-card/80">
        <CardHeader>
          <div className="flex size-12 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-100"><Crown className="size-6" /></div>
          <CardTitle>Plano atual: Pro</CardTitle>
          <CardDescription>Billing mockado com estrutura preparada para Stripe ou Mercado Pago.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5">
          <UsageMeter label="Workspaces" value={1} total={5} />
          <UsageMeter label="Membros" value={4} total={10} />
          <UsageMeter label="Projetos" value={3} total={999} />
          <Button className="w-fit bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Zap data-icon="inline-start" /> Fazer upgrade</Button>
        </CardContent>
      </Card>
      <Card className="border-white/10 bg-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><CreditCard className="size-5 text-cyan-200" /> Historico</CardTitle>
          <CardDescription>Cobrancas mockadas.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm">
          {["Maio 2026 - R$39", "Abril 2026 - R$39", "Marco 2026 - R$39"].map((item) => (
            <div key={item} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <span>{item}</span>
              <Badge variant="outline" className="rounded-md border-emerald-400/25 bg-emerald-400/10 text-emerald-200">Pago</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function PlanComparison() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {pricingPlans.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
    </div>
  );
}
