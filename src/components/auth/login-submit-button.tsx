"use client";

import { useFormStatus } from "react-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LoginSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button disabled={pending} className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
      {pending ? <Loader2 data-icon="inline-start" className="animate-spin" /> : null}
      {pending ? "Entrando..." : "Entrar"}
      {!pending ? <ArrowRight data-icon="inline-end" /> : null}
    </Button>
  );
}
