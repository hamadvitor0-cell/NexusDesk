import { PageHeader } from "@/components/layout/app-shell";
import { TasksPageContent } from "@/components/tasks/task-components";

export default function TasksPage() {
  return (
    <>
      <PageHeader title="Tarefas" description="Kanban, lista e tabela com status, prioridade, responsavel, prazos, comentarios e checklist." />
      <TasksPageContent />
    </>
  );
}
