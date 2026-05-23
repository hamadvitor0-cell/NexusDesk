"use client";

import Link from "next/link";
import type React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bell, Bot, Building2, CheckCircle2, Clock3, FileText, FolderKanban, History, LifeBuoy, LockKeyhole, Search, ShieldCheck, Sparkles, UploadCloud, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PricingCard } from "@/components/billing/billing-components";
import { pricingPlans } from "@/lib/constants";

const features = [
  ["Projetos e tarefas", "Planeje entregas, acompanhe progresso e organize prioridades.", FolderKanban],
  ["Documentos internos", "Processos, decisões e conhecimento em um editor limpo.", FileText],
  ["Tickets de suporte", "Fila de atendimento com status, SLA visual e responsáveis.", LifeBuoy],
  ["Clientes e CRM simples", "Histórico, contatos e contexto de cada cliente.", Building2],
  ["Notificações", "Atribuições, menções e prazos em um único centro.", Bell],
  ["IA assistiva", "Transforme ideias em tarefas, resuma tickets e gere respostas.", Bot],
  ["Histórico de atividades", "Audit log para entender tudo que mudou.", History],
  ["Automações", "Regras para criar atividades e notificar responsáveis.", Workflow],
  ["Upload de arquivos", "Anexos preparados para tarefas, tickets e documentos.", UploadCloud],
  ["Busca global", "Command menu rápido para encontrar e criar qualquer item.", Search],
] as const;

const painPoints = [
  "Tarefas espalhadas",
  "Documentos perdidos",
  "Clientes sem histórico",
  "Tickets esquecidos",
  "Times sem visibilidade",
  "Excesso de ferramentas",
  "Prioridades difíceis de acompanhar",
];

const kanbanColumns = [
  {
    title: "Backlog",
    accent: "bg-slate-300",
    tasks: [
      { title: "Mapear fluxo de onboarding", meta: "Produto", progress: 28 },
      { title: "Priorizar integrações do trimestre", meta: "Estratégia", progress: 36 },
    ],
  },
  {
    title: "Em progresso",
    accent: "bg-cyan-300",
    tasks: [
      { title: "Redesenhar painel do cliente", meta: "Design", progress: 64 },
      { title: "Criar automação para ticket urgente", meta: "Suporte", progress: 48 },
    ],
  },
  {
    title: "Revisão",
    accent: "bg-violet-300",
    tasks: [
      { title: "Validar permissões por cargo", meta: "Segurança", progress: 82 },
      { title: "Revisar copy da base de conhecimento", meta: "Docs", progress: 72 },
    ],
  },
  {
    title: "Concluído",
    accent: "bg-emerald-300",
    tasks: [
      { title: "Publicar checklist de release", meta: "Operações", progress: 100 },
      { title: "Padronizar respostas de suporte", meta: "CX", progress: 100 },
    ],
  },
];

const tickets = [
  { title: "Cliente não recebe convite", client: "NovaLabs", priority: "Urgente", status: "Aberto" },
  { title: "Dúvida sobre cobrança Pro", client: "PixelForge", priority: "Média", status: "Em atendimento" },
  { title: "Solicitar exportação de relatórios", client: "CoreSoft", priority: "Alta", status: "Aguardando cliente" },
];

function FadeIn({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#050505] text-slate-50">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,0.16),transparent_24%),radial-gradient(circle_at_80%_10%,rgba(139,92,246,0.14),transparent_24%),linear-gradient(180deg,#050505_0%,#080A0F_45%,#0B0F19_100%)]" />
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 via-blue-400 to-violet-500 text-slate-950 shadow-lg shadow-cyan-400/20">
            <Workflow className="size-5" />
          </div>
          <span className="font-semibold tracking-tight">NexusDesk</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
          <Link href="#produto" className="transition hover:text-white">Produto</Link>
          <Link href="/pricing" className="transition hover:text-white">Preços</Link>
          <Link href="/demo" className="transition hover:text-white">Demo</Link>
          <Link href="/login" className="transition hover:text-white">Login</Link>
        </nav>
        <Button render={<Link href="/register" />} className="bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/15 hover:bg-cyan-200 focus-visible:ring-cyan-200/40">
          Começar grátis
        </Button>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-5 pb-14 pt-6 lg:grid-cols-[0.88fr_1.12fr]">
          <FadeIn>
            <div className="max-w-2xl">
              <h1 className="text-balance text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl">
                O sistema operacional moderno para equipes que querem executar melhor.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg md:leading-8">
                Centralize tarefas, documentos, tickets, clientes e automações em um único workspace rápido, bonito e inteligente.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button render={<Link href="/register" />} size="lg" className="h-11 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/15 hover:bg-cyan-200 focus-visible:ring-cyan-200/40">
                  Começar grátis <ArrowRight data-icon="inline-end" />
                </Button>
                <Button render={<Link href="/api/demo" />} size="lg" variant="outline" className="h-11 border-white/10 bg-white/[0.04] text-white hover:border-cyan-300/30 hover:bg-white/[0.08] focus-visible:ring-cyan-200/30">
                  Ver demonstração
                </Button>
              </div>
            </div>
          </FadeIn>
          <FadeIn className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-cyan-300/10 blur-3xl" />
            <DashboardMockup />
          </FadeIn>
        </section>

        <section className="border-y border-white/10 bg-white/[0.025]">
          <div className="mx-auto max-w-7xl px-5 py-8">
            <p className="mb-5 text-center text-sm text-slate-400">Usado por equipes modernas</p>
            <div className="grid grid-cols-2 gap-3 text-center text-sm font-medium text-slate-300 md:grid-cols-5">
              {["NovaLabs", "ArcStudio", "Flowbit", "CoreSoft", "PixelForge"].map((logo) => (
                <div key={logo} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">{logo}</div>
              ))}
            </div>
          </div>
        </section>

        <LandingSection title="Quando o trabalho se espalha, a execução fica lenta." description="O NexusDesk foi desenhado para tirar ruído operacional do caminho e devolver clareza ao time.">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {painPoints.map((point) => (
              <div key={point} className="rounded-xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-300">
                <span className="mb-3 flex size-8 items-center justify-center rounded-lg bg-rose-400/10 text-rose-200">!</span>
                {point}
              </div>
            ))}
          </div>
        </LandingSection>

        <LandingSection id="produto" title="Tudo que um workspace pequeno precisa para operar sério." description="Projetos, suporte, documentos, clientes, arquivos, atividades e IA com a mesma linguagem visual.">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {features.map(([title, description, Icon]) => (
              <Card key={title} className="border-white/10 bg-white/[0.035]">
                <CardContent className="p-4">
                  <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-100">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </LandingSection>

        <LandingSection title="Kanban visual, documentos focados e tickets com contexto." description="A interface combina operação de produto, suporte e conhecimento sem trocar de ferramenta.">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <KanbanMockup />
            <div className="grid gap-5">
              <NotionMockup />
              <TicketsMockup />
            </div>
          </div>
        </LandingSection>

        <LandingSection title="Transforme ideias em tarefas, resuma tickets, gere respostas e organize documentos com ajuda da IA." description="Neste MVP, a IA usa respostas demonstrativas. A arquitetura já está separada para conectar OpenAI, Gemini ou OpenRouter.">
          <div className="grid gap-4 md:grid-cols-3">
            {["Transformar texto em tarefas", "Sugerir prioridade de ticket", "Gerar briefing de projeto"].map((item) => (
              <div key={item} className="rounded-xl border border-cyan-300/15 bg-cyan-300/[0.055] p-5">
                <Sparkles className="mb-5 size-5 text-cyan-200" />
                <p className="font-medium">{item}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">Ações rápidas para reduzir trabalho repetitivo sem perder controle.</p>
              </div>
            ))}
          </div>
        </LandingSection>

        <LandingSection title="Segurança e organização para multi-tenant desde o início." description="Workspaces isolados, membros, roles, histórico e permissões fazem parte da base do produto.">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["Workspaces isolados", LockKeyhole],
              ["Permissões por cargo", ShieldCheck],
              ["Histórico de atividades", History],
              ["Controle de membros", Building2],
            ].map(([title, Icon]) => (
              <div key={title as string} className="rounded-xl border border-white/10 bg-white/[0.035] p-5">
                <Icon className="mb-5 size-5 text-cyan-200" />
                <p className="font-medium">{title as string}</p>
              </div>
            ))}
          </div>
        </LandingSection>

        <LandingSection title="Planos simples para começar hoje e evoluir depois." description="Billing visual completo, pronto para receber Stripe ou Mercado Pago.">
          <div className="grid gap-4 lg:grid-cols-3">
            {pricingPlans.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
          </div>
        </LandingSection>

        <LandingSection id="features" title="Perguntas frequentes" description="O essencial para apresentar o projeto em portfólio ou evoluir para produto real.">
          <div className="grid gap-3 md:grid-cols-2">
            {[
              ["O modo demo precisa de conta?", "Não. Ele cria uma sessão demonstrativa por cookie e abre dados fictícios."],
              ["O banco está modelado?", "Sim. O schema Prisma cobre usuários, workspaces, membros, entidades de trabalho, billing e automações."],
              ["A IA já chama um provedor real?", "Não. A UI e o serviço estão preparados, mas a resposta é mockada."],
              ["Upload e pagamento estão ativos?", "As telas e contratos existem; as chaves reais devem ser configuradas depois."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-xl border border-white/10 bg-white/[0.035] p-5">
                <p className="font-medium">{q}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{a}</p>
              </div>
            ))}
          </div>
        </LandingSection>

        <section className="mx-auto max-w-7xl px-5 py-20">
          <div className="rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/[0.13] via-blue-400/[0.08] to-violet-500/[0.10] p-8 text-center shadow-2xl shadow-cyan-950/20 md:p-12">
            <h2 className="text-3xl font-semibold md:text-5xl">Comece a organizar seu time hoje.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">Gerencie tarefas, documentos, tickets, clientes e automações em um único workspace inteligente.</p>
            <div className="mt-8 flex justify-center gap-3">
              <Button render={<Link href="/register" />} className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">Começar grátis</Button>
              <Button render={<Link href="/api/demo" />} variant="outline" className="border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]">Entrar no modo demo</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 text-sm text-slate-400 md:grid-cols-[1fr_auto]">
          <p>NexusDesk · O sistema operacional moderno para times produtivos.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="#produto" className="hover:text-white">Produto</Link>
            <Link href="#features" className="hover:text-white">Recursos</Link>
            <Link href="/pricing" className="hover:text-white">Preços</Link>
            <Link href="/login" className="hover:text-white">Login</Link>
            <span>Termos</span>
            <span>Privacidade</span>
            <Link href="https://github.com/hamadvitor0-cell/NexusDesk" className="hover:text-white">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LandingSection({ id, title, description, children }: { id?: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-5 py-20">
      <FadeIn>
        <div className="mb-9 max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-slate-400">{description}</p>
        </div>
        {children}
      </FadeIn>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#0B0F19]/90 p-3 shadow-2xl shadow-cyan-950/40">
      <div className="grid min-h-[500px] gap-3 rounded-xl border border-white/10 bg-[#080A0F] p-3 lg:grid-cols-[170px_1fr]">
        <div className="hidden rounded-lg border border-white/10 bg-white/[0.03] p-3 lg:block">
          <p className="mb-4 text-sm font-semibold">NexusDesk</p>
          {["Dashboard", "Projetos", "Tarefas", "Documentos", "Tickets", "Clientes", "IA"].map((item, index) => (
            <div key={item} className={`mb-2 rounded-lg px-3 py-2 text-xs ${index === 0 ? "bg-cyan-300/10 text-cyan-100" : "text-slate-400"}`}>{item}</div>
          ))}
        </div>
        <div className="grid gap-3">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <span className="text-sm text-slate-300">Buscar ou criar...</span>
            <Badge variant="outline" className="border-cyan-300/20 bg-cyan-300/10 text-cyan-100">Modo demonstração</Badge>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {["Projetos", "Tarefas abertas", "Tickets"].map((item, index) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">{item}</p>
                <p className="mt-2 text-2xl font-semibold">{[3, 19, 7][index]}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr_0.7fr]">
            <KanbanMockup compact />
            <TicketsMockup compact />
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanMockup({ compact }: { compact?: boolean }) {
  const columns = compact ? kanbanColumns.slice(0, 2) : kanbanColumns;
  return (
    <div className="rounded-xl border border-white/10 bg-[#0B0F19]/80 p-4 shadow-xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">Kanban</h3>
        {!compact ? <Badge variant="outline" className="border-white/10 text-slate-300">Tarefas</Badge> : null}
      </div>
      <div className={`grid gap-3 ${compact ? "grid-cols-2" : "md:grid-cols-4"}`}>
        {columns.map((column) => (
          <div key={column.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <p className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-300"><span className={`size-2 rounded-full ${column.accent}`} />{column.title}</p>
            {column.tasks.map((task) => (
              <div key={task.title} className="mb-2 rounded-lg border border-white/10 bg-[#10131C] p-3 transition hover:-translate-y-0.5 hover:border-cyan-300/25">
                <p className="text-xs font-medium">{task.title}</p>
                <p className="mt-1 text-[11px] text-slate-500">{task.meta}</p>
                <div className="mt-3 h-1.5 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-cyan-300" style={{ width: `${task.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function NotionMockup() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-5 shadow-xl shadow-black/15">
      <div className="mb-4 flex items-center gap-3">
        <FileText className="size-5 text-cyan-200" />
        <h3 className="font-semibold">Roadmap do produto</h3>
      </div>
      <div className="grid gap-3 text-sm text-slate-400">
        <p className="text-slate-200">Prioridades do trimestre</p>
        <p>IA assistiva, automações, billing e relatórios operacionais.</p>
        <div className="rounded-lg border border-white/10 bg-[#10131C] p-3">
          <div className="mb-2 flex items-center gap-2 text-slate-200"><CheckCircle2 className="size-4 text-emerald-200" />Checklist de release</div>
          <p className="text-xs leading-5">Permissões, QA mobile, plano de rollout e comunicação com clientes.</p>
        </div>
      </div>
    </div>
  );
}

function TicketsMockup({ compact }: { compact?: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-5 shadow-xl shadow-black/15">
      <div className="mb-4 flex items-center gap-3">
        <LifeBuoy className="size-5 text-cyan-200" />
        <h3 className="font-semibold">Tickets</h3>
      </div>
      <div className="grid gap-2">
        {tickets.slice(0, compact ? 2 : 3).map((ticket, index) => (
          <div key={ticket.title} className="rounded-lg border border-white/10 bg-[#10131C] p-3 text-sm transition hover:border-cyan-300/25">
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{ticket.title}</span>
              <Badge variant="outline" className={index === 0 ? "border-rose-400/30 bg-rose-400/10 text-rose-200" : "border-cyan-400/25 bg-cyan-400/10 text-cyan-100"}>{ticket.priority}</Badge>
            </div>
            <p className="mt-1 flex items-center gap-2 text-xs text-slate-500"><Clock3 className="size-3" />{ticket.client} · {ticket.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
