import ImageGallery from '@/components/image-gallery';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Camera } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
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
            <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tighter">Our Portfolio</h1>
            <p className="text-muted-foreground mt-2 md:text-lg max-w-2xl mx-auto">
              A curated collection of our creative work across web, branding, and mobile applications.
            </p>
          </div>
          <ImageGallery images={PlaceHolderImages} />
        </section>
      </main>

      <footer className="border-t bg-background">
        <div className="container mx-auto flex h-14 items-center justify-center px-4 md:px-6">
          <p className="text-sm text-muted-foreground">
            This is a demo Image Gallery created by Francisco Manneh.
          </p>
        </div>
      </footer>
    </div>
  );
}
