import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Demo",
  description: "Entre no modo demonstração do NexusDesk sem criar conta.",
};

export default function DemoPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-12">
      <Card className="w-full max-w-2xl border-cyan-300/20 bg-cyan-300/[0.055] text-center shadow-2xl shadow-cyan-950/20">
        <CardHeader>
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-100">
            <PlayCircle className="size-6" />
          </div>
          <CardTitle className="text-3xl">Modo demonstração</CardTitle>
          <CardDescription>Entre em um workspace fictício chamado Demo Workspace sem criar conta real.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <p className="text-sm leading-6 text-muted-foreground">Você poderá visualizar dashboard, projetos, tarefas, documentos, tickets, clientes, atividades, arquivos e IA. Ações destrutivas ficam bloqueadas visualmente.</p>
          <Button render={<Link href="/api/demo" />} className="mx-auto bg-cyan-300 text-slate-950 hover:bg-cyan-200 focus-visible:ring-cyan-200/40">
            Entrar no modo demo <ArrowRight data-icon="inline-end" />
          </Button>
          <p className="text-xs text-muted-foreground">A rota cria um cookie demo e abre o workspace automaticamente.</p>
        </CardContent>
      </Card>
    </main>
  );
}
