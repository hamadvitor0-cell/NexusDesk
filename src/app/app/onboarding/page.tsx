import { createWorkspaceAction } from "@/actions/workspace-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold tracking-tight">Bem-vindo ao NexusDesk. Vamos configurar seu primeiro workspace.</h1>
          <p className="mt-3 text-muted-foreground">Fluxo premium de entrada com objetivo principal e primeiro projeto opcional.</p>
        </div>
        <form action={createWorkspaceAction} className="grid gap-6">
          <Card className="border-white/10 bg-card/80">
            <CardHeader><CardTitle>1. Criar workspace</CardTitle><CardDescription>Nome, slug e descrição opcional.</CardDescription></CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2"><Label>Nome do workspace</Label><Input name="name" defaultValue="Agência Nexus" /></div>
              <div className="grid gap-2"><Label>Slug</Label><Input name="slug" defaultValue="agencia-nexus" /></div>
              <div className="grid gap-2"><Label>Descrição</Label><Textarea name="description" defaultValue="Workspace para centralizar operação, suporte e projetos." /></div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-card/80">
            <CardHeader><CardTitle>2. Objetivo principal</CardTitle><CardDescription>Escolha o foco inicial.</CardDescription></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-5">
              {["Gerenciar projetos", "Organizar suporte", "Criar documentação interna", "Controlar clientes", "Tudo em um só lugar"].map((goal) => (
                <label key={goal} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm hover:border-cyan-300/25">
                  <input name="goal" type="radio" value={goal} className="sr-only" />
                  {goal}
                </label>
              ))}
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-card/80">
            <CardHeader><CardTitle>3. Primeiro projeto opcional</CardTitle><CardDescription>Pode ser alterado depois.</CardDescription></CardHeader>
            <CardContent className="grid gap-4">
              <Input name="projectName" placeholder="Nome do projeto" />
              <Textarea name="projectDescription" placeholder="Descrição" />
            </CardContent>
          </Card>
          <div className="flex justify-end">
            <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">Ir para o dashboard</Button>
          </div>
        </form>
      </div>
    </main>
  );
}
