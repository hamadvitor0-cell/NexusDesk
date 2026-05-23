"use client";

import Link from "next/link";
import type React from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip as ChartTooltip, XAxis } from "recharts";
import { ArrowUpRight, CalendarClock, CheckCircle2, FileText, FolderKanban, LifeBuoy, Sparkles, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { demoActivities, demoDocuments, demoTasks, demoTickets } from "@/lib/demo-data";
import { chartData } from "@/lib/demo-data";
import { priorityLabels, taskStatusLabels, ticketStatusLabels } from "@/lib/constants";
import { PriorityBadge, StatusBadge } from "@/components/ui/custom";
import type { Activity, Task, Ticket } from "@/types";

export function StatCard({ title, value, change, icon }: { title: string; value: string; change: string; icon: React.ReactNode }) {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
          <p className="mt-3 text-xs text-cyan-200">{change}</p>
        </div>
        <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-200">{icon}</div>
      </CardContent>
    </Card>
  );
}

export function DashboardStats() {
  const stats = [
    ["Total de projetos", "3", "+2 ativos", <FolderKanban key="projects" className="size-5" />],
    ["Tarefas abertas", "19", "8 em progresso", <CheckCircle2 key="tasks" className="size-5" />],
    ["Tickets abertos", "7", "2 urgentes", <LifeBuoy key="tickets" className="size-5" />],
    ["Documentos criados", "24", "4 atualizados", <FileText key="docs" className="size-5" />],
    ["Clientes cadastrados", "4", "+1 esta semana", <Users key="clients" className="size-5" />],
    ["Tarefas concluidas", "13", "+18% na semana", <CalendarClock key="done" className="size-5" />],
  ] as const;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map(([title, value, change, icon]) => <StatCard key={title} title={title} value={value} change={change} icon={icon} />)}
    </div>
  );
}

export function DashboardChart({ type = "area" }: { type?: "area" | "bar" | "pie" }) {
  const colors = ["#22d3ee", "#60a5fa", "#8b5cf6", "#e879f9", "#34d399"];
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Analytics do workspace</CardTitle>
        <CardDescription>Tarefas, tickets e atividades recentes.</CardDescription>
      </CardHeader>
      <CardContent className="h-72 min-w-0">
        <ResponsiveContainer width="100%" height={260}>
          {type === "pie" ? (
            <PieChart>
              <Pie data={chartData.ticketsByPriority} dataKey="value" innerRadius={52} outerRadius={92} paddingAngle={4}>
                {chartData.ticketsByPriority.map((entry, index) => <Cell key={entry.name} fill={colors[index]} />)}
              </Pie>
              <ChartTooltip contentStyle={{ background: "#0B0F19", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12 }} />
            </PieChart>
          ) : type === "bar" ? (
            <BarChart data={chartData.tasksByStatus}>
              <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
              <ChartTooltip contentStyle={{ background: "#0B0F19", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12 }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#22d3ee" />
            </BarChart>
          ) : (
            <AreaChart data={chartData.activityByDay}>
              <defs>
                <linearGradient id="activity" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
              <ChartTooltip contentStyle={{ background: "#0B0F19", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="value" stroke="#22d3ee" fill="url(#activity)" strokeWidth={2} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function RecentTasks({ tasks = demoTasks.slice(0, 5) }: { tasks?: Task[] }) {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Minhas tarefas</CardTitle>
          <CardDescription>Prioridades em andamento.</CardDescription>
        </div>
        <Button variant="outline" size="sm">Ver todas</Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {tasks.map((task) => (
          <div key={task.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium">{task.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{task.project}</p>
              </div>
              <PriorityBadge priority={task.priority} label={priorityLabels[task.priority]} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <StatusBadge status={task.status} label={taskStatusLabels[task.status]} />
              <span className="text-xs text-muted-foreground">{task.dueDate}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function RecentTickets({ tickets = demoTickets }: { tickets?: Ticket[] }) {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Tickets recentes</CardTitle>
        <CardDescription>Fila de suporte com SLA visual.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="min-w-0">
              <p className="truncate font-medium">{ticket.title}</p>
              <p className="truncate text-xs text-muted-foreground">{ticket.client.companyName} · {ticket.updatedAt}</p>
            </div>
            <StatusBadge status={ticket.status} label={ticketStatusLabels[ticket.status]} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function ActivityFeed({ activities = demoActivities }: { activities?: Activity[] }) {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Feed de atividades</CardTitle>
        <CardDescription>Historico auditavel do workspace.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-3">
            <Avatar className="size-9">
              <AvatarImage src={activity.user.image} alt={activity.user.name} />
              <AvatarFallback>{activity.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-sm">{activity.action}</p>
              <p className="mt-1 text-xs text-muted-foreground">{activity.createdAt}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function QuickActions({ workspaceSlug }: { workspaceSlug: string }) {
  const actions = [
    ["Nova tarefa", "tasks", <CheckCircle2 key="task" className="size-4" />],
    ["Novo projeto", "projects", <FolderKanban key="project" className="size-4" />],
    ["Novo documento", "documents", <FileText key="doc" className="size-4" />],
    ["Assistente IA", "ai", <Sparkles key="ai" className="size-4" />],
  ] as const;

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {actions.map(([label, href, icon]) => (
        <Link key={label} href={`/app/${workspaceSlug}/${href}`} className="group rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:-translate-y-0.5 hover:bg-white/[0.06]">
          <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-white/[0.05] text-cyan-200">{icon}</div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium">{label}</span>
            <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-cyan-200" />
          </div>
        </Link>
      ))}
    </div>
  );
}

export function UpdatedDocuments() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Documentos atualizados</CardTitle>
        <CardDescription>Conhecimento recente do time.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {demoDocuments.slice(0, 3).map((document) => (
          <div key={document.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium">{document.title}</p>
              {document.isPinned ? <Badge variant="outline" className="rounded-md border-cyan-400/20 bg-cyan-400/10 text-cyan-100">Fixado</Badge> : null}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{document.updatedAt}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function UsageSnapshot() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Uso do plano</CardTitle>
        <CardDescription>Limites mockados para preparar billing real.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {[
          ["Membros ativos", 4, 10],
          ["Projetos", 3, 20],
          ["Tickets no mes", 18, 100],
        ].map(([label, value, total]) => (
          <div key={label as string}>
            <div className="mb-2 flex justify-between text-sm">
              <span>{label}</span>
              <span className="text-muted-foreground">{value}/{total}</span>
            </div>
            <Progress value={(Number(value) / Number(total)) * 100} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
