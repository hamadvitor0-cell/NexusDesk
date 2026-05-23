import Link from "next/link";
import type { Metadata } from "next";
import { registerAction } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Crie sua conta no NexusDesk e configure seu primeiro workspace.",
};

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-12">
      <Card className="w-full max-w-md border-white/10 bg-card/80">
        <CardHeader>
          <CardTitle className="text-2xl">Criar conta</CardTitle>
          <CardDescription>Comece configurando seu primeiro workspace.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={registerAction} className="grid gap-4">
            <div className="grid gap-2"><Label htmlFor="name">Nome</Label><Input id="name" name="name" required /></div>
            <div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required /></div>
            <div className="grid gap-2"><Label htmlFor="password">Senha</Label><Input id="password" name="password" type="password" required /></div>
            <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">Criar conta</Button>
          </form>
          <p className="mt-5 text-sm text-muted-foreground">Já tem conta? <Link href="/login" className="text-cyan-200">Entrar</Link></p>
        </CardContent>
      </Card>
    </main>
  );
}
