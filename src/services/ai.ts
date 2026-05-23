export function generateMockAiResponse(prompt: string) {
  const normalized = prompt.trim() || "Preciso criar uma landing page com login, dashboard e pagamento.";

  return {
    title: "Plano sugerido pela IA",
    summary: `Transformei "${normalized}" em um plano acionavel para o workspace.`,
    items: [
      "Criar layout da landing page",
      "Configurar autenticação",
      "Criar dashboard",
      "Integrar checkout",
      "Testar responsividade",
      "Publicar na Vercel",
    ],
  };
}
