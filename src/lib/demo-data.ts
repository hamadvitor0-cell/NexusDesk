import type { Activity, Client, DocumentItem, FileItem, NotificationItem, Project, Task, Ticket, UserProfile, Workspace } from "@/types";

export const demoUser: UserProfile = {
  id: "user-vitor",
  name: "Vitor Hamad",
  email: "vitor@example.com",
  image: "https://api.dicebear.com/9.x/initials/svg?seed=Vitor%20Hamad",
  role: "OWNER",
};

export const demoMembers: UserProfile[] = [
  demoUser,
  { id: "user-ana", name: "Ana Costa", email: "ana@nexusdesk.app", role: "ADMIN", image: "https://api.dicebear.com/9.x/initials/svg?seed=Ana%20Costa" },
  { id: "user-leo", name: "Leo Martins", email: "leo@nexusdesk.app", role: "MEMBER", image: "https://api.dicebear.com/9.x/initials/svg?seed=Leo%20Martins" },
  { id: "user-bia", name: "Bia Rocha", email: "bia@nexusdesk.app", role: "VIEWER", image: "https://api.dicebear.com/9.x/initials/svg?seed=Bia%20Rocha" },
];

export const demoWorkspace: Workspace = {
  id: "workspace-agencia-nexus",
  name: "Agência Nexus",
  slug: "agencia-nexus",
  description: "Operação integrada para projetos, suporte, clientes, documentos e automações.",
  ownerId: demoUser.id,
};

export const demoWorkspaces: Workspace[] = [
  demoWorkspace,
  { id: "workspace-demo", name: "Demo Workspace", slug: "demo-workspace", description: "Workspace fictício para modo demonstração.", ownerId: demoUser.id },
];

export const demoProjects: Project[] = [
  { id: "project-redesign", name: "Redesign do site", description: "Nova presença digital para um cliente B2B.", status: "ACTIVE", color: "#38BDF8", icon: "Sparkles", progress: 72, tasks: 18 },
  { id: "project-platform", name: "Plataforma interna", description: "Dashboard operacional para área de suporte.", status: "ACTIVE", color: "#8B5CF6", icon: "Boxes", progress: 48, tasks: 31 },
  { id: "project-launch", name: "Campanha de lançamento", description: "Sequência de criativos, landing e automações.", status: "PAUSED", color: "#22D3EE", icon: "Megaphone", progress: 29, tasks: 12 },
];

export const demoTasks: Task[] = [
  { id: "task-1", title: "Criar landing page", description: "Hero, pricing, FAQ e CTA final.", status: "IN_PROGRESS", priority: "HIGH", project: "Redesign do site", assignee: demoMembers[0], dueDate: "Hoje", checklist: [{ title: "Wireframe", completed: true }, { title: "UI final", completed: true }, { title: "Responsivo", completed: false }] },
  { id: "task-2", title: "Configurar autenticação", description: "Cadastro, login, sessão e proteção de rotas.", status: "TODO", priority: "URGENT", project: "Plataforma interna", assignee: demoMembers[1], dueDate: "Amanhã", checklist: [{ title: "Provider", completed: true }, { title: "Credenciais", completed: false }] },
  { id: "task-3", title: "Criar dashboard", description: "Métricas, gráficos e atalhos operacionais.", status: "IN_REVIEW", priority: "HIGH", project: "Plataforma interna", assignee: demoMembers[2], dueDate: "26 mai", checklist: [{ title: "Cards", completed: true }, { title: "Charts", completed: true }, { title: "QA", completed: false }] },
  { id: "task-4", title: "Implementar Kanban", description: "Colunas por status com cards, prioridade e responsável.", status: "BACKLOG", priority: "MEDIUM", project: "Redesign do site", assignee: demoMembers[0], dueDate: "28 mai", checklist: [{ title: "Colunas", completed: false }] },
  { id: "task-5", title: "Revisar responsividade", description: "Mobile, tablet e desktop.", status: "DONE", priority: "LOW", project: "Campanha de lançamento", assignee: demoMembers[3], dueDate: "Ontem", checklist: [{ title: "Mobile", completed: true }, { title: "Tablet", completed: true }] },
  { id: "task-6", title: "Criar documentação inicial", description: "Guia interno para onboarding e suporte.", status: "TODO", priority: "MEDIUM", project: "Plataforma interna", assignee: demoMembers[1], dueDate: "30 mai", checklist: [{ title: "Sumário", completed: true }, { title: "Conteúdo", completed: false }] },
  { id: "task-7", title: "Configurar deploy na Vercel", description: "Projeto, env vars, build e domínio.", status: "IN_PROGRESS", priority: "HIGH", project: "Campanha de lançamento", assignee: demoMembers[0], dueDate: "31 mai", checklist: [{ title: "Repo", completed: true }, { title: "Deploy", completed: false }] },
];

export const demoDocuments: DocumentItem[] = [
  { id: "doc-onboarding", title: "Guia de onboarding", excerpt: "Como novos membros entram no workspace, encontram contexto e assumem primeiras tarefas.", icon: "BookOpen", isPinned: true, updatedAt: "Atualizado há 12 min", author: demoUser },
  { id: "doc-roadmap", title: "Roadmap do produto", excerpt: "Prioridades do trimestre: IA, automações, billing e relatórios.", icon: "Map", isPinned: true, updatedAt: "Atualizado ontem", author: demoMembers[1] },
  { id: "doc-support", title: "Processo de suporte", excerpt: "Triagem, SLA, respostas padrão e regras para tickets urgentes.", icon: "Headphones", isPinned: false, updatedAt: "Atualizado há 2 dias", author: demoMembers[2] },
  { id: "doc-practices", title: "Guia de boas práticas", excerpt: "Padrões de escrita, design review e checklist antes de publicar.", icon: "ShieldCheck", isPinned: false, updatedAt: "Atualizado há 4 dias", author: demoUser },
];

export const demoClients: Client[] = [
  { id: "client-novalabs", name: "NovaLabs", companyName: "NovaLabs", email: "contato@novalabs.com", phone: "+55 11 94000-1010", notes: "Startup B2B em fase de lançamento.", healthScore: 92 },
  { id: "client-pixelforge", name: "PixelForge", companyName: "PixelForge", email: "ops@pixelforge.com", phone: "+55 11 94000-2020", notes: "Agência parceira com demandas recorrentes.", healthScore: 84 },
  { id: "client-corestudio", name: "CoreStudio", companyName: "CoreStudio", email: "suporte@corestudio.com", phone: "+55 11 94000-3030", notes: "Cliente com alto volume de tickets.", healthScore: 76 },
  { id: "client-arcstudio", name: "ArcStudio", companyName: "ArcStudio", email: "hello@arcstudio.com", phone: "+55 11 94000-4040", notes: "Projeto de branding e produto.", healthScore: 88 },
];

export const demoTickets: Ticket[] = [
  { id: "ticket-login", title: "Erro no login", description: "Cliente relata loop ao entrar com Google.", status: "OPEN", priority: "URGENT", client: demoClients[0], assignee: demoMembers[1], updatedAt: "há 8 min" },
  { id: "ticket-billing", title: "Dúvida sobre cobrança", description: "Solicitação de segunda via e explicação do plano.", status: "IN_PROGRESS", priority: "MEDIUM", client: demoClients[1], assignee: demoMembers[2], updatedAt: "há 35 min" },
  { id: "ticket-feature", title: "Solicitação de nova feature", description: "Cliente quer exportação em CSV dos relatórios.", status: "WAITING_CUSTOMER", priority: "HIGH", client: demoClients[2], assignee: demoMembers[0], updatedAt: "ontem" },
  { id: "ticket-file", title: "Problema ao anexar arquivo", description: "Upload falha em arquivos acima de 10MB.", status: "RESOLVED", priority: "LOW", client: demoClients[3], assignee: demoMembers[1], updatedAt: "2 dias" },
];

export const demoActivities: Activity[] = [
  { id: "act-1", action: "Vitor criou a tarefa Criar landing page", entityType: "TASK", user: demoUser, createdAt: "há 9 min" },
  { id: "act-2", action: "Ana atualizou o ticket Erro no login", entityType: "TICKET", user: demoMembers[1], createdAt: "há 22 min" },
  { id: "act-3", action: "Leo criou o documento Processo de suporte", entityType: "DOCUMENT", user: demoMembers[2], createdAt: "há 1 h" },
  { id: "act-4", action: "Vitor adicionou o cliente NovaLabs", entityType: "CLIENT", user: demoUser, createdAt: "ontem" },
  { id: "act-5", action: "Bia marcou Revisar responsividade como concluída", entityType: "TASK", user: demoMembers[3], createdAt: "ontem" },
];

export const demoNotifications: NotificationItem[] = [
  { id: "not-1", title: "Você foi atribuído a uma tarefa", message: "Configurar deploy na Vercel está no seu painel.", type: "TASK_ASSIGNED", read: false, createdAt: "há 3 min" },
  { id: "not-2", title: "Novo ticket urgente", message: "Erro no login precisa de resposta inicial.", type: "TICKET_ASSIGNED", read: false, createdAt: "há 8 min" },
  { id: "not-3", title: "Documento atualizado", message: "Roadmap do produto recebeu novas prioridades.", type: "SYSTEM", read: true, createdAt: "ontem" },
  { id: "not-4", title: "Novo comentário mencionando você", message: "@Vitor pode revisar o ticket de upload?", type: "COMMENT_MENTION", read: false, createdAt: "2 dias" },
];

export const demoFiles: FileItem[] = [
  { id: "file-1", fileName: "briefing-redesign.pdf", fileType: "PDF", fileSize: "2.4 MB", relatedType: "Projeto", relatedItem: "Redesign do site", uploadedBy: demoUser, createdAt: "hoje" },
  { id: "file-2", fileName: "prints-login.zip", fileType: "ZIP", fileSize: "8.1 MB", relatedType: "Ticket", relatedItem: "Erro no login", uploadedBy: demoMembers[1], createdAt: "hoje" },
  { id: "file-3", fileName: "roadmap-q2.png", fileType: "Imagem", fileSize: "940 KB", relatedType: "Documento", relatedItem: "Roadmap do produto", uploadedBy: demoMembers[2], createdAt: "ontem" },
];

export const chartData = {
  tasksByStatus: [
    { name: "Backlog", value: 6 },
    { name: "A fazer", value: 10 },
    { name: "Progresso", value: 8 },
    { name: "Revisão", value: 4 },
    { name: "Concluído", value: 13 },
  ],
  ticketsByPriority: [
    { name: "Baixa", value: 4 },
    { name: "Média", value: 8 },
    { name: "Alta", value: 5 },
    { name: "Urgente", value: 2 },
  ],
  activityByDay: [
    { name: "Seg", value: 12 },
    { name: "Ter", value: 18 },
    { name: "Qua", value: 15 },
    { name: "Qui", value: 22 },
    { name: "Sex", value: 19 },
  ],
};

export function getWorkspaceBySlug(slug: string) {
  return demoWorkspaces.find((workspace) => workspace.slug === slug) ?? demoWorkspace;
}
