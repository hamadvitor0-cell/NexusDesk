import { createWorkspaceAction } from "@/actions/workspace-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function NewWorkspacePage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-12">
      <Card className="w-full max-w-xl border-white/10 bg-card/80">
        <CardHeader><CardTitle>Criar workspace</CardTitle><CardDescription>Crie um tenant isolado para projetos, tickets, clientes e documentos.</CardDescription></CardHeader>
        <CardContent>
          <form action={createWorkspaceAction} className="grid gap-4">
            <div className="grid gap-2"><Label>Nome</Label><Input name="name" required /></div>
            <div className="grid gap-2"><Label>Slug</Label><Input name="slug" required /></div>
            <div className="grid gap-2"><Label>Descricao</Label><Textarea name="description" /></div>
            <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">Criar workspace</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
