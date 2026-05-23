import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/ui/custom";
import { demoWorkspace } from "@/lib/demo-data";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Configurações" description="Preferências, identidade do workspace e ações administrativas." />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle>Workspace</CardTitle>
            <CardDescription>Dados principais do tenant.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2"><Label>Nome</Label><Input defaultValue={demoWorkspace.name} /></div>
            <div className="grid gap-2"><Label>Slug</Label><Input defaultValue={demoWorkspace.slug} /></div>
            <div className="grid gap-2"><Label>Descrição</Label><Textarea defaultValue={demoWorkspace.description} /></div>
            <Button className="w-fit bg-cyan-300 text-slate-950 hover:bg-cyan-200">Salvar alterações</Button>
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="size-5 text-cyan-200" /> Segurança</CardTitle>
            <CardDescription>Ações críticas exigem cargo OWNER.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm">
              Comentarios de viewers
              <Switch />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm">
              Bloquear destrutivas no demo
              <Switch defaultChecked />
            </label>
            <ConfirmDialog title="Excluir workspace" description="Apenas OWNER pode executar esta ação. No modo demo, isso fica bloqueado.">
              <Button variant="destructive">Excluir workspace</Button>
            </ConfirmDialog>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
