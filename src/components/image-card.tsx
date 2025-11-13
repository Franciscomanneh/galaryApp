'use client';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

interface ImageCardProps {
  image: ImagePlaceholder;
  onImageClick: (image: ImagePlaceholder) => void;
}

export default function ImageCard({ image, onImageClick }: ImageCardProps) {
  return (
    <Card
      className="overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      onClick={() => onImageClick(image)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onImageClick(image)}
      role="button"
      tabIndex={0}
      aria-label={`View image: ${image.description}`}
    >
      <CardContent className="p-0">
        <div className="aspect-w-4 aspect-h-3 overflow-hidden">
          <Image
            src={image.imageUrl}
            alt={image.description}
            width={800}
            height={600}
            data-ai-hint={image.imageHint}
            className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
          />
        </div>
        <div className="p-4 bg-card">
            <h3 className="font-bold text-sm truncate">{image.description}</h3>
            <p className="text-xs text-muted-foreground">{image.category}</p>
        </div>
      </CardContent>
    </Card>
  );
}
