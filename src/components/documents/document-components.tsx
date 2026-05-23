"use client";

import Link from "next/link";
import { FileText, Pin, Save, Search, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EmptyState, FilterBar } from "@/components/ui/custom";
import { demoDocuments } from "@/lib/demo-data";
import type { DocumentItem } from "@/types";

export function DocumentCard({ document, workspaceSlug }: { document: DocumentItem; workspaceSlug: string }) {
  return (
    <Link href={`/app/${workspaceSlug}/documents/${document.id}`} className="group block rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:-translate-y-0.5 hover:border-cyan-300/25 hover:bg-white/[0.055]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-100">
          <FileText className="size-5" />
        </div>
        {document.isPinned ? <Badge variant="outline" className="rounded-md border-cyan-400/25 bg-cyan-400/10 text-cyan-100"><Pin className="size-3" /> Fixado</Badge> : null}
      </div>
      <h3 className="font-semibold">{document.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{document.excerpt}</p>
      <p className="mt-4 text-xs text-muted-foreground">{document.updatedAt} por {document.author.name}</p>
    </Link>
  );
}

export function DocumentList({ workspaceSlug, documents = demoDocuments }: { workspaceSlug: string; documents?: DocumentItem[] }) {
  if (!documents.length) {
    return <EmptyState title="Voce ainda nao criou nenhum documento." description="Crie seu primeiro documento para organizar processos, decisoes e conhecimento do time." />;
  }
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {documents.map((document) => <DocumentCard key={document.id} document={document} workspaceSlug={workspaceSlug} />)}
    </div>
  );
}

export function DocumentSidebar({ documents = demoDocuments }: { documents?: DocumentItem[] }) {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Biblioteca</CardTitle>
        <CardDescription>Recentes e fixados.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2">
        {documents.map((document) => (
          <button key={document.id} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-white/[0.05]">
            <span className="truncate">{document.title}</span>
            {document.isPinned ? <Star className="size-3.5 text-cyan-200" /> : null}
          </button>
        ))}
      </CardContent>
    </Card>
  );
}

export function DocumentEditor({ document = demoDocuments[0] }: { document?: DocumentItem }) {
  const [content, setContent] = useState(`# ${document.title}\n\n${document.excerpt}\n\n## Contexto\n\nEscreva aqui processos, decisoes, checklists e referencias do time.\n\n## Proximos passos\n\n- Definir responsaveis\n- Registrar decisoes\n- Compartilhar com o workspace`);
  const [saved, setSaved] = useState(true);

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <Card className="min-h-[720px] border-white/10 bg-card/80">
        <CardHeader className="border-b border-white/10">
          <Input className="h-auto border-0 bg-transparent px-0 text-3xl font-semibold shadow-none focus-visible:ring-0" defaultValue={document.title} />
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>{document.updatedAt}</span>
            <span>·</span>
            <span>{saved ? "Salvo" : "Alteracoes nao salvas"}</span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Textarea
            value={content}
            onChange={(event) => {
              setContent(event.target.value);
              setSaved(false);
            }}
            className="min-h-[560px] resize-none border-0 bg-transparent p-6 font-mono text-sm leading-7 shadow-none focus-visible:ring-0"
          />
        </CardContent>
      </Card>
      <div className="grid gap-4 content-start">
        <Button
          className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"
          onClick={() => {
            setSaved(true);
            toast.success("Documento salvo");
          }}
        >
          <Save data-icon="inline-start" />
          Salvar documento
        </Button>
        <DocumentSidebar />
      </div>
    </div>
  );
}

export function DocumentsPageContent({ workspaceSlug }: { workspaceSlug: string }) {
  return (
    <div className="grid gap-6">
      <FilterBar>
        <Button size="sm" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
          <FileText data-icon="inline-start" />
          Novo documento
        </Button>
      </FilterBar>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Search className="size-4" />
          Documentos recentes, fixados e pesquisaveis
        </div>
        <DocumentList workspaceSlug={workspaceSlug} />
      </div>
    </div>
  );
}
