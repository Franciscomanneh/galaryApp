'use client';

import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import ImageCard from '@/components/image-card';
import LightboxContent from '@/components/lightbox-content';

const categories = ['All', 'Web', 'Branding', 'Apps'] as const;

export default function ImageGallery({ images }: { images: ImagePlaceholder[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  const filteredImages = useMemo(() => {
    if (filter === 'All') {
      return images;
    }
    return images.filter((image) => image.category === filter);
  }, [filter, images]);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? 'secondary' : 'ghost'}
            onClick={() => setFilter(category)}
            className="capitalize rounded-full"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
        {filteredImages.map((image) => (
          <ImageCard
            key={image.id}
            image={image}
            onImageClick={() => setSelectedImage(image)}
          />
        ))}
      </div>

      <Dialog
        open={!!selectedImage}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSelectedImage(null);
          }
        }}
      >
        <DialogContent className="max-w-screen-lg w-full p-0 border-0 bg-card">
          {selectedImage && <LightboxContent image={selectedImage} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
