import type { ProjectStatus, TaskPriority, TaskStatus, TicketPriority, TicketStatus, WorkspaceRole } from "@/types";

export const appConfig = {
  name: "NexusDesk",
  slogan: "O sistema operacional moderno para times produtivos.",
  description: "Gerencie tarefas, documentos, tickets, clientes e automações em um único workspace inteligente.",
  publicUrl: "https://nexusdesk-app.vercel.app",
};

export const workspaceRoles: Record<WorkspaceRole, string> = {
  OWNER: "Owner",
  ADMIN: "Admin",
  MEMBER: "Member",
  VIEWER: "Viewer",
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  ACTIVE: "Ativo",
  PAUSED: "Pausado",
  COMPLETED: "Concluído",
  ARCHIVED: "Arquivado",
};

export const taskStatusLabels: Record<TaskStatus, string> = {
  BACKLOG: "Backlog",
  TODO: "A fazer",
  IN_PROGRESS: "Em progresso",
  IN_REVIEW: "Revisão",
  DONE: "Concluído",
  CANCELED: "Cancelado",
};

export const ticketStatusLabels: Record<TicketStatus, string> = {
  OPEN: "Aberto",
  IN_PROGRESS: "Em progresso",
  WAITING_CUSTOMER: "Aguardando cliente",
  RESOLVED: "Resolvido",
  CLOSED: "Fechado",
};

export const priorityLabels: Record<TaskPriority | TicketPriority, string> = {
  LOW: "Baixa",
  MEDIUM: "Média",
  HIGH: "Alta",
  URGENT: "Urgente",
};

export const pricingPlans = [
  {
    name: "Free",
    price: "R$0",
    description: "Para experimentar o sistema em um workspace pequeno.",
    features: ["1 workspace", "3 membros", "2 projetos", "50 tarefas", "10 tickets"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "R$39",
    description: "Para freelancers, agências e times que operam todos os dias.",
    features: ["5 workspaces", "10 membros por workspace", "Projetos ilimitados", "IA básica", "Upload de arquivos"],
    highlighted: true,
  },
  {
    name: "Business",
    price: "R$99",
    description: "Para times que precisam de escala, automações e suporte prioritário.",
    features: ["Workspaces ilimitados", "Membros ilimitados", "IA avançada", "Automações", "Relatórios"],
    highlighted: false,
  },
];

export const navItems = [
  { label: "Dashboard", href: "", icon: "LayoutDashboard" },
  { label: "Projetos", href: "projects", icon: "FolderKanban" },
  { label: "Tarefas", href: "tasks", icon: "CheckCircle2" },
  { label: "Documentos", href: "documents", icon: "FileText" },
  { label: "Tickets", href: "tickets", icon: "LifeBuoy" },
  { label: "Clientes", href: "clients", icon: "Building2" },
  { label: "Arquivos", href: "files", icon: "Paperclip" },
  { label: "IA", href: "ai", icon: "Sparkles" },
  { label: "Atividades", href: "activity", icon: "History" },
  { label: "Notificações", href: "notifications", icon: "Bell" },
  { label: "Configurações", href: "settings", icon: "Settings" },
];
