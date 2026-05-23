import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-12">
      <Card className="w-full max-w-md border-white/10 bg-card/80">
        <CardHeader>
          <CardTitle className="text-2xl">Recuperar senha</CardTitle>
          <CardDescription>Fluxo visual pronto. O envio real de email fica para integracao futura.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="voce@empresa.com" /></div>
          <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">Enviar instrucoes</Button>
          <Button variant="outline"><Link href="/login">Voltar ao login</Link></Button>
        </CardContent>
      </Card>
    </main>
  );
}
