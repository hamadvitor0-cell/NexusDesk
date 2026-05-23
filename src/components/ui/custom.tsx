import Link from "next/link";
import type React from "react";
import { Search, SlidersHorizontal, Trash2, UsersRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import type { TaskPriority, TaskStatus, TicketPriority, TicketStatus, UserProfile } from "@/types";

const statusClasses: Record<string, string> = {
  ACTIVE: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200",
  PAUSED: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  COMPLETED: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  ARCHIVED: "border-slate-400/20 bg-slate-400/10 text-slate-300",
  BACKLOG: "border-slate-400/20 bg-slate-400/10 text-slate-300",
  TODO: "border-blue-400/25 bg-blue-400/10 text-blue-200",
  IN_PROGRESS: "border-violet-400/25 bg-violet-400/10 text-violet-200",
  IN_REVIEW: "border-fuchsia-400/25 bg-fuchsia-400/10 text-fuchsia-200",
  DONE: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  CANCELED: "border-rose-400/25 bg-rose-400/10 text-rose-200",
  OPEN: "border-blue-400/25 bg-blue-400/10 text-blue-200",
  WAITING_CUSTOMER: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  RESOLVED: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  CLOSED: "border-slate-400/20 bg-slate-400/10 text-slate-300",
};

const priorityClasses: Record<string, string> = {
  LOW: "border-slate-400/20 bg-slate-400/10 text-slate-300",
  MEDIUM: "border-sky-400/25 bg-sky-400/10 text-sky-200",
  HIGH: "border-violet-400/25 bg-violet-400/10 text-violet-200",
  URGENT: "border-rose-400/30 bg-rose-400/10 text-rose-200",
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  return <Badge variant="outline" className={cn("rounded-md", statusClasses[status])}>{label ?? status}</Badge>;
}

export function PriorityBadge({ priority, label }: { priority: TaskPriority | TicketPriority; label?: string }) {
  return <Badge variant="outline" className={cn("rounded-md", priorityClasses[priority])}>{label ?? priority}</Badge>;
}

export function DateBadge({ children }: { children: React.ReactNode }) {
  return <Badge variant="secondary" className="rounded-md bg-white/[0.04] text-muted-foreground">{children}</Badge>;
}

export function SearchInput({ placeholder = "Buscar..." }: { placeholder?: string }) {
  return (
    <div className="relative w-full min-w-0">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input className="h-10 rounded-lg border-white/10 bg-white/[0.04] pl-9 text-sm" placeholder={placeholder} />
    </div>
  );
}

export function FilterBar({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 md:flex-row md:items-center">
      <SearchInput placeholder="Buscar por nome, status, cliente ou responsavel..." />
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <SlidersHorizontal data-icon="inline-start" />
          Filtros
        </Button>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <Card className="border-dashed border-white/10 bg-white/[0.02]">
      <CardContent className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-200">
          <UsersRound className="size-5" />
        </div>
        <div className="max-w-md">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        {action}
      </CardContent>
    </Card>
  );
}

export function ConfirmDialog({
  title = "Confirmar acao",
  description = "Essa acao nao pode ser desfeita.",
  children,
}: {
  title?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          children ? (
            children as React.ReactElement
          ) : (
          <Button variant="destructive" size="sm">
            <Trash2 data-icon="inline-start" />
            Excluir
          </Button>
          )
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction>Confirmar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function AvatarGroup({ users }: { users: UserProfile[] }) {
  return (
    <div className="flex -space-x-2">
      {users.slice(0, 4).map((user) => (
        <Avatar key={user.id} className="size-8 border-2 border-background">
          <AvatarImage src={user.image} alt={user.name} />
          <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}

export function DataTable({
  title,
  description,
  columns,
  rows,
}: {
  title: string;
  description?: string;
  columns: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <Card className="overflow-hidden border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <tr>
              {columns.map((column) => (
                <th key={column} className="border-b border-white/10 px-3 py-3 font-medium">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-white/[0.06] last:border-0">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-3 py-4 align-middle">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

export function LoadingSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="h-32 rounded-xl border border-white/10 bg-white/[0.03]" />
      ))}
    </div>
  );
}

export function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="text-cyan-200 hover:text-cyan-100" href={href}>{children}</Link>;
}

export type BadgeStatus = TaskStatus | TicketStatus | string;
