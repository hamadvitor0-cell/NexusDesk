import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "NexusDesk",
  description: "O sistema operacional moderno para equipes que querem executar melhor.",
};

export default function HomePage() {
  return <LandingPage />;
}
