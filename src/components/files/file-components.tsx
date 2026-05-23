"use client";

import { FileArchive, FileImage, FileText, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DataTable, FilterBar } from "@/components/ui/custom";
import { demoFiles } from "@/lib/demo-data";
import type { FileItem } from "@/types";

export function FileTypeIcon({ type }: { type: string }) {
  if (type === "ZIP") return <FileArchive className="size-4 text-violet-200" />;
  if (type === "Imagem") return <FileImage className="size-4 text-cyan-200" />;
  return <FileText className="size-4 text-slate-200" />;
}

export function FileTable({ files = demoFiles }: { files?: FileItem[] }) {
  return (
    <DataTable
      title="Arquivos"
      description="Estrutura preparada para UploadThing ou Cloudinary."
      columns={["Arquivo", "Tipo", "Tamanho", "Relacionado", "Enviado por", "Data"]}
      rows={files.map((file) => [
        <span key="name" className="flex items-center gap-2 font-medium"><FileTypeIcon type={file.fileType} /> {file.fileName}</span>,
        file.fileType,
        file.fileSize,
        `${file.relatedType}: ${file.relatedItem}`,
        file.uploadedBy.name,
        file.createdAt,
      ])}
    />
  );
}

export function FileUploadArea() {
  return (
    <Card className="border-dashed border-white/10 bg-white/[0.025]">
      <CardContent className="flex min-h-48 flex-col items-center justify-center gap-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-100"><UploadCloud className="size-6" /></div>
        <div>
          <p className="font-medium">Arraste arquivos ou clique para enviar</p>
          <p className="mt-1 text-sm text-muted-foreground">Upload real fica preparado para UploadThing/Cloudinary via env vars.</p>
        </div>
        <Button variant="outline">Selecionar arquivo</Button>
      </CardContent>
    </Card>
  );
}

export function FilesPageContent() {
  return (
    <div className="grid gap-6">
      <FilterBar />
      <FileUploadArea />
      <FileTable />
    </div>
  );
}
