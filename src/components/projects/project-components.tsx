import Link from "next/link";
import { Archive, FolderKanban, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog, FilterBar, StatusBadge } from "@/components/ui/custom";
import { demoProjects } from "@/lib/demo-data";
import { projectStatusLabels } from "@/lib/constants";
import type { Project, ProjectStatus } from "@/types";

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return <StatusBadge status={status} label={projectStatusLabels[status]} />;
}

export function ProjectProgress({ value }: { value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs text-muted-foreground">
        <span>Progresso</span>
        <span>{value}%</span>
      </div>
      <Progress value={value} />
    </div>
  );
}

export function ProjectCard({ project, workspaceSlug }: { project: Project; workspaceSlug: string }) {
  return (
    <Card className="group border-white/10 bg-card/80 transition hover:-translate-y-1 hover:border-cyan-300/25">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl" style={{ background: `${project.color}24`, color: project.color }}>
            <FolderKanban className="size-5" />
          </div>
          <ProjectStatusBadge status={project.status} />
        </div>
        <CardTitle className="text-lg">{project.name}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ProjectProgress value={project.progress} />
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{project.tasks} tarefas</span>
        <Button variant="outline" size="sm">
          <Link href={`/app/${workspaceSlug}/projects/${project.id}`}>Abrir</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export function ProjectForm() {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>Novo projeto</CardTitle>
        <CardDescription>Crie um projeto com status, cor e descrição.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Input placeholder="Nome do projeto" />
        <Textarea placeholder="Descrição" />
        <Select defaultValue="ACTIVE">
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="ACTIVE">Ativo</SelectItem>
              <SelectItem value="PAUSED">Pausado</SelectItem>
              <SelectItem value="COMPLETED">Concluído</SelectItem>
              <SelectItem value="ARCHIVED">Arquivado</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
          <Plus data-icon="inline-start" />
          Criar projeto
        </Button>
      </CardContent>
    </Card>
  );
}

export function ProjectGrid({ workspaceSlug, projects = demoProjects }: { workspaceSlug: string; projects?: Project[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => <ProjectCard key={project.id} project={project} workspaceSlug={workspaceSlug} />)}
    </div>
  );
}

export function ProjectsPageContent({ workspaceSlug }: { workspaceSlug: string }) {
  return (
    <div className="grid gap-6">
      <FilterBar>
        <Button size="sm" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
          <Plus data-icon="inline-start" />
          Novo projeto
        </Button>
      </FilterBar>
      <ProjectGrid workspaceSlug={workspaceSlug} />
    </div>
  );
}

export function ProjectDetail({ project = demoProjects[0] }: { project?: Project }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <Card className="border-white/10 bg-card/80">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <ProjectStatusBadge status={project.status} />
            <ConfirmDialog title="Arquivar projeto" description="O projeto ficará fora das listas ativas, mas os dados serão preservados.">
              <Button variant="outline" size="sm">
                <Archive data-icon="inline-start" />
                Arquivar
              </Button>
            </ConfirmDialog>
          </div>
          <CardTitle className="text-2xl">{project.name}</CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5">
          <ProjectProgress value={project.progress} />
          <div className="grid gap-3 md:grid-cols-3">
            {["Backlog", "Em progresso", "Concluído"].map((label, index) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-2xl font-semibold">{[6, 9, 13][index]}</p>
                <p className="mt-1 text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <ProjectForm />
    </div>
  );
}
