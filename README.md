# NexusDesk

O sistema operacional moderno para times produtivos.

NexusDesk e um SaaS full stack para centralizar projetos, tarefas, documentos, tickets, clientes, arquivos, notificacoes, atividades, billing e automacoes em workspaces multi-tenant.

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

## Funcionalidades

- Landing page premium com pricing, FAQ, mockups e CTA
- Login, cadastro, recuperacao de senha e modo demo
- Dashboard autenticado com sidebar, header, command menu e badge de demo
- Workspaces multi-tenant com membros e roles
- Projetos, tarefas, kanban, documentos, tickets, clientes, arquivos e atividades
- Notificacoes internas com contador
- Billing mockado com planos Free, Pro e Business
- IA assistiva mockada com componentes prontos para provider real
- Schema Prisma completo com seed inicial

## Rodar localmente

```bash
pnpm install
pnpm db:generate
pnpm dev
```

Abra `http://localhost:3000`.

Credenciais seed/mock:

```txt
email: vitor@example.com
senha: nexusdesk123
```

## Variaveis de ambiente

Copie `.env.example` para `.env.local` e configure:

```bash
cp .env.example .env.local
```

Principais variaveis:

- `DATABASE_URL`: URL PostgreSQL
- `NEXTAUTH_SECRET`: segredo longo e aleatorio
- `NEXTAUTH_URL`: URL local ou de producao
- `UPLOADTHING_SECRET` e `UPLOADTHING_APP_ID`: upload real
- `OPENAI_API_KEY`: IA real futura
- `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET`: billing real futuro

## Banco de dados

O projeto usa Prisma 7. A URL fica em `prisma.config.ts`, nao no `schema.prisma`.

```bash
pnpm db:generate
pnpm db:push
pnpm db:seed
```

Para migrations versionadas:

```bash
pnpm db:migrate
```

Seed inicial:

- Usuario: Vitor Hamad, `vitor@example.com`
- Workspace: Agencia Nexus, `agencia-nexus`
- Projetos, tarefas, documentos, clientes, tickets, atividades e notificacoes de exemplo

## Modo demo

Use a rota:

```txt
/demo
```

ou clique em `Entrar no modo demo`. A rota `/api/demo` cria o cookie `nexusdesk-demo` e redireciona para `/app/demo-workspace`.

## Deploy na Vercel

1. Crie um projeto na Vercel apontando para este repositório.
2. Configure as variaveis de ambiente no dashboard da Vercel.
3. Rode:

```bash
vercel --prod
```

Se usar Git integration, cada push para `main` dispara deploy automatico.

URL preferencial:

```txt
https://nexusdesk.vercel.app
```

Fallbacks caso a URL esteja ocupada:

```txt
https://nexus-desk.vercel.app
https://nexusdesk-app.vercel.app
https://nexusdesk-saas.vercel.app
https://nexusdesk-hub.vercel.app
```

## Conectar ao GitHub

Com GitHub CLI:

```bash
gh auth login
gh repo create NexusDesk --public --source=. --remote=origin --push
```

Para atualizar:

```bash
git add .
git commit -m "Update NexusDesk"
git push
```

## O que esta real

- App Next.js funcional com build de producao
- UI premium responsiva com shadcn/ui
- Rotas públicas e internas
- Protecao simples de `/app` via `proxy.ts`
- Auth.js Credentials Provider com usuario seed/mock
- Prisma schema completo e validado
- Seed inicial
- Command menu, dashboard, kanban, tickets, documentos, clientes, billing, arquivos e IA

## O que esta mockado/preparado

- IA assistiva ainda usa respostas mockadas
- Billing nao cobra de verdade
- Upload real ainda nao envia arquivos
- Convites por email ainda nao disparam email real
- CRUDs usam UI e dados demo; mutacoes reais devem ser conectadas ao Prisma nas actions

## Proximas melhorias

- Conectar CRUDs completos ao PostgreSQL via Server Actions
- Adicionar Stripe ou Mercado Pago
- Implementar UploadThing real
- Conectar IA com OpenAI, Gemini ou OpenRouter
- Criar convites por email com Resend
- Adicionar testes end-to-end com Playwright
- Adicionar GitHub Actions para CI e preview deploy
