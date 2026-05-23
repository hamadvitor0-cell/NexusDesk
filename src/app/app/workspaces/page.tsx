import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { demoWorkspaces } from "@/lib/demo-data";

export default function WorkspacesPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Workspaces</h1>
            <p className="mt-3 text-muted-foreground">Escolha ou crie um workspace isolado para sua operação.</p>
          </div>
          <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Link href="/app/workspaces/new">Novo workspace</Link></Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {demoWorkspaces.map((workspace) => (
            <Card key={workspace.id} className="border-white/10 bg-card/80">
              <CardHeader><CardTitle>{workspace.name}</CardTitle><CardDescription>{workspace.description}</CardDescription></CardHeader>
              <CardContent><Button variant="outline"><Link href={`/app/${workspace.slug}`}>Abrir workspace</Link></Button></CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
