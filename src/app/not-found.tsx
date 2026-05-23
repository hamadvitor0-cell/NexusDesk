import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-center">
      <div>
        <p className="text-sm text-cyan-200">404</p>
        <h1 className="mt-3 text-4xl font-semibold">Pagina nao encontrada</h1>
        <p className="mt-3 text-muted-foreground">A rota solicitada nao existe ou foi movida.</p>
        <Button className="mt-6 bg-cyan-300 text-slate-950 hover:bg-cyan-200"><Link href="/">Voltar ao inicio</Link></Button>
      </div>
    </main>
  );
}
