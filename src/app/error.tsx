"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-center">
      <div>
        <p className="text-sm text-rose-200">Erro</p>
        <h1 className="mt-3 text-4xl font-semibold">Algo deu errado</h1>
        <p className="mt-3 text-muted-foreground">Tente novamente ou volte ao dashboard.</p>
        <Button className="mt-6" onClick={() => reset()}>Tentar novamente</Button>
      </div>
    </main>
  );
}
