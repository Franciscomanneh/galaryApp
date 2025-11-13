import { Skeleton } from "@/components/ui/skeleton";
import { Camera } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col min-h-dvh">
      <header className="sticky top-0 z-20 w-full border-b bg-background/90 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <a className="flex items-center gap-2" href="#">
            <Camera className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold font-headline tracking-tight">
              VisuaList
            </span>
          </a>
        </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-8 md:px-6 md:py-12">
          <div className="text-center mb-8 md:mb-12">
            <Skeleton className="h-10 w-64 mx-auto" />
            <Skeleton className="h-6 w-96 mx-auto mt-4" />
          </div>
          <div className="flex justify-center gap-2 mb-8">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] w-full rounded-lg" />
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t bg-background">
        <div className="container mx-auto flex h-14 items-center justify-center px-4 md:px-6">
            <Skeleton className="h-4 w-80" />
        </div>
      </footer>
    </div>
  );
}
