"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Lucide from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { demoNotifications, demoWorkspaces } from "@/lib/demo-data";
import { navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { UserProfile, Workspace } from "@/types";

type IconName = keyof typeof Lucide;
const iconMap = Lucide as unknown as Record<string, React.ComponentType<Lucide.LucideProps>>;

function IconByName({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name as IconName] ?? Lucide.Circle;
  return <Icon className={className} />;
}

export function AppShell({
  workspace,
  user,
  demoMode,
  children,
}: {
  workspace: Workspace;
  user: UserProfile;
  demoMode?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.12),transparent_28%),radial-gradient(circle_at_70%_0%,rgba(139,92,246,0.10),transparent_30%)]" />
      <AppSidebar workspace={workspace} user={user} demoMode={demoMode} />
      <div className="relative flex min-h-screen flex-col lg:pl-72">
        <AppHeader workspace={workspace} user={user} demoMode={demoMode} />
        <main className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

export function AppSidebar({ workspace, user, demoMode }: { workspace: Workspace; user: UserProfile; demoMode?: boolean }) {
  const pathname = usePathname();
  const base = `/app/${workspace.slug}`;

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 border-r border-white/10 bg-background/75 p-4 backdrop-blur-xl lg:flex lg:flex-col">
      <Link href="/" className="mb-5 flex items-center gap-3 px-2">
        <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 via-blue-400 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/20">
          <Lucide.Workflow className="size-5" />
        </div>
        <div>
          <p className="font-semibold leading-none">NexusDesk</p>
          <p className="mt-1 text-xs text-muted-foreground">Product OS</p>
        </div>
      </Link>
      <WorkspaceSwitcher workspace={workspace} />
      {demoMode ? (
        <Badge className="mt-3 w-fit rounded-md border-cyan-400/30 bg-cyan-400/10 text-cyan-100" variant="outline">Modo demonstração</Badge>
      ) : null}
      <nav className="mt-6 flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const href = item.href ? `${base}/${item.href}` : base;
          const active = pathname === href || (item.href && pathname.startsWith(href));
          return (
            <Link
              key={item.label}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-white/[0.05] hover:text-foreground",
                active && "bg-white/[0.07] text-foreground shadow-sm",
              )}
            >
              <IconByName name={item.icon} className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Separator className="my-4 bg-white/10" />
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <Avatar className="size-10">
          <AvatarImage src={user.image} alt={user.name} />
          <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
      </div>
    </aside>
  );
}

export function AppHeader({ workspace, user, demoMode }: { workspace: Workspace; user: UserProfile; demoMode?: boolean }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-background/70 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3">
        <MobileSidebar workspace={workspace} user={user} demoMode={demoMode} />
        <Breadcrumbs workspace={workspace} />
        <div className="ml-auto flex items-center gap-2">
          <CommandMenu workspace={workspace} />
          <Button size="sm" className="hidden bg-cyan-300 text-slate-950 hover:bg-cyan-200 sm:inline-flex">
            <Lucide.Plus data-icon="inline-start" />
            Criar
          </Button>
          <NotificationButton />
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}

export function MobileSidebar({ workspace, user, demoMode }: { workspace: Workspace; user: UserProfile; demoMode?: boolean }) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="icon" className="lg:hidden" />}>
        <Lucide.Menu />
      </SheetTrigger>
      <SheetContent side="left" className="w-80 border-white/10 bg-background p-0">
        <SheetTitle className="sr-only">Navegação</SheetTitle>
        <div className="h-full p-4">
          <AppSidebarInline workspace={workspace} user={user} demoMode={demoMode} />
        </div>
      </SheetContent>
    </Sheet>
  );
}

function AppSidebarInline({ workspace, user, demoMode }: { workspace: Workspace; user: UserProfile; demoMode?: boolean }) {
  const base = `/app/${workspace.slug}`;
  return (
    <div className="flex h-full flex-col">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 via-blue-400 to-violet-500 text-slate-950">
          <Lucide.Workflow className="size-5" />
        </div>
        <div>
          <p className="font-semibold">NexusDesk</p>
          <p className="text-xs text-muted-foreground">{workspace.name}</p>
        </div>
      </div>
      {demoMode ? <Badge className="mb-3 w-fit rounded-md border-cyan-400/30 bg-cyan-400/10 text-cyan-100" variant="outline">Modo demonstração</Badge> : null}
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href ? `${base}/${item.href}` : base} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/[0.05] hover:text-foreground">
            <IconByName name={item.icon} className="size-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <Avatar className="size-9">
          <AvatarImage src={user.image} alt={user.name} />
          <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
      </div>
    </div>
  );
}

export function WorkspaceSwitcher({ workspace }: { workspace: Workspace }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" className="h-auto w-full justify-between rounded-xl border-white/10 bg-white/[0.03] px-3 py-3" />}>
          <span className="flex min-w-0 items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-cyan-300/15 text-cyan-100">{workspace.name.slice(0, 1)}</span>
            <span className="min-w-0 text-left">
              <span className="block truncate text-sm font-medium">{workspace.name}</span>
              <span className="block truncate text-xs text-muted-foreground">{workspace.slug}</span>
            </span>
          </span>
          <Lucide.ChevronsUpDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
        {demoWorkspaces.map((item) => (
          <DropdownMenuItem key={item.id} render={<Link href={`/app/${item.slug}`} />}>
            {item.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/app/workspaces/new" />}>
          Criar workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Breadcrumbs({ workspace }: { workspace: Workspace }) {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean).slice(2);
  const labels = [workspace.name, ...parts.map((part) => part.replaceAll("-", " "))];

  return (
    <div className="hidden min-w-0 items-center gap-2 text-sm text-muted-foreground md:flex">
      {labels.map((label, index) => (
        <span key={`${label}-${index}`} className="flex min-w-0 items-center gap-2">
          {index > 0 ? <Lucide.ChevronRight className="size-4 shrink-0" /> : null}
          <span className={cn("truncate capitalize", index === labels.length - 1 && "text-foreground")}>{label}</span>
        </span>
      ))}
    </div>
  );
}

export function CommandMenu({ workspace }: { workspace: Workspace }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if ((event.key === "k" && (event.metaKey || event.ctrlKey))) {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const actions = useMemo(
    () => [
      ["Criar tarefa", "CheckCircle2", `/app/${workspace.slug}/tasks`],
      ["Criar projeto", "FolderKanban", `/app/${workspace.slug}/projects`],
      ["Criar documento", "FileText", `/app/${workspace.slug}/documents`],
      ["Criar ticket", "LifeBuoy", `/app/${workspace.slug}/tickets`],
      ["Trocar workspace", "ChevronsUpDown", "/app/workspaces"],
      ["Abrir configurações", "Settings", `/app/${workspace.slug}/settings`],
      ["Abrir assistente de IA", "Sparkles", `/app/${workspace.slug}/ai`],
    ],
    [workspace.slug],
  );

  return (
    <>
      <Button variant="outline" className="hidden min-w-56 justify-start gap-2 border-white/10 bg-white/[0.04] text-muted-foreground md:flex" onClick={() => setOpen(true)}>
        <Lucide.Search data-icon="inline-start" />
        Buscar ou criar...
        <kbd className="ml-auto rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 text-[11px]">⌘K</kbd>
      </Button>
      <Button variant="outline" size="icon" className="md:hidden" onClick={() => setOpen(true)}>
        <Lucide.Search />
      </Button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={() => setOpen(false)}>
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19] shadow-2xl shadow-cyan-950/40" onMouseDown={(event) => event.stopPropagation()}>
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Lucide.Search className="size-4 text-muted-foreground" />
              <input autoFocus className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" placeholder="Busque tarefas, documentos, tickets, clientes ou ações..." />
              <kbd className="rounded border border-white/10 bg-white/[0.06] px-2 py-1 text-xs text-muted-foreground">Esc</kbd>
            </div>
            <div className="grid gap-2 p-2">
              <p className="px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Ações rápidas</p>
              {actions.map(([label, icon, href]) => (
                <button
                  key={label}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition hover:bg-white/[0.06]"
                  onClick={() => {
                    setOpen(false);
                    toast.success(`${label} aberto`);
                    window.location.href = href;
                  }}
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-100">
                    <IconByName name={icon} className="size-4" />
                  </span>
                  {label}
                  <Lucide.ArrowRight className="ml-auto size-4 text-muted-foreground" />
                </button>
              ))}
              <div className="my-1 h-px bg-white/10" />
              <p className="px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Buscar</p>
              {["Criar dashboard", "Erro no login", "Roadmap do produto", "NovaLabs"].map((item) => (
                <button key={item} className="flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition hover:bg-white/[0.06]" onClick={() => toast.info(`Resultado selecionado: ${item}`)}>
                  <Lucide.Search className="size-4 text-muted-foreground" />
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function NotificationButton() {
  const unread = demoNotifications.filter((item) => !item.read).length;
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" className="relative border-white/10 bg-white/[0.04]" />}>
          <Lucide.Bell />
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-cyan-300 text-[11px] font-semibold text-slate-950">{unread}</span>
      </TooltipTrigger>
      <TooltipContent>Notificações recentes</TooltipContent>
    </Tooltip>
  );
}

export function UserMenu({ user }: { user: UserProfile }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="rounded-full" />}>
          <Avatar className="size-8">
            <AvatarImage src={user.image} alt={user.name} />
            <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
          <span className="block">{user.name}</span>
          <span className="block text-xs font-normal text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/app/agencia-nexus/settings" />}>Preferências</DropdownMenuItem>
        <DropdownMenuItem onClick={() => document.documentElement.classList.toggle("dark")}>Alternar tema</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/login" />}>Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
        {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
    </div>
  );
}
