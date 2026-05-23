"use client";

import Link from "next/link";
import { Building2, Mail, Phone, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { DataTable, FilterBar } from "@/components/ui/custom";
import { demoActivities, demoClients, demoTickets } from "@/lib/demo-data";
import type { Client } from "@/types";

export function ClientTable({ workspaceSlug, clients = demoClients }: { workspaceSlug: string; clients?: Client[] }) {
  return (
    <DataTable
      title="Clientes"
      description="Mini CRM com histórico, tickets e observações."
      columns={["Cliente", "Email", "Telefone", "Saude", "Tickets", ""]}
      rows={clients.map((client) => [
        <span key="name" className="font-medium">{client.companyName}</span>,
        client.email,
        client.phone,
        <div key="health" className="min-w-28"><Progress value={client.healthScore} /></div>,
        demoTickets.filter((ticket) => ticket.client.id === client.id).length,
        <Link key="link" className="text-cyan-200 hover:text-cyan-100" href={`/app/${workspaceSlug}/clients/${client.id}`}>Abrir</Link>,
      ])}
    />
  );
}

export function ClientForm() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Novo cliente</CardTitle>
        <CardDescription>Cadastro com contato, empresa e observações.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Input placeholder="Nome do cliente" />
        <Input placeholder="Empresa" />
        <div className="grid gap-3 md:grid-cols-2">
          <Input placeholder="Email" />
          <Input placeholder="Telefone" />
        </div>
        <Textarea placeholder="Observações" />
        <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Plus data-icon="inline-start" /> Salvar cliente</Button>
      </CardContent>
    </Card>
  );
}

export function ClientTimeline() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Timeline do cliente</CardTitle>
        <CardDescription>Histórico de tickets, projetos e notas.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {demoActivities.slice(0, 4).map((activity) => (
          <div key={activity.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-sm">{activity.action}</p>
            <p className="mt-1 text-xs text-muted-foreground">{activity.createdAt}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function ClientProfile({ client = demoClients[0] }: { client?: Client }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="grid gap-6">
        <Card className="border-white/10 bg-card/80">
          <CardHeader>
            <div className="flex size-12 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-100">
              <Building2 className="size-6" />
            </div>
            <CardTitle className="text-2xl">{client.companyName}</CardTitle>
            <CardDescription>{client.notes}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <Mail className="mb-3 size-4 text-cyan-200" />
              <p className="text-sm">{client.email}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <Phone className="mb-3 size-4 text-cyan-200" />
              <p className="text-sm">{client.phone}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="mb-3 text-sm text-muted-foreground">Saude da conta</p>
              <Progress value={client.healthScore} />
            </div>
          </CardContent>
        </Card>
        <ClientTimeline />
      </div>
      <ClientForm />
    </div>
  );
}

export function ClientsPageContent({ workspaceSlug }: { workspaceSlug: string }) {
  return (
    <div className="grid gap-6">
      <FilterBar>
        <Button size="sm" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Plus data-icon="inline-start" /> Novo cliente</Button>
      </FilterBar>
      <ClientTable workspaceSlug={workspaceSlug} />
    </div>
  );
}
