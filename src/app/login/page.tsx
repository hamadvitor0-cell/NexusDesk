import Link from "next/link";
import type React from "react";
import { loginAction } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function LoginPage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = searchParams ? await searchParams : {};
  return (
    <AuthShell title="Entrar no NexusDesk" description="Use vitor@example.com e senha nexusdesk123 para testar com credenciais seed.">
      <form action={loginAction} className="grid gap-4">
        {params?.error ? <p className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-100">Nao foi possivel entrar. Verifique os dados.</p> : null}
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue="vitor@example.com" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Senha</Label>
          <Input id="password" name="password" type="password" defaultValue="nexusdesk123" required />
        </div>
        <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">Entrar</Button>
        <Button variant="outline" type="button"><Link href="/api/demo">Entrar no modo demo</Link></Button>
      </form>
      <div className="mt-5 flex justify-between text-sm text-muted-foreground">
        <Link href="/forgot-password" className="hover:text-foreground">Esqueci minha senha</Link>
        <Link href="/register" className="hover:text-foreground">Criar conta</Link>
      </div>
    </AuthShell>
  );
}

function AuthShell({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-12">
      <Card className="w-full max-w-md border-white/10 bg-card/80">
        <CardHeader>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </main>
  );
}
