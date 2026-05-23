import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexusdesk-app.vercel.app"),
  title: {
    default: "NexusDesk - O sistema operacional moderno para times produtivos",
    template: "%s | NexusDesk",
  },
  description: "Gerencie tarefas, documentos, tickets, clientes e automações em um único workspace inteligente.",
  applicationName: "NexusDesk",
  keywords: ["SaaS", "gestão de projetos", "tarefas", "tickets", "CRM", "workspace", "NexusDesk"],
  authors: [{ name: "NexusDesk" }],
  openGraph: {
    title: "NexusDesk",
    description: "O sistema operacional moderno para equipes que querem executar melhor.",
    url: "https://nexusdesk-app.vercel.app",
    siteName: "NexusDesk",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexusDesk",
    description: "Centralize tarefas, documentos, tickets, clientes e automações em um único workspace.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
