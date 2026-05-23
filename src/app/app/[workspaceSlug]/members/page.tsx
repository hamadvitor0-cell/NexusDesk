import { MailPlus } from "lucide-react";
import { PageHeader } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AvatarGroup, DataTable, StatusBadge } from "@/components/ui/custom";
import { demoMembers } from "@/lib/demo-data";

export default function MembersPage() {
  return (
    <>
      <PageHeader title="Membros e permissoes" description="Convide pessoas, altere cargos e bloqueie acoes conforme permissao." />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <DataTable
          title="Membros ativos"
          columns={["Nome", "Email", "Cargo", "Status"]}
          rows={demoMembers.map((member) => [
            <span key="name" className="font-medium">{member.name}</span>,
            member.email,
            <StatusBadge key="role" status={member.role === "OWNER" ? "ACTIVE" : "TODO"} label={member.role} />,
            "Ativo",
          ])}
        />
        <Card className="border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle>Convidar membro</CardTitle>
            <CardDescription>Envio real de email preparado para integracao futura.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <AvatarGroup users={demoMembers} />
            <div className="grid gap-2"><Label>Email</Label><Input placeholder="pessoa@empresa.com" /></div>
            <Select defaultValue="MEMBER">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                  <SelectItem value="MEMBER">Member</SelectItem>
                  <SelectItem value="VIEWER">Viewer</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"><MailPlus data-icon="inline-start" /> Enviar convite</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
