import Link from "next/link";
import type { Metadata } from "next";
import type React from "react";
import { PlayCircle } from "lucide-react";
import { loginAction } from "@/actions/auth-actions";
import { LoginSubmitButton } from "@/components/auth/login-submit-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Login",
  description: "Entre no NexusDesk ou acesse o modo demonstração.",
};

export default async function LoginPage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = searchParams ? await searchParams : {};
  return (
    <AuthShell title="Entrar no NexusDesk" description="Use as credenciais seed abaixo ou entre direto no modo demonstração.">
      <form action={loginAction} className="grid gap-4">
        {params?.error ? <p className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-100">Não foi possível entrar. Verifique os dados.</p> : null}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Credenciais seed</p>
          <p className="mt-1">vitor@example.com · nexusdesk123</p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue="vitor@example.com" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Senha</Label>
          <Input id="password" name="password" type="password" defaultValue="nexusdesk123" required />
        </div>
        <LoginSubmitButton />
        <Button render={<Link href="/api/demo" />} variant="outline">
          <PlayCircle data-icon="inline-start" />
          Entrar como demo
        </Button>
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
      <Card className="w-full max-w-md border-white/10 bg-card/80 shadow-2xl shadow-cyan-950/20">
        <CardHeader>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </main>
  );
}
