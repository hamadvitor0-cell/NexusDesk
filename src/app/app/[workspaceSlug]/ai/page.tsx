import { PageHeader } from "@/components/layout/app-shell";
import { AIAssistantPanel } from "@/components/ai/ai-components";

export default function AIPage() {
  return (
    <>
      <PageHeader title="Assistente de IA" description="Transforme ideias em tarefas, resuma tickets, gere respostas e organize documentos." />
      <AIAssistantPanel />
    </>
  );
}
