import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DemoPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-12">
      <Card className="w-full max-w-2xl border-cyan-300/20 bg-cyan-300/[0.055] text-center">
        <CardHeader>
          <CardTitle className="text-3xl">Modo demonstracao</CardTitle>
          <CardDescription>Entre em um workspace ficticio chamado Demo Workspace sem criar conta real.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <p className="text-sm leading-6 text-muted-foreground">Voce podera visualizar dashboard, projetos, tarefas, documentos, tickets, clientes, atividades, arquivos e IA. Acoes destrutivas ficam bloqueadas visualmente.</p>
          <Button className="mx-auto bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Link href="/api/demo">Entrar no modo demo</Link></Button>
        </CardContent>
      </Card>
    </main>
  );
}
