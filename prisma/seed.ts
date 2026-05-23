import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL precisa estar configurada para rodar o seed.");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const freePlan = await prisma.plan.upsert({
    where: { slug: "free" },
    update: {},
    create: {
      name: "Free",
      slug: "free",
      priceCents: 0,
      workspaceLimit: 1,
      memberLimit: 3,
      projectLimit: 2,
      taskLimit: 50,
      ticketLimit: 10,
      aiEnabled: false,
    },
  });

  await prisma.plan.upsert({
    where: { slug: "pro" },
    update: {},
    create: {
      name: "Pro",
      slug: "pro",
      priceCents: 3900,
      workspaceLimit: 5,
      memberLimit: 10,
      aiEnabled: true,
    },
  });

  await prisma.plan.upsert({
    where: { slug: "business" },
    update: {},
    create: {
      name: "Business",
      slug: "business",
      priceCents: 9900,
      aiEnabled: true,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: "vitor@example.com" },
    update: {},
    create: {
      name: "Vitor Hamad",
      email: "vitor@example.com",
      passwordHash: await hash("nexusdesk123", 12),
      image: "https://api.dicebear.com/9.x/initials/svg?seed=Vitor%20Hamad",
    },
  });

  const workspace = await prisma.workspace.upsert({
    where: { slug: "agencia-nexus" },
    update: {},
    create: {
      name: "Agência Nexus",
      slug: "agencia-nexus",
      description: "Workspace seed para demonstrar projetos, suporte, documentos e CRM.",
      ownerId: user.id,
      members: {
        create: {
          userId: user.id,
          role: "OWNER",
        },
      },
      subscription: {
        create: {
          planId: freePlan.id,
          status: "ACTIVE",
        },
      },
    },
  });

  const projectNames = ["Redesign do site", "Plataforma interna", "Campanha de lançamento"];
  const projects = await Promise.all(
    projectNames.map((name, index) =>
      prisma.project.upsert({
        where: { id: `seed-project-${index + 1}` },
        update: {},
        create: {
          id: `seed-project-${index + 1}`,
          workspaceId: workspace.id,
          name,
          description: "Projeto criado pelo seed inicial do NexusDesk.",
          status: index === 2 ? "PAUSED" : "ACTIVE",
          color: ["#38BDF8", "#8B5CF6", "#22D3EE"][index],
          icon: ["Sparkles", "Boxes", "Megaphone"][index],
        },
      }),
    ),
  );

  const taskTitles = [
    "Criar landing page",
    "Configurar autenticação",
    "Criar dashboard",
    "Implementar Kanban",
    "Revisar responsividade",
    "Criar documentação inicial",
    "Configurar deploy na Vercel",
  ];

  await Promise.all(
    taskTitles.map((title, index) =>
      prisma.task.upsert({
        where: { id: `seed-task-${index + 1}` },
        update: {},
        create: {
          id: `seed-task-${index + 1}`,
          workspaceId: workspace.id,
          projectId: projects[index % projects.length].id,
          title,
          description: "Tarefa demonstrativa com prioridade, prazo e checklist.",
          status: ["BACKLOG", "TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "TODO", "IN_PROGRESS"][index] as never,
          priority: ["HIGH", "MEDIUM", "URGENT", "HIGH", "LOW", "MEDIUM", "HIGH"][index] as never,
          assigneeId: user.id,
          createdById: user.id,
          checklistItems: {
            create: [
              { title: "Definir escopo", completed: true },
              { title: "Executar tarefa", completed: index > 3 },
              { title: "Revisar qualidade", completed: index === 4 },
            ],
          },
        },
      }),
    ),
  );

  const documentTitles = ["Guia de onboarding", "Roadmap do produto", "Processo de suporte", "Guia de boas práticas"];
  await Promise.all(
    documentTitles.map((title, index) =>
      prisma.document.upsert({
        where: { id: `seed-document-${index + 1}` },
        update: {},
        create: {
          id: `seed-document-${index + 1}`,
          workspaceId: workspace.id,
          title,
          content: "Documento interno criado para o seed do NexusDesk.\n\nUse este espaço para processos, decisões e contexto do time.",
          icon: ["BookOpen", "Map", "Headphones", "ShieldCheck"][index],
          isPinned: index < 2,
          createdById: user.id,
        },
      }),
    ),
  );

  const clientNames = ["NovaLabs", "PixelForge", "CoreStudio", "ArcStudio"];
  const clients = await Promise.all(
    clientNames.map((name, index) =>
      prisma.client.upsert({
        where: { id: `seed-client-${index + 1}` },
        update: {},
        create: {
          id: `seed-client-${index + 1}`,
          workspaceId: workspace.id,
          name,
          companyName: name,
          email: `contato@${name.toLowerCase()}.com`,
          phone: "+55 11 90000-0000",
          notes: "Cliente criado pelo seed inicial.",
        },
      }),
    ),
  );

  const ticketTitles = ["Erro no login", "Dúvida sobre cobrança", "Solicitação de nova feature", "Problema ao anexar arquivo"];
  await Promise.all(
    ticketTitles.map((title, index) =>
      prisma.ticket.upsert({
        where: { id: `seed-ticket-${index + 1}` },
        update: {},
        create: {
          id: `seed-ticket-${index + 1}`,
          workspaceId: workspace.id,
          clientId: clients[index % clients.length].id,
          title,
          description: "Ticket seed com status, prioridade e responsável.",
          status: ["OPEN", "IN_PROGRESS", "WAITING_CUSTOMER", "RESOLVED"][index] as never,
          priority: ["URGENT", "MEDIUM", "HIGH", "LOW"][index] as never,
          assigneeId: user.id,
          createdById: user.id,
        },
      }),
    ),
  );

  await prisma.activityLog.createMany({
    data: [
      { workspaceId: workspace.id, userId: user.id, action: "Vitor criou uma tarefa", entityType: "TASK" },
      { workspaceId: workspace.id, userId: user.id, action: "Vitor atualizou um ticket", entityType: "TICKET" },
      { workspaceId: workspace.id, userId: user.id, action: "Vitor criou um documento", entityType: "DOCUMENT" },
      { workspaceId: workspace.id, userId: user.id, action: "Vitor adicionou um cliente", entityType: "CLIENT" },
      { workspaceId: workspace.id, userId: user.id, action: "Vitor concluiu uma tarefa", entityType: "TASK" },
    ],
    skipDuplicates: true,
  });

  await prisma.notification.createMany({
    data: [
      { workspaceId: workspace.id, userId: user.id, title: "Você foi atribuído a uma tarefa", message: "Criar dashboard está aguardando sua revisão.", type: "TASK_ASSIGNED" },
      { workspaceId: workspace.id, userId: user.id, title: "Novo ticket urgente", message: "Erro no login foi marcado como urgente.", type: "TICKET_ASSIGNED" },
      { workspaceId: workspace.id, userId: user.id, title: "Documento atualizado", message: "Roadmap do produto recebeu uma nova versão.", type: "SYSTEM" },
      { workspaceId: workspace.id, userId: user.id, title: "Novo comentário mencionando você", message: "@Vitor pode revisar este ticket?", type: "COMMENT_MENTION" },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
