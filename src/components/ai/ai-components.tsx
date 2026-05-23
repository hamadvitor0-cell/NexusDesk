"use client";

import { useState } from "react";
import { Bot, CheckCircle2, FileText, Lightbulb, ListChecks, MessageSquare, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { generateMockAiResponse } from "@/services/ai";

export function AIQuickActions({ onPick }: { onPick?: (prompt: string) => void }) {
  const actions = [
    ["Transformar em tarefas", "Preciso criar uma landing page com login, dashboard e pagamento.", <ListChecks key="tasks" className="size-4" />],
    ["Resumir ticket", "Resuma o ticket de erro no login e sugira proximos passos.", <MessageSquare key="ticket" className="size-4" />],
    ["Gerar resposta", "Gere uma resposta educada para o cliente sobre instabilidade no upload.", <Bot key="bot" className="size-4" />],
    ["Criar checklist", "Crie um checklist para publicar uma nova feature.", <CheckCircle2 key="check" className="size-4" />],
    ["Gerar briefing", "Gere um briefing para projeto de redesign B2B.", <FileText key="briefing" className="size-4" />],
  ] as const;

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      {actions.map(([label, prompt, icon]) => (
        <button key={label} onClick={() => onPick?.(prompt)} className="rounded-xl border border-white/10 bg-white/[0.035] p-4 text-left transition hover:-translate-y-0.5 hover:border-cyan-300/25 hover:bg-white/[0.055]">
          <span className="mb-3 flex size-9 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-100">{icon}</span>
          <span className="text-sm font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
}

export function AIPromptBox({ onSubmit }: { onSubmit: (prompt: string) => void }) {
  const [prompt, setPrompt] = useState("Preciso criar uma landing page com login, dashboard e pagamento.");
  return (
    <Card className="border-cyan-400/20 bg-cyan-400/[0.05]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Sparkles className="size-5 text-cyan-200" /> Assistente de IA</CardTitle>
        <CardDescription>Arquitetura pronta para OpenAI, Gemini ou OpenRouter. Respostas atuais sao mockadas.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} className="min-h-32 bg-background/70" />
        <Button className="w-fit bg-cyan-300 text-slate-950 hover:bg-cyan-200" onClick={() => onSubmit(prompt)}>
          <Send data-icon="inline-start" />
          Gerar plano
        </Button>
      </CardContent>
    </Card>
  );
}

export function AIResultCard({ result }: { result: ReturnType<typeof generateMockAiResponse> }) {
  return (
    <Card className="border-white/10 bg-card/80">
      <CardHeader>
        <CardTitle>{result.title}</CardTitle>
        <CardDescription>{result.summary}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {result.items.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <CheckCircle2 className="size-4 text-cyan-200" />
            <span className="text-sm">{item}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function AISuggestionCard({ title, description }: { title: string; description: string }) {
  return (
    <Card className="border-white/10 bg-white/[0.035]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base"><Lightbulb className="size-4 text-cyan-200" /> {title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

export function AIAssistantPanel() {
  const [result, setResult] = useState(generateMockAiResponse(""));

  return (
    <div className="grid gap-6">
      <AIQuickActions onPick={(prompt) => setResult(generateMockAiResponse(prompt))} />
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <AIPromptBox onSubmit={(prompt) => setResult(generateMockAiResponse(prompt))} />
        <AIResultCard result={result} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <AISuggestionCard title="Prioridade sugerida" description="Tickets com impacto em login recebem peso urgente e notificam administradores." />
        <AISuggestionCard title="Checklist inteligente" description="A IA pode transformar descricoes vagas em passos revisaveis." />
        <AISuggestionCard title="Resumo executivo" description="Documentos e historicos podem virar briefs para tomada de decisao." />
      </div>
    </div>
  );
}
