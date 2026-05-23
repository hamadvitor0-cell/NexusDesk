import { LoadingSkeleton } from "@/components/ui/custom";

export default function Loading() {
  return (
    <main className="min-h-screen bg-background p-6">
      <LoadingSkeleton />
    </main>
  );
}
