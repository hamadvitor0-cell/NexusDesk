"use client";

import { Bot, LifeBuoy, MessageSquare, Plus, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DataTable, FilterBar, PriorityBadge, StatusBadge } from "@/components/ui/custom";
import { demoMembers, demoTickets } from "@/lib/demo-data";
import { priorityLabels, ticketStatusLabels } from "@/lib/constants";
import type { Ticket, TicketPriority, TicketStatus } from "@/types";

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  return <StatusBadge status={status} label={ticketStatusLabels[status]} />;
}

export function TicketPriorityBadge({ priority }: { priority: TicketPriority }) {
  return <PriorityBadge priority={priority} label={priorityLabels[priority]} />;
}

export function TicketFilters() {
  return (
    <FilterBar>
      <Select defaultValue="all">
        <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="open">Abertos</SelectItem>
            <SelectItem value="urgent">Urgentes</SelectItem>
            <SelectItem value="mine">Meus</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button size="sm" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Plus data-icon="inline-start" /> Novo ticket</Button>
    </FilterBar>
  );
}

export function TicketTable({ tickets = demoTickets }: { tickets?: Ticket[] }) {
  return (
    <DataTable
      title="Tickets"
      description="Suporte com status, prioridade, cliente e responsavel."
      columns={["Ticket", "Cliente", "Status", "Prioridade", "Responsavel", "Atualizado"]}
      rows={tickets.map((ticket) => [
        <span key="title" className="font-medium">{ticket.title}</span>,
        ticket.client.companyName,
        <TicketStatusBadge key="status" status={ticket.status} />,
        <TicketPriorityBadge key="priority" priority={ticket.priority} />,
        ticket.assignee.name,
        ticket.updatedAt,
      ])}
    />
  );
}

export function TicketForm() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Novo ticket</CardTitle>
        <CardDescription>Registre cliente, prioridade e responsavel.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Input placeholder="Titulo do ticket" />
        <Textarea placeholder="Descricao" />
        <div className="grid gap-3 md:grid-cols-2">
          <Select defaultValue="OPEN">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="OPEN">Aberto</SelectItem>
                <SelectItem value="IN_PROGRESS">Em progresso</SelectItem>
                <SelectItem value="WAITING_CUSTOMER">Aguardando cliente</SelectItem>
                <SelectItem value="RESOLVED">Resolvido</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select defaultValue="MEDIUM">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="LOW">Baixa</SelectItem>
                <SelectItem value="MEDIUM">Media</SelectItem>
                <SelectItem value="HIGH">Alta</SelectItem>
                <SelectItem value="URGENT">Urgente</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"><LifeBuoy data-icon="inline-start" /> Salvar ticket</Button>
      </CardContent>
    </Card>
  );
}

export function TicketComments() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Comentarios do ticket</CardTitle>
        <CardDescription>Separe comentarios internos de respostas publicas.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {["Investigando logs de autenticacao.", "Cliente recebeu retorno inicial."].map((comment, index) => (
          <div key={comment} className="flex gap-3">
            <Avatar className="size-8">
              <AvatarImage src={demoMembers[index].image} alt={demoMembers[index].name} />
              <AvatarFallback>{demoMembers[index].name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm">
              <p>{comment}</p>
              <p className="mt-1 text-xs text-muted-foreground">{index === 0 ? "Interno" : "Publico"} · ha {index + 1}h</p>
            </div>
          </div>
        ))}
        <Textarea placeholder="Escreva uma resposta ou nota interna..." />
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm"><Bot data-icon="inline-start" /> Gerar resposta</Button>
          <Button size="sm"><MessageSquare data-icon="inline-start" /> Enviar comentario</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function TicketDetailPanel({ ticket = demoTickets[0] }: { ticket?: Ticket }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="grid gap-6">
        <Card className="border-white/10 bg-card/80">
          <CardHeader>
            <div className="flex flex-wrap gap-2">
              <TicketStatusBadge status={ticket.status} />
              <TicketPriorityBadge priority={ticket.priority} />
            </div>
            <CardTitle className="text-2xl">{ticket.title}</CardTitle>
            <CardDescription>{ticket.description}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm text-muted-foreground">Cliente</p>
                <p className="mt-1 font-medium">{ticket.client.companyName}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm text-muted-foreground">Responsavel</p>
                <p className="mt-1 font-medium">{ticket.assignee.name}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm text-muted-foreground">Atualizado</p>
                <p className="mt-1 font-medium">{ticket.updatedAt}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <TicketComments />
      </div>
      <Card className="h-fit border-cyan-400/20 bg-cyan-400/[0.06]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sparkles className="size-5 text-cyan-200" /> IA para suporte</CardTitle>
          <CardDescription>Resposta mockada pronta para futura integracao OpenAI/Gemini/OpenRouter.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm text-muted-foreground">
          <p>Resumo: cliente encontra loop no login social. Verificar callback URL e sessao.</p>
          <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">Gerar resposta para cliente</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export function TicketsPageContent() {
  return (
    <div className="grid gap-6">
      <TicketFilters />
      <TicketTable />
    </div>
  );
}
