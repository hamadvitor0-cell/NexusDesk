# NexusDesk

O sistema operacional moderno para times produtivos.

O NexusDesk é um SaaS full stack para centralizar projetos, tarefas, documentos, tickets, clientes, arquivos, notificações, atividades, billing e automações em workspaces multi-tenant. A interface foi pensada para apresentação profissional, portfólio e evolução futura para produto comercial.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Framer Motion + Lucide React
- Prisma ORM 7 + PostgreSQL
- Auth.js com Credentials Provider
- React Hook Form + Zod
- Recharts
- UploadThing preparado
- Vercel-ready e GitHub-ready

## Funcionalidades implementadas

- Landing page premium com hero, mockups, pricing, FAQ e CTA final
- Login com credenciais seed e feedback visual
- Modo demonstração sem cadastro via cookie em `/api/demo`
- Dashboard interno com sidebar, header, breadcrumbs, command menu e badge de demo
- Workspaces multi-tenant modelados no Prisma com membros e roles
- Telas de projetos, tarefas, kanban, documentos, tickets, clientes, arquivos, atividades, notificações, IA e billing
- Rotas protegidas em `/app` via `src/proxy.ts`
- Schema Prisma completo com seed inicial
- Metadata básica para landing, pricing, login e demo

## O que é demonstrativo ou mockado

- A IA assistiva usa respostas mockadas, com arquitetura separada para conectar OpenAI, Gemini ou OpenRouter.
- Billing exibe planos, limites e histórico visual, mas ainda não cobra de verdade.
- Upload possui estrutura visual e contratos preparados, mas não envia arquivos reais sem configurar UploadThing.
- Convites por email estão estruturados, mas o envio real ainda depende de um provider como Resend.
- Parte dos CRUDs internos usa dados demo para apresentação; as ações persistentes devem ser conectadas ao Prisma nas próximas etapas.

## Rodar localmente

```bash
pnpm install
pnpm db:generate
pnpm dev
```

Abra `http://localhost:3000`.

Credenciais seed:

```txt
email: vitor@example.com
senha: nexusdesk123
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e configure:

```bash
cp .env.example .env.local
```

Principais variáveis:

- `DATABASE_URL`: URL PostgreSQL.
- `NEXTAUTH_SECRET`: segredo longo e aleatório.
- `NEXTAUTH_URL`: URL local ou de produção.
- `UPLOADTHING_SECRET` e `UPLOADTHING_APP_ID`: upload real.
- `OPENAI_API_KEY`: IA real futura.
- `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET`: billing real futuro.

## Banco de dados

O projeto usa Prisma 7. A URL fica em `prisma.config.ts`.

```bash
pnpm db:generate
pnpm db:push
pnpm db:seed
```

Para migrations versionadas em desenvolvimento:

```bash
pnpm db:migrate
```

Seed inicial:

- Usuário: Vitor Hamad, `vitor@example.com`
- Workspace: Agência Nexus, `agencia-nexus`
- Projetos, tarefas, documentos, clientes, tickets, atividades e notificações de exemplo

## Modo demo

Acesse:

```txt
/demo
```

ou clique em `Ver demonstração` / `Entrar no modo demo`. A rota `/api/demo` cria o cookie `nexusdesk-demo` e redireciona automaticamente para `/app/demo-workspace`, sem cadastro manual.

## Deploy na Vercel

O projeto está preparado para Vercel. Configure as variáveis de ambiente no dashboard da Vercel e rode:

```bash
vercel --prod
```

Com Git integration, cada push para `main` pode disparar deploy automático.

URL pública configurada no projeto:

```txt
https://nexusdesk-app.vercel.app
```

URL preferencial, se disponível:

```txt
https://nexusdesk.vercel.app
```

Fallbacks sugeridos:

```txt
https://nexus-desk.vercel.app
https://nexusdesk-app.vercel.app
https://nexusdesk-saas.vercel.app
https://nexusdesk-hub.vercel.app
```

## GitHub

Repositório remoto:

```txt
https://github.com/hamadvitor0-cell/NexusDesk
```

Para atualizar:

```bash
git add .
git commit -m "Refine NexusDesk quality and demo flow"
git push
```

## Próximas melhorias

- Conectar CRUDs completos ao PostgreSQL via Server Actions.
- Adicionar Stripe ou Mercado Pago para assinatura real.
- Implementar upload real com UploadThing.
- Conectar IA com OpenAI, Gemini ou OpenRouter.
- Criar convites por email com Resend.
- Adicionar testes end-to-end com Playwright.
- Adicionar GitHub Actions para CI e preview deploy.
