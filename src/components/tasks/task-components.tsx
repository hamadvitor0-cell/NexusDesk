"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Copy, MessageCircle, Paperclip, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DataTable, DateBadge, FilterBar, PriorityBadge, StatusBadge } from "@/components/ui/custom";
import { demoTasks } from "@/lib/demo-data";
import { priorityLabels, taskStatusLabels } from "@/lib/constants";
import type { Task, TaskPriority, TaskStatus } from "@/types";

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  return <StatusBadge status={status} label={taskStatusLabels[status]} />;
}

export function TaskPriorityBadge({ priority }: { priority: TaskPriority }) {
  return <PriorityBadge priority={priority} label={priorityLabels[priority]} />;
}

export function TaskCard({ task }: { task: Task }) {
  const completed = task.checklist.filter((item) => item.completed).length;
  const progress = task.checklist.length ? (completed / task.checklist.length) * 100 : 0;

  return (
    <Card className="border-white/10 bg-white/[0.035] transition hover:border-cyan-300/25 hover:bg-white/[0.055]">
      <CardHeader className="p-4">
        <div className="mb-2 flex items-start justify-between gap-3">
          <CardTitle className="text-sm leading-5">{task.title}</CardTitle>
          <TaskPriorityBadge priority={task.priority} />
        </div>
        <CardDescription>{task.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 p-4 pt-0">
        <Progress value={progress} />
        <div className="flex items-center justify-between gap-2">
          <Avatar className="size-7">
            <AvatarImage src={task.assignee.image} alt={task.assignee.name} />
            <AvatarFallback>{task.assignee.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="size-3.5" />
            {task.dueDate}
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{task.project}</span>
          <span>{completed}/{task.checklist.length}</span>
        </div>
      </CardContent>
    </Card>
  );
}

const taskKanbanColumns: TaskStatus[] = ["BACKLOG", "TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];

export function TaskKanban({ tasks = demoTasks }: { tasks?: Task[] }) {
  const grouped = useMemo(
    () => taskKanbanColumns.map((status) => ({ status, tasks: tasks.filter((task) => task.status === status) })),
    [tasks],
  );

  return (
    <div className="grid gap-4 overflow-x-auto pb-2 xl:grid-cols-5">
      {grouped.map((column) => (
        <section key={column.status} className="min-w-72 rounded-xl border border-white/10 bg-white/[0.025] p-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <TaskStatusBadge status={column.status} />
            <span className="text-xs text-muted-foreground">{column.tasks.length}</span>
          </div>
          <div className="flex flex-col gap-3">
            {column.tasks.map((task) => <TaskCard key={task.id} task={task} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

export function TaskList({ tasks = demoTasks }: { tasks?: Task[] }) {
  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <div key={task.id} className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="font-medium">{task.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{task.project} · {task.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TaskStatusBadge status={task.status} />
            <TaskPriorityBadge priority={task.priority} />
            <DateBadge>{task.dueDate}</DateBadge>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TaskTable({ tasks = demoTasks }: { tasks?: Task[] }) {
  return (
    <DataTable
      title="Tabela de tarefas"
      description="Busca, status, responsavel, prioridade e prazo."
      columns={["Tarefa", "Projeto", "Status", "Prioridade", "Responsavel", "Prazo"]}
      rows={tasks.map((task) => [
        <span key="title" className="font-medium">{task.title}</span>,
        task.project,
        <TaskStatusBadge key="status" status={task.status} />,
        <TaskPriorityBadge key="priority" priority={task.priority} />,
        task.assignee.name,
        task.dueDate,
      ])}
    />
  );
}

export function TaskFilters() {
  return (
    <FilterBar>
      <Select defaultValue="all">
        <SelectTrigger className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="mine">Minhas</SelectItem>
            <SelectItem value="urgent">Urgentes</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button size="sm" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
        <Plus data-icon="inline-start" />
        Nova tarefa
      </Button>
    </FilterBar>
  );
}

export function TaskForm() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Criar tarefa</CardTitle>
        <CardDescription>Campos validados com Zod na camada de actions.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Input placeholder="Titulo da tarefa" />
        <Textarea placeholder="Descricao" />
        <div className="grid gap-3 md:grid-cols-2">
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
          <Select defaultValue="TODO">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="BACKLOG">Backlog</SelectItem>
                <SelectItem value="TODO">A fazer</SelectItem>
                <SelectItem value="IN_PROGRESS">Em progresso</SelectItem>
                <SelectItem value="IN_REVIEW">Revisao</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
          <Plus data-icon="inline-start" />
          Salvar tarefa
        </Button>
      </CardContent>
    </Card>
  );
}

export function TaskChecklist({ task = demoTasks[0] }: { task?: Task }) {
  const [items, setItems] = useState(task.checklist);
  const complete = items.filter((item) => item.completed).length;

  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Checklist</CardTitle>
        <CardDescription>{complete}/{items.length} itens concluidos</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {items.map((item, index) => (
          <label key={item.title} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm">
            <Checkbox checked={item.completed} onCheckedChange={(checked) => setItems((current) => current.map((entry, itemIndex) => itemIndex === index ? { ...entry, completed: Boolean(checked) } : entry))} />
            <span className={item.completed ? "text-muted-foreground line-through" : ""}>{item.title}</span>
          </label>
        ))}
      </CardContent>
    </Card>
  );
}

export function TaskComments() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Comentarios</CardTitle>
        <CardDescription>Menções com @ geram notificacoes.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {[" @Vitor pode revisar o fluxo mobile?", "Checklist atualizado com o deploy."].map((content, index) => (
          <div key={content} className="flex gap-3">
            <Avatar className="size-8">
              <AvatarImage src={demoTasks[index].assignee.image} alt={demoTasks[index].assignee.name} />
              <AvatarFallback>{demoTasks[index].assignee.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm">
              <p>{content}</p>
              <p className="mt-1 text-xs text-muted-foreground">ha {index + 1}h</p>
            </div>
          </div>
        ))}
        <Textarea placeholder="Escreva um comentario..." />
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm"><Paperclip data-icon="inline-start" /> Anexar</Button>
          <Button size="sm"><MessageCircle data-icon="inline-start" /> Comentar</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function TasksPageContent() {
  return (
    <div className="grid gap-6">
      <TaskFilters />
      <Tabs defaultValue="kanban">
        <TabsList>
          <TabsTrigger value="kanban">Kanban</TabsTrigger>
          <TabsTrigger value="list">Lista</TabsTrigger>
          <TabsTrigger value="table">Tabela</TabsTrigger>
        </TabsList>
        <TabsContent value="kanban" className="mt-4"><TaskKanban /></TabsContent>
        <TabsContent value="list" className="mt-4"><TaskList /></TabsContent>
        <TabsContent value="table" className="mt-4"><TaskTable /></TabsContent>
      </Tabs>
    </div>
  );
}

export function TaskDetailPanel({ task = demoTasks[0] }: { task?: Task }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <Card className="border-white/10 bg-card/80">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <TaskStatusBadge status={task.status} />
            <TaskPriorityBadge priority={task.priority} />
          </div>
          <CardTitle className="text-2xl">{task.title}</CardTitle>
          <CardDescription>{task.description}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button variant="outline" size="sm" className="w-fit"><Copy data-icon="inline-start" /> Duplicar tarefa</Button>
          <TaskComments />
        </CardContent>
      </Card>
      <TaskChecklist task={task} />
    </div>
  );
}
